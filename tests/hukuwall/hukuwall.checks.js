// Extra checks for Hukuwall, used by tests/games.spec.js (shared tests: lib/suite.js).

// Every open cell has a line; given cells keep theirs. Per letter: the
// lines ending next to it have different lengths, at least one line;
// same letters, same total; different letters, different totals.
// Values: 1 across, 2 down.

// Lengths of the lines that end next to the letter at k.
function lineLengths(p, k) {
  const { n, letter, solution: v } = p, lens = [];
  const at = (r, c) => (r < 0 || c < 0 || r >= n || c >= n ? -1 : r * n + c);
  const next = (j, dr, dc) => at(Math.floor(j / n) + dr, (j % n) + dc);
  for (const [dr, dc] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
    const dir = dr ? 2 : 1;
    let len = 0;
    for (let j = next(k, dr, dc); j >= 0 && !letter[j] && v[j] === dir; j = next(j, dr, dc)) len++;
    if (len) lens.push(len);
  }
  return lens;
}

function letterProblems(p, k, total) {
  const { letter } = p, out = [], lens = lineLengths(p, k);
  const sum = lens.reduce((a, b) => a + b, 0);
  if (!sum) out.push(`letter at ${k} has no line`);
  if (new Set(lens).size !== lens.length) out.push(`letter at ${k} has two lines of one length`);
  if (total.has(letter[k]) && total.get(letter[k]) !== sum) out.push(`letter ${letter[k]} has two totals`);
  total.set(letter[k], sum);
  return out;
}

module.exports = {
  answer(p) {
    const { n, letter, fixed, solution: v } = p, out = [], total = new Map();
    for (let k = 0; k < n * n; k++) {
      if (!letter[k] && ![1, 2].includes(v[k])) out.push(`cell ${k} has no line`);
      if (fixed[k] && v[k] !== fixed[k]) out.push(`given cell ${k} changed`);
      if (letter[k]) out.push(...letterProblems(p, k, total));
    }
    const sums = [...total.values()];
    if (new Set(sums).size !== sums.length) out.push('two letters share a total');
    return out;
  },
};
