// Extra checks for Round Trip, used by tests/games.spec.js (shared tests: lib/suite.js).

// The lines form one loop: each cell has 0, 2 or 4 lines (4: it goes
// straight across), and following it uses every line. Each clue is the
// length of the first straight piece along its row or column.
const { on, degree, follow, withoutHintSearch } = require('../lib/loops');

// Length of the first straight piece along `cells` (side dir), or 0.
function firstPiece(g, s, cells, dir) {
  const along = (k) => on(s, g.cellEdges[k][dir]);
  const i = cells.findIndex(along);
  if (i < 0) return 0;
  let j = i;
  while (along(cells[j])) j++;
  return j - i + 1;
}

function clueProblems(p) {
  const { n, clues, g, solution: s } = p, out = [];
  for (let i = 0; i < n; i++) {
    const row = Array.from({ length: n }, (_, j) => i * n + j), col = Array.from({ length: n }, (_, j) => j * n + i);
    const want = [[clues.l[i], firstPiece(g, s, row, 3)], [clues.r[i], firstPiece(g, s, row.toReversed(), 2)],
      [clues.t[i], firstPiece(g, s, col, 1)], [clues.b[i], firstPiece(g, s, col.toReversed(), 0)]];
    want.forEach(([c, v], j) => { if (c >= 0 && c !== v) out.push(`clue ${'lrtb'[j]}${i} is ${c}, piece is ${v}`); });
  }
  return out;
}

module.exports = {
  skipKind: 'the loop may cross itself (cells with 4 lines)',
  answer(p) {
    const { n, g, solution: s } = p, out = [];
    for (let k = 0; k < n * n; k++) if (![0, 2, 4].includes(degree(g, s, k))) out.push(`cell ${k} has ${degree(g, s, k)} lines`);
    const lines = s.filter((v) => v === 1).length;
    const count = follow(g, s, [...s.keys()].find((e) => on(s, e)), lines).length;
    if (count !== lines) out.push(`the loop uses ${count} of ${lines} lines`);
    return [...out, ...clueProblems(p)];
  },
  workout: withoutHintSearch,
};
