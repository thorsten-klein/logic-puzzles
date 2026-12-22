// Extra checks for Hebi-Ichigo, used by tests/games.spec.js (shared tests: lib/suite.js).

// Snakes are 1..5 in a row by sides, do not touch, no snake lies in
// front of a head, and every clue names the first number in its ray.

const DR = [-1, 1, 0, 0], DC = [0, 0, -1, 1];

function board(p) {
  const { n, black } = p;
  const at = (r, c) => (r >= 0 && c >= 0 && r < n && c < n ? r * n + c : -1);
  const step = (k, d) => at(Math.floor(k / n) + DR[d], (k % n) + DC[d]);
  const sides = (k) => [0, 1, 2, 3].map((d) => step(k, d)).filter((j) => j >= 0);
  const ray = (k, d) => {
    const cells = [];
    for (let j = step(k, d); j >= 0 && !black[j]; j = step(j, d)) cells.push(j);
    return cells;
  };
  return { step, sides, ray };
}

// The snake from its 1 at k: its cells, or a problem.
function snakeAt(s, b, k) {
  const snake = [k];
  for (let v = 2; v <= 5; v++) {
    const next = b.sides(snake.at(-1)).filter((j) => s[j] === v && !snake.includes(j));
    if (next.length !== 1) return { snake, bad: `snake at ${k} breaks at ${v}` };
    snake.push(next[0]);
  }
  // The head looks away from the 2.
  const d = [0, 1, 2, 3].find((x) => b.step(k, x) === snake[1]);
  const bad = b.ray(k, [1, 0, 3, 2][d]).some((j) => s[j]) ? `snake in front of the head at ${k}` : null;
  return { snake, bad };
}

function cellProblems(p, b, owner) {
  const { n, black, dir, num, solution: s } = p, out = [];
  for (let k = 0; k < n * n; k++) {
    if (s[k] && owner[k] < 0) out.push(`number ${s[k]} at ${k} is in no snake`);
    if (s[k] && black[k]) out.push(`number on black cell ${k}`);
    if (s[k] && b.sides(k).some((j) => s[j] && owner[j] !== owner[k])) out.push(`snakes touch at ${k}`);
    if (black[k] && dir[k] >= 0 && clueValue(s, b, k, dir[k]) !== num[k]) out.push(`clue at ${k} is wrong`);
  }
  return out;
}

// The first number in the ray of the clue at k, or 0.
function clueValue(s, b, k, d) {
  const first = b.ray(k, d).find((j) => s[j]);
  return first === undefined ? 0 : s[first];
}

module.exports = {
  answer(p) {
    const { n, solution: s } = p, out = [], b = board(p);
    const owner = new Int16Array(n * n).fill(-1);
    let id = 0;
    for (let k = 0; k < n * n; k++) {
      if (s[k] !== 1) continue;
      const { snake, bad } = snakeAt(s, b, k);
      if (bad) out.push(bad);
      for (const j of snake) owner[j] = id;
      id++;
    }
    return [...out, ...cellProblems(p, b, owner)];
  },
};
