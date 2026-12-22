// Extra checks for Slash Pack, used by tests/games.spec.js (shared tests: lib/suite.js).

// Each region of the answer holds 1..N once, no line ends inside the
// grid, numbered cells have no line, given cells keep their value.
// Values: 1 "/", 2 "\", 3 none.

function cellProblems(p) {
  const { n, num, fixed, solution: v } = p, out = [];
  for (let k = 0; k < n * n; k++) {
    if (num[k] && v[k] !== 3) out.push(`line on number at ${k}`);
    if (fixed[k] && v[k] !== fixed[k]) out.push(`given cell ${k} changed`);
  }
  for (let r = 1; r < n; r++) for (let c = 1; c < n; c++) {
    const g = (v[(r - 1) * n + c - 1] === 2) + (v[(r - 1) * n + c] === 1) + (v[r * n + c - 1] === 1) + (v[r * n + c] === 2);
    if (g === 1) out.push(`line ends at corner ${r},${c}`);
  }
  return out;
}

// Quarters (0 top, 1 right, 2 bottom, 3 left) joined to quarter q of k.
function links(p, k, q) {
  const { n, solution: v } = p;
  const same = { 3: [0, 1, 2, 3], 1: q === 0 || q === 3 ? [0, 3] : [1, 2], 2: q === 0 || q === 1 ? [0, 1] : [2, 3] }[v[k]];
  const out = same.map((x) => [k, x]);
  const r = Math.floor(k / n), c = k % n;
  if (q === 0 && r > 0) out.push([k - n, 2]);
  if (q === 2 && r < n - 1) out.push([k + n, 0]);
  if (q === 3 && c > 0) out.push([k - 1, 1]);
  if (q === 1 && c < n - 1) out.push([k + 1, 3]);
  return out;
}

// Numbers in the region of quarter q0 of k0; marks its quarters seen.
function regionNumbers(p, k0, q0, seen) {
  const stack = [[k0, q0]], nums = [];
  seen.add(4 * k0 + q0);
  while (stack.length) {
    const [k, q] = stack.pop();
    if (q === 0 && p.num[k]) nums.push(p.num[k]);
    for (const [k2, q2] of links(p, k, q)) {
      if (seen.has(4 * k2 + q2)) continue;
      seen.add(4 * k2 + q2);
      stack.push([k2, q2]);
    }
  }
  return nums.toSorted((a, b) => a - b).join();
}

module.exports = {
  answer(p) {
    const { n, N } = p, out = cellProblems(p), seen = new Set();
    const want = Array.from({ length: N }, (_, i) => i + 1).join();
    for (let k = 0; k < n * n; k++) for (let q = 0; q < 4; q++) {
      if (seen.has(4 * k + q)) continue;
      const nums = regionNumbers(p, k, q, seen);
      if (nums !== want) out.push(`region at ${k} has ${nums}`);
    }
    return out;
  },
};
