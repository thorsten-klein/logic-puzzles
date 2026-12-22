// Extra checks for Obitaru, used by tests/games.spec.js (shared tests: lib/suite.js).

// One rectangle loop around each black circle with no other black
// circle inside; no two lines in the same direction share a cell; no
// line through a black circle; every white circle on a loop; numbers
// count the white circles on their loop.

const insideOf = (n) => ([r1, c1, r2, c2], k) => {
  const r = Math.floor(k / n), c = k % n;
  return r > r1 && r < r2 && c > c1 && c < c2;
};

// Cells on the border of loop q: [k, u] with u 1 across, 2 down, 3 both.
function borderCells(n, [r1, c1, r2, c2]) {
  const out = [];
  for (let r = r1; r <= r2; r++) for (let c = c1; c <= c2; c++) {
    const u = (r === r1 || r === r2 ? 1 : 0) | (c === c1 || c === c2 ? 2 : 0);
    if (u) out.push([r * n + c, u]);
  }
  return out;
}

// Problems of loop q; marks its cells in use and on.
function loopProblems(p, q, blacks, use, on) {
  const { n, circle, num } = p, out = [], [r1, c1, r2, c2] = q;
  if (r2 - r1 < 2 || c2 - c1 < 2) out.push(`loop ${q} has no inside`);
  const ins = blacks.filter((b) => insideOf(n)(q, b));
  if (ins.length !== 1) out.push(`loop ${q} has ${ins.length} black circles inside`);
  let whites = 0;
  for (const [k, u] of borderCells(n, q)) {
    if (use[k] & u) out.push(`two lines in one direction at ${k}`);
    use[k] |= u;
    on[k] = 1;
    if (circle[k] === 2) out.push(`line through black circle ${k}`);
    if (circle[k] === 1) whites++;
  }
  if (ins.length === 1 && num[ins[0]] >= 0 && num[ins[0]] !== whites) out.push(`number at ${ins[0]} is ${num[ins[0]]}, loop has ${whites}`);
  return out;
}

module.exports = {
  answer(p) {
    const { n, circle, solution } = p, out = [];
    const use = new Uint8Array(n * n), on = new Uint8Array(n * n), inside = insideOf(n);
    const blacks = [...circle.keys()].filter((k) => circle[k] === 2);
    if (solution.length !== blacks.length) out.push(`${solution.length} loops for ${blacks.length} black circles`);
    for (const q of solution) out.push(...loopProblems(p, q, blacks, use, on));
    for (const b of blacks) if (!solution.some((q) => inside(q, b))) out.push(`no loop around ${b}`);
    for (let k = 0; k < n * n; k++) if (circle[k] === 1 && !on[k]) out.push(`white circle ${k} off every loop`);
    return out;
  },
};
