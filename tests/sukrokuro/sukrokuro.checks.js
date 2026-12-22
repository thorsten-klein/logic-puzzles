// Extra checks for Sukrokuro, used by tests/games.spec.js (shared tests: lib/suite.js).

// One black cell per row and column; white cells hold 1..S-1 once per
// row and column; sums add up; a dot exactly where two cells differ by 1.

function lineProblems(p) {
  const { S, black, solution: s } = p, out = [];
  const want = Array.from({ length: S - 1 }, (_, i) => i + 1).join(',');
  const values = (cells) => cells.filter((k) => !black[k]).map((k) => s[k]).toSorted((a, b) => a - b).join(',');
  for (let i = 0; i < S; i++) {
    const row = Array.from({ length: S }, (_, j) => i * S + j), col = Array.from({ length: S }, (_, j) => j * S + i);
    if (values(row) !== want) out.push(`row ${i} holds ${values(row)}`);
    if (values(col) !== want) out.push(`column ${i} holds ${values(col)}`);
  }
  return out;
}

// Sum of the white cells after black cell k (step 1: right, S: down).
function runSum(p, k, step) {
  const { S, black, solution: s } = p;
  const end = step === S ? S * S : (Math.floor(k / S) + 1) * S;
  let t = 0;
  for (let j = k + step; j < end && !black[j]; j += step) t += s[j];
  return t;
}

function cellProblems(p) {
  const { S, black, dots, sum, solution: s } = p, out = [];
  const dotOk = (a, b, i) => black[b] || (Math.abs(s[a] - s[b]) === 1) === Boolean(dots[i]);
  const sumOk = (k, i, step) => !sum[i] || sum[i] === runSum(p, k, step);
  for (let k = 0; k < S * S; k++) {
    const right = k % S < S - 1, down = k < S * (S - 1);
    if (black[k] && !sumOk(k, 2 * k, 1)) out.push(`sum right of ${k}`);
    if (black[k] && !sumOk(k, 2 * k + 1, S)) out.push(`sum below ${k}`);
    if (!black[k] && right && !dotOk(k, k + 1, 2 * k)) out.push(`dot right of ${k}`);
    if (!black[k] && down && !dotOk(k, k + S, 2 * k + 1)) out.push(`dot below ${k}`);
  }
  return out;
}

module.exports = {
  answer: (p) => [...lineProblems(p), ...cellProblems(p)],
};
