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

// Steps (row, column) of the sums of a black cell. With the special rule:
// up right, down right, down left, up left.
const STRAIGHT = [[0, 1], [1, 0]], DIAGONAL = [[-1, 1], [1, 1], [1, -1], [-1, -1]];

// Sum of the white cells from black cell k, up to a black cell or the edge.
function runSum(p, k, [dr, dc]) {
  const { S, black, solution: s } = p;
  let t = 0;
  for (let r = Math.floor(k / S) + dr, c = (k % S) + dc; r >= 0 && c >= 0 && r < S && c < S && !black[r * S + c]; r += dr, c += dc) t += s[r * S + c];
  return t;
}

// The sums add up. With the special rule a black cell gives at most two,
// in opposite corners.
function sumProblems(p) {
  const { S, black, sum } = p, out = [], dirs = p.diag ? DIAGONAL : STRAIGHT;
  for (let k = 0; k < S * S; k++) {
    const mine = dirs.map((_, d) => sum[dirs.length * k + d]);
    if (!black[k] && mine.some(Boolean)) out.push(`sum in white cell ${k}`);
    if (mine.filter(Boolean).length > 2) out.push(`more than two sums in cell ${k}`);
    if (p.diag && (mine[0] || mine[2]) && (mine[1] || mine[3])) out.push(`sums of cell ${k} are not in opposite corners`);
    dirs.forEach((step, d) => { if (mine[d] && mine[d] !== runSum(p, k, step)) out.push(`sum ${d} of cell ${k}`); });
  }
  return out;
}

function cellProblems(p) {
  const { S, black, dots, solution: s } = p, out = [];
  const dotOk = (a, b, i) => black[b] || (Math.abs(s[a] - s[b]) === 1) === Boolean(dots[i]);
  for (let k = 0; k < S * S; k++) {
    const right = k % S < S - 1, down = k < S * (S - 1);
    if (!black[k] && right && !dotOk(k, k + 1, 2 * k)) out.push(`dot right of ${k}`);
    if (!black[k] && down && !dotOk(k, k + S, 2 * k + 1)) out.push(`dot below ${k}`);
  }
  return out;
}

module.exports = {
  answer: (p) => [...lineProblems(p), ...cellProblems(p), ...sumProblems(p)],
};
