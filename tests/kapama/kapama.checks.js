// Extra checks for Kapama, used by tests/games.spec.js (shared tests: lib/suite.js).

// Row and column counts hold, line cells are white, givens kept. The
// shapes (black areas) pair up: at each line, the shapes at its two ends
// are mirror images across the cell's other diagonal, and every shape is
// in one such pair. Values: 1 black, 2 white.

const nbsOf = (n, k) => [k >= n ? k - n : -1, k < n * (n - 1) ? k + n : -1, k % n ? k - 1 : -1, k % n < n - 1 ? k + 1 : -1].filter((j) => j >= 0);

// Black area number of each cell (-1: white).
function areasOf(n, black) {
  const id = new Int32Array(n * n).fill(-1);
  let next = 0;
  for (let k = 0; k < n * n; k++) {
    if (!black(k) || id[k] >= 0) continue;
    const stack = [k];
    id[k] = next;
    while (stack.length) for (const j of nbsOf(n, stack.pop())) if (black(j) && id[j] < 0) { id[j] = next; stack.push(j); }
    next++;
  }
  return { id, count: next };
}

function countProblems(p, black) {
  const { n, rows, cols, line, fixed, solution: v } = p, out = [];
  for (let i = 0; i < n; i++) {
    let r = 0, c = 0;
    for (let j = 0; j < n; j++) { r += black(i * n + j); c += black(j * n + i); }
    if (r !== rows[i]) out.push(`row ${i} count`);
    if (c !== cols[i]) out.push(`column ${i} count`);
  }
  for (let k = 0; k < n * n; k++) {
    if (line[k] && black(k)) out.push(`line cell ${k} is black`);
    if (fixed[k] && v[k] !== fixed[k]) out.push(`given cell ${k} changed`);
  }
  return out;
}

// Problem with the twins at line cell k, or null. Marks used areas.
function twinProblem(p, k, areas, used) {
  const { n, line } = p, r0 = Math.floor(k / n), c0 = k % n;
  const back = line[k] === 1;
  const ends = back ? [[r0 - 1, c0 - 1], [r0 + 1, c0 + 1]] : [[r0 - 1, c0 + 1], [r0 + 1, c0 - 1]];
  const mirror = (j) => {
    const r = Math.floor(j / n), c = j % n;
    return back ? (r0 + c0 - c) * n + (c0 + r0 - r) : (r0 + c - c0) * n + (c0 + r - r0);
  };
  const [a, b] = ends.map(([r, c]) => (r >= 0 && c >= 0 && r < n && c < n ? areas.id[r * n + c] : -1));
  if (a < 0 || b < 0 || a === b) return 'missing twin';
  const cellsOf = (x) => [...areas.id.keys()].filter((j) => areas.id[j] === x);
  const want = cellsOf(a).map(mirror).sort((x, y) => x - y).join(), got = cellsOf(b).sort((x, y) => x - y).join();
  if (want !== got) return 'not mirrored';
  used.add(a);
  used.add(b);
  return null;
}

module.exports = {
  answer(p) {
    const black = (k) => (p.solution[k] === 1 ? 1 : 0);
    const out = countProblems(p, black), areas = areasOf(p.n, black), used = new Set();
    for (let k = 0; k < p.n * p.n; k++) {
      const bad = p.line[k] && twinProblem(p, k, areas, used);
      if (bad) out.push(`line ${k}: ${bad}`);
    }
    if (used.size !== areas.count) out.push('a shape has no twin');
    return out;
  },
  // Coverage: most boards need no given cells. Make boards until one
  // does, so the code that adds and thins givens runs.
  async workout(page) {
    await page.evaluate(() => {
      const { cfg } = window.__puzzleTest;
      for (let i = 0; i < 200; i++) if (cfg.generate(cfg.size.max).fixed.some(Boolean)) break;
    });
  },
};
