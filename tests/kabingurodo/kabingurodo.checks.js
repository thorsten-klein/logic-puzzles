// Extra checks for Kabingurodo, used by tests/games.spec.js (shared tests: lib/suite.js).

// Circles are white, givens kept, no two black cells side by side, the
// white cells form one area, and every white path between two circles
// turns at least twice (no white straight or one-turn path).
// Values: 1 white, 2 black.
const nbsOf = (n, k) => [k >= n ? k - n : -1, k < n * (n - 1) ? k + n : -1, k % n ? k - 1 : -1, k % n < n - 1 ? k + 1 : -1].filter((j) => j >= 0);

// Circles, givens and black cells side by side.
function cellProblems(p, white) {
  const { n, circle, fixed, solution: v } = p, out = [];
  for (let k = 0; k < n * n; k++) {
    if (circle[k] && !white(k)) out.push(`circle ${k} is black`);
    if (fixed[k] && v[k] !== fixed[k]) out.push(`given cell ${k} changed`);
    if (!white(k) && nbsOf(n, k).some((j) => !white(j))) out.push(`black cells touch at ${k}`);
  }
  return out;
}

function whiteInParts(p, white) {
  const whites = [...p.solution.keys()].filter((k) => white(k)), seen = new Set([whites[0]]), stack = [whites[0]];
  while (stack.length) for (const j of nbsOf(p.n, stack.pop())) if (white(j) && !seen.has(j)) { seen.add(j); stack.push(j); }
  return seen.size !== whites.length;
}

// All white cells on a straight run from a to b (b excluded).
function runWhite(n, white, a, b) {
  const step = Math.sign(Math.floor(b / n) - Math.floor(a / n)) * n + Math.sign((b % n) - (a % n));
  let k = a + step;
  while (k !== b && white(k)) k += step;
  return k === b;
}

// White paths with at most one turn between circles a and b.
function pathsBetween(n, white, a, b) {
  if (Math.floor(a / n) === Math.floor(b / n) || a % n === b % n) return runWhite(n, white, a, b) ? [`straight white path ${a}-${b}`] : [];
  const vias = [Math.floor(a / n) * n + (b % n), Math.floor(b / n) * n + (a % n)];
  return vias.filter((via) => white(via) && runWhite(n, white, a, via) && runWhite(n, white, via, b)).map(() => `one-turn white path ${a}-${b}`);
}

function shortPaths(p, white) {
  const cs = [...p.circle.keys()].filter((k) => p.circle[k]);
  return cs.flatMap((a) => cs.filter((x) => x > a).flatMap((b) => pathsBetween(p.n, white, a, b)));
}

module.exports = {
  answer(p) {
    const white = (k) => p.solution[k] === 1;
    const out = [...cellProblems(p, white), ...shortPaths(p, white)];
    if (whiteInParts(p, white)) out.push('white cells in parts');
    return out;
  },
};
