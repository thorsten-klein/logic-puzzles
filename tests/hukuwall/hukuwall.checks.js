// Extra checks for Hukuwall, used by tests/games.spec.js (shared tests: lib/suite.js).

// Every open cell has a line; given cells keep theirs. Per letter: the
// lines ending next to it have different lengths, at least one line;
// same letters, same total; different letters, different totals.
// Values: 1 across, 2 down.
module.exports = {
  answer(p) {
    const { n, letter, fixed, solution: v } = p, out = [], total = new Map();
    const at = (r, c) => (r < 0 || c < 0 || r >= n || c >= n ? -1 : r * n + c);
    for (let k = 0; k < n * n; k++) {
      if (!letter[k] && ![1, 2].includes(v[k])) out.push(`cell ${k} has no line`);
      if (fixed[k] && v[k] !== fixed[k]) out.push(`given cell ${k} changed`);
      if (!letter[k]) continue;
      const lens = [];
      for (const [dr, dc] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
        const dir = dr ? 2 : 1;
        let len = 0, j = at(Math.floor(k / n) + dr, (k % n) + dc);
        while (j >= 0 && !letter[j] && v[j] === dir) { len++; j = at(Math.floor(j / n) + dr, (j % n) + dc); }
        if (len) lens.push(len);
      }
      const sum = lens.reduce((a, b) => a + b, 0);
      if (!sum) out.push(`letter at ${k} has no line`);
      if (new Set(lens).size !== lens.length) out.push(`letter at ${k} has two lines of one length`);
      if (total.has(letter[k]) && total.get(letter[k]) !== sum) out.push(`letter ${letter[k]} has two totals`);
      total.set(letter[k], sum);
    }
    const sums = [...total.values()];
    if (new Set(sums).size !== sums.length) out.push('two letters share a total');
    return out;
  },
};
