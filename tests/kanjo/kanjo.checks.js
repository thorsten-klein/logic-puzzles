// Extra checks for Kanjo, used by tests/games.spec.js (shared tests: lib/suite.js).

// Every cell has 2 or 4 lines (4: a crossing, never on a number).
// Following the loops (straight on at a crossing): each loop has a
// number, and all cells of one number are on one loop. Given pieces are
// lines.
const { on, degree, follow, withoutHintSearch } = require('../lib/loops');

function cellProblems(p) {
  const { n, num, fixed, g, solution: s } = p, out = [];
  for (let k = 0; k < n * n; k++) {
    const d = degree(g, s, k);
    if (![2, 4].includes(d)) out.push(`cell ${k} has ${d} lines`);
    if (num[k] && d === 4) out.push(`crossing on number at ${k}`);
    [1, 2, 4, 8].forEach((b, i) => { if ((fixed[k] & b) && !on(s, g.cellEdges[k][i])) out.push(`given piece at ${k} not used`); });
  }
  return out;
}

// Loop number of each line, and how many loops.
function loopsOf(g, s) {
  const loopOf = new Int32Array(s.length).fill(-1);
  let count = 0;
  for (const start of s.keys()) {
    if (!on(s, start) || loopOf[start] >= 0) continue;
    for (const e of follow(g, s, start)) loopOf[e] = count;
    count++;
  }
  return { loopOf, count };
}

function numberProblems(p) {
  const { n, num, g, solution: s } = p, out = [], { loopOf, count } = loopsOf(g, s), numOf = new Map();
  for (let k = 0; k < n * n; k++) {
    if (!num[k]) continue;
    const loop = loopOf[g.cellEdges[k].find((e) => on(s, e))];
    if (numOf.has(loop) && numOf.get(loop) !== num[k]) out.push(`loop ${loop} has two numbers`);
    numOf.set(loop, num[k]);
  }
  const values = [...numOf.values()];
  if (new Set(values).size !== values.length) out.push('a number is on two loops');
  if (numOf.size !== count) out.push(`${count - numOf.size} loops without a number`);
  return out;
}

module.exports = {
  skipKind: 'several loops, and they may cross (cells with 4 lines)',
  answer: (p) => [...cellProblems(p), ...numberProblems(p)],
  workout: withoutHintSearch,
};
