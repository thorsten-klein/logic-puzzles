// Extra checks for Hebi-Ichigo, used by tests/games.spec.js (shared tests: lib/suite.js).

// Snakes are 1..5 in a row by sides, do not touch, no snake lies in
// front of a head, and every clue names the first number in its ray.
module.exports = {
  answer(p) {
    const { n, black, dir, num, solution: s } = p, out = [];
    const DR = [-1, 1, 0, 0], DC = [0, 0, -1, 1];
    const at = (r, c) => (r >= 0 && c >= 0 && r < n && c < n ? r * n + c : -1);
    const sides = (k) => [0, 1, 2, 3].map((d) => at(Math.floor(k / n) + DR[d], (k % n) + DC[d])).filter((j) => j >= 0);
    const ray = (k, d) => {
      const cells = [];
      for (let r = Math.floor(k / n) + DR[d], c = (k % n) + DC[d]; at(r, c) >= 0 && !black[at(r, c)]; r += DR[d], c += DC[d]) cells.push(at(r, c));
      return cells;
    };
    const owner = new Int16Array(n * n).fill(-1);
    let id = 0;
    for (let k = 0; k < n * n; k++) {
      if (s[k] !== 1) continue;
      const snake = [k];
      for (let v = 2; v <= 5; v++) {
        const next = sides(snake.at(-1)).filter((j) => s[j] === v && !snake.includes(j));
        if (next.length !== 1) { out.push(`snake at ${k} breaks at ${v}`); break; }
        snake.push(next[0]);
      }
      for (const j of snake) owner[j] = id;
      if (snake.length === 5) {
        const d = [0, 1, 2, 3].find((x) => sides(k).includes(snake[1]) && at(Math.floor(k / n) + DR[x], (k % n) + DC[x]) === snake[1]);
        const look = [1, 0, 3, 2][d];
        if (ray(k, look).some((j) => s[j])) out.push(`snake in front of the head at ${k}`);
      }
      id++;
    }
    for (let k = 0; k < n * n; k++) {
      if (s[k] && owner[k] < 0) out.push(`number ${s[k]} at ${k} is in no snake`);
      if (s[k] && black[k]) out.push(`number on black cell ${k}`);
      for (const j of sides(k)) if (s[k] && s[j] && owner[j] !== owner[k]) out.push(`snakes touch at ${k}`);
      if (black[k] && dir[k] >= 0) {
        const first = ray(k, dir[k]).find((j) => s[j]);
        if ((first === undefined ? 0 : s[first]) !== num[k]) out.push(`clue at ${k} is wrong`);
      }
    }
    return out;
  },
};
