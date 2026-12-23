// Extra checks for Calcudoku, used by tests/games.spec.js (shared tests: lib/suite.js).

// Each cage gives its target with its operation. For − and ÷ the order
// does not matter: bigger minus (or divided by) smaller. A hidden
// operation ('?', special rule) is any one that gives the target.
function result(op, v) {
  const hi = Math.max(...v), lo = Math.min(...v);
  if (op === '+') return v.reduce((a, b) => a + b, 0);
  if (op === '*') return v.reduce((a, b) => a * b, 1);
  if (op === '-') return hi - lo;
  if (op === '/') return hi / lo;
  return v[0];
}

module.exports = {
  answer(p) {
    const out = [];
    for (const { cells, op, target } of p.cages) {
      const v = cells.map((k) => p.solution[k]);
      const ops = op === '?' ? ['+', '*', ...(cells.length === 2 ? ['-', '/'] : [])] : [op];
      if ((op === '-' || op === '/') && cells.length !== 2) out.push(`${op} cage at ${cells} has ${cells.length} cells`);
      if (op === '?' && cells.length < 2) out.push(`hidden cage at ${cells} has one cell`);
      if (!ops.some((o) => result(o, v) === target)) out.push(`cage at ${cells} (${op}${target}) does not fit`);
    }
    const covered = p.cages.flatMap((c) => c.cells).sort((a, b) => a - b);
    if (covered.join() !== [...new Array(p.n * p.n).keys()].join()) out.push('cages do not cover each cell once');
    return out;
  },
};
