// Extra checks for Round Trip, used by tests/games.spec.js (shared tests: lib/suite.js).

// The lines form one loop: each cell has 0, 2 or 4 lines (4: it goes
// straight across), and following it uses every line. Each clue is the
// length of the first straight piece along its row or column.
module.exports = {
  skipKind: 'the loop may cross itself (cells with 4 lines)',
  answer(p) {
    const { n, clues, g, solution: s } = p, out = [];
    const on = (e) => e >= 0 && s[e] === 1;
    const deg = (k) => g.cellEdges[k].filter(on).length;
    for (let k = 0; k < n * n; k++) if (![0, 2, 4].includes(deg(k))) out.push(`cell ${k} has ${deg(k)} lines`);
    // Follow the loop (straight on at a crossing).
    const lines = s.filter((v) => v === 1).length;
    const start = [...s.keys()].find(on);
    let [k] = g.ends[start], e = start, count = 0;
    const back = [1, 0, 3, 2];
    do {
      const [a, b] = g.ends[e];
      const from = g.cellEdges[k === a ? b : a].indexOf(e);
      k = k === a ? b : a;
      const es = g.cellEdges[k];
      e = deg(k) === 4 ? es[back[from]] : es.find((x) => on(x) && x !== e);
      count++;
    } while (e !== start && count <= lines);
    if (count !== lines) out.push(`the loop uses ${count} of ${lines} lines`);
    // Clues.
    const along = (k1, dir) => on(g.cellEdges[k1][dir]);
    const first = (cells, dir) => {
      for (let i = 0; i < cells.length; i++) {
        if (!along(cells[i], dir)) continue;
        let j = i;
        while (along(cells[j], dir)) j++;
        return j - i + 1;
      }
      return 0;
    };
    for (let i = 0; i < n; i++) {
      const row = Array.from({ length: n }, (_, j) => i * n + j), col = Array.from({ length: n }, (_, j) => j * n + i);
      const want = [[clues.l[i], first(row, 3)], [clues.r[i], first(row.slice().reverse(), 2)], [clues.t[i], first(col, 1)], [clues.b[i], first(col.slice().reverse(), 0)]];
      want.forEach(([c, v], j) => { if (c >= 0 && c !== v) out.push(`clue ${'lrtb'[j]}${i} is ${c}, piece is ${v}`); });
    }
    return out;
  },
  // With the hint search switched off: decode falls back to the full
  // search, and hints end in a reveal.
  async workout(page) {
    await page.evaluate(() => {
      const { cfg } = window.__puzzleTest;
      const d = JSON.parse(JSON.stringify(cfg.encode(cfg.generate(cfg.size.min))));
      const real = PuzzleShell.unitHint;
      PuzzleShell.unitHint = () => null;
      try {
        const q = cfg.decode(d), s = cfg.newState(q);
        for (let i = 0; i < 500; i++) {
          const h = cfg.hints(q, s)[0];
          if (!h || h.reason.startsWith('No ')) break;
          cfg.applyHint(q, s, h);
        }
      } finally { PuzzleShell.unitHint = real; }
    });
  },
};
