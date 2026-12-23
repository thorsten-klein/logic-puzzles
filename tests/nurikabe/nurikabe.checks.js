// Extra checks for Nurikabe, used by tests/games.spec.js (shared tests: lib/suite.js).

const { groupsOf } = require('../lib/kinds');

// Each island has one number, its size. The sea (1) is connected and
// has no 2×2 block (with the special rule p.line: no five in a row).
// Cell groups that may not be all sea.
function windows(n, line) {
  const out = [];
  const row = (k) => [0, 1, 2, 3, 4].map((i) => k + i), col = (k) => [0, 1, 2, 3, 4].map((i) => k + i * n);
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
    const k = r * n + c;
    if (!line && r < n - 1 && c < n - 1) out.push([k, k + 1, k + n, k + n + 1]);
    if (line && c + 4 < n) out.push(row(k));
    if (line && r + 4 < n) out.push(col(k));
  }
  return out;
}

module.exports = {
  answer(p) {
    const { n, clues, solution: s } = p, out = [];
    for (const g of groupsOf(n, n, (k) => s[k] === 2)) {
      const nums = g.filter((k) => clues[k] > 0);
      if (nums.length !== 1) out.push(`an island at cell ${g[0]} has ${nums.length} numbers`);
      else if (clues[nums[0]] !== g.length) out.push(`island ${clues[nums[0]]} has ${g.length} cells`);
    }
    if (groupsOf(n, n, (k) => s[k] === 1).length > 1) out.push('the sea is split');
    for (const g of windows(n, p.line)) if (g.every((x) => s[x] === 1)) out.push(`sea at cells ${g} breaks the rule`);
    return out;
  },
};
