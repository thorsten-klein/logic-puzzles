// Extra checks for Rimotoejji, used by tests/games.spec.js (shared tests: lib/suite.js).

// Every dot has 2 lines. Each clue square is inside the loop; an arrow
// points the one way with the longest straight run of inside squares,
// a cross (5) has a tie.

// Line helpers for N × N dots: h(r, c) dot (r, c)-(r, c+1), v(r, c) dot (r, c)-(r+1, c).
function lines(N, s) {
  const h = (r, c) => c >= 0 && c < N - 1 && s[r * (N - 1) + c] === 1;
  const v = (r, c) => r >= 0 && r < N - 1 && s[N * (N - 1) + r * N + c] === 1;
  return { h, v };
}

function dotProblems(N, { h, v }) {
  const out = [];
  for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
    const d = h(r, c - 1) + h(r, c) + v(r - 1, c) + v(r, c);
    if (d !== 2) out.push(`dot ${r},${c} has ${d} lines`);
  }
  return out;
}

// Problem with the clue of square (i, j), or null.
function clueProblem(clue, i, j, { h, v }) {
  const wall = [(y, x) => h(y, x), (y, x) => h(y + 1, x), (y, x) => v(y, x), (y, x) => v(y, x + 1)];
  const step = [[-1, 0], [1, 0], [0, -1], [0, 1]];
  const runLen = (d) => {
    let y = i, x = j, len = 0;
    while (!wall[d](y, x)) { y += step[d][0]; x += step[d][1]; len++; }
    return len;
  };
  let crossings = 0;
  for (let y = i; y >= 0; y--) if (h(y, j)) crossings++;
  if (crossings % 2 === 0) return 'outside';
  const lens = [0, 1, 2, 3].map(runLen), best = Math.max(...lens);
  const ties = lens.filter((x) => x === best).length;
  const ok = clue === 5 ? ties > 1 : ties === 1 && lens[clue - 1] === best;
  return ok ? null : 'wrong';
}

module.exports = {
  answer(p) {
    const { n: N, clue, solution: s } = p, M = N - 1, ln = lines(N, s);
    const out = dotProblems(N, ln);
    for (let f = 0; f < M * M; f++) {
      const bad = clue[f] && clueProblem(clue[f], Math.floor(f / M), f % M, ln);
      if (bad) out.push(`clue ${f} is ${bad}`);
    }
    return out;
  },
};
