// Kapama. Blacken cells to make pairs of twin shapes. Each diagonal line
// joins two twins: one shape touches each end of the line, and they are
// mirror images across the cell's other diagonal. Every black cell is in
// such a pair. Shapes never share a side. Cells with a line stay white.
// Numbers give the black cells per row (right) and column (bottom).
// Some cells may be given. Cell values: 1 black, 2 white (0: not set).

(() => {
  const BLACK = 1, WHITE = 2;
  const BACK = 1, SLASH = 2; // "\" and "/"
  const { el } = Cells;
  const SAY = { [BLACK]: 'black', [WHITE]: 'white' };
  const MAX = 5;

  const nbs = (n, k) => {
    const r = Math.floor(k / n), c = k % n, out = [];
    if (r > 0) out.push(k - n);
    if (r < n - 1) out.push(k + n);
    if (c > 0) out.push(k - 1);
    if (c < n - 1) out.push(k + 1);
    return out;
  };

  // The two end cells of the line at cell k, and the mirror map.
  function geometry(n, k, o) {
    const r0 = Math.floor(k / n), c0 = k % n;
    const at = (r, c) => (r < 0 || c < 0 || r >= n || c >= n ? -1 : r * n + c);
    if (o === BACK) return { ends: [at(r0 - 1, c0 - 1), at(r0 + 1, c0 + 1)], mirror: (j) => at(r0 + c0 - (j % n), c0 + r0 - Math.floor(j / n)) };
    return { ends: [at(r0 - 1, c0 + 1), at(r0 + 1, c0 - 1)], mirror: (j) => at(r0 + (j % n) - c0, c0 + Math.floor(j / n) - r0) };
  }

  // Shapes of up to MAX cells that hold `start` and avoid `bad` cells.
  function shapesFrom(n, start, bad) {
    const out = [], seen = new Set();
    const grow = (cells) => {
      const key = cells.slice().sort((a, b) => a - b).join(',');
      if (seen.has(key)) return;
      seen.add(key);
      out.push(cells);
      if (cells.length === MAX) return;
      for (const k of cells) for (const j of nbs(n, k)) if (!bad(j) && !cells.includes(j)) grow([...cells, j]);
    };
    if (start >= 0 && !bad(start)) grow([start]);
    return out;
  }

  // Twin b of shape a: inside the grid, off the lines, apart from a
  // (no shared cell or side).
  function twinsOk(n, line, a, b) {
    if (b.some((j) => j < 0 || line[j])) return false;
    const aSet = new Set(a);
    return !b.some((j) => aSet.has(j) || nbs(n, j).some((x) => aSet.has(x)));
  }

  // All twin pairs for the line at cell k: { black, ring } (ring: the
  // cells next to the pair, which stay white).
  function pairsAt(p, k) {
    const { n, line } = p, { ends, mirror } = geometry(n, k, line[k]);
    const out = [];
    for (const a of shapesFrom(n, ends[0], (j) => line[j] > 0)) {
      const b = a.map(mirror);
      if (!twinsOk(n, line, a, b)) continue;
      const black = new Set([...a, ...b]);
      const ring = new Set();
      for (const j of black) for (const x of nbs(n, j)) if (!black.has(x)) ring.add(x);
      out.push({ black: [...black], ring: [...ring] });
    }
    return out;
  }

  const lineCells = (p) => [...p.line.keys()].filter((k) => p.line[k]);

  // Pairs per line, made once per puzzle.
  function pairsOf(p) {
    if (!p.pairs) p.pairs = new Map(lineCells(p).map((k) => [k, pairsAt(p, k)]));
    return p.pairs;
  }

  // A pair fits cell values val (0: open) if its black cells may be black
  // and its ring may be white.
  const fits = (pair, ok) => pair.black.every((j) => ok(j, BLACK)) && pair.ring.every((j) => ok(j, WHITE));

  // --- Solver --------------------------------------------------------

  function solve(p, stopAt = 2, maxNodes = 200000) {
    const { n, rows, cols, line, fixed } = p, N = n * n, pairs = pairsOf(p), lines = lineCells(p);
    const val = new Uint8Array(N), solutions = [];
    // A given black cell stays open here: a pair must cover it.
    for (let k = 0; k < N; k++) if (line[k] || fixed[k] === WHITE) val[k] = WHITE;
    const rowB = new Int16Array(n), colB = new Int16Array(n);
    let nodes = 0;
    const ok = (j, v) => (!val[j] || val[j] === v) && (v !== WHITE || fixed[j] !== BLACK);
    const done = new Set();
    const finish = () => {
      for (let k = 0; k < N; k++) if (val[k] !== BLACK && fixed[k] === BLACK) return;
      if (rows.every((t, r) => rowB[r] === t) && cols.every((t, c) => colB[c] === t)) solutions.push(Uint8Array.from(val, (v) => (v === BLACK ? BLACK : WHITE)));
    };
    const rec = () => {
      if (solutions.length >= stopAt || ++nodes > maxNodes) return;
      // The line with the fewest pairs that still fit.
      let best = null, list = null;
      for (const k of lines) {
        if (done.has(k)) continue;
        const fit = pairs.get(k).filter((pr) => fits(pr, ok));
        if (!best || fit.length < list.length) { best = k; list = fit; }
      }
      if (best === null) { finish(); return; }
      done.add(best);
      for (const pr of list) place(pr);
      done.delete(best);
    };
    const place = (pr) => {
      const set = [];
      for (const j of pr.black) if (!val[j]) { val[j] = BLACK; set.push(j); rowB[Math.floor(j / n)]++; colB[j % n]++; }
      for (const j of pr.ring) if (!val[j]) { val[j] = WHITE; set.push(j); }
      if (set.every((j) => rowB[Math.floor(j / n)] <= rows[Math.floor(j / n)] && colB[j % n] <= cols[j % n])) rec();
      for (const j of set) { if (val[j] === BLACK) { rowB[Math.floor(j / n)]--; colB[j % n]--; } val[j] = 0; }
    };
    rec();
    return { solutions, capped: nodes > maxNodes };
  }

  // --- Making a board ------------------------------------------------

  // Random pairs on an empty grid. The answer, or null.
  function randomPairs(n) {
    const p = { n, line: new Uint8Array(n * n) }, black = new Uint8Array(n * n);
    for (let t = 0; t < 60 && black.filter(Boolean).length < n * n * 0.35; t++) {
      const k = (1 + Math.floor(Math.random() * (n - 2))) * n + 1 + Math.floor(Math.random() * (n - 2));
      if (p.line[k] || black[k] || nbs(n, k).some((j) => p.line[j])) continue;
      p.line[k] = Math.random() < 0.5 ? BACK : SLASH;
      const free = pairsAt(p, k).filter((pr) => pr.black.every((j) => !black[j]) && pr.ring.every((j) => !black[j]) && pr.black.every((j) => !nbs(n, j).some((x) => black[x])));
      if (!free.length) { p.line[k] = 0; continue; }
      for (const j of free[Math.floor(Math.random() * free.length)].black) black[j] = 1;
    }
    if (lineCells(p).length < 2) return null;
    const rows = Array.from({ length: n }, (_, r) => black.slice(r * n, r * n + n).filter(Boolean).length);
    const cols = Array.from({ length: n }, (_, c) => [...black.keys()].filter((k) => k % n === c && black[k]).length);
    return { n, line: p.line, rows, cols, fixed: new Uint8Array(n * n), solution: Uint8Array.from(black, (v) => (v ? BLACK : WHITE)) };
  }

  // --- Hints ---------------------------------------------------------

  function hintSetup(p, s) {
    const { n, line, fixed, rows, cols } = p, N = n * n, pairs = pairsOf(p);
    const name = (k) => PuzzleShell.cellName(k, n);
    const cand = Array.from({ length: N }, (_, k) => {
      if (line[k]) return [WHITE];
      if (fixed[k]) return [fixed[k]];
      return s[k] ? [s[k]] : [BLACK, WHITE];
    });
    const units = [];
    for (let i = 0; i < n; i++) {
      const row = Array.from({ length: n }, (_, c) => i * n + c), col = Array.from({ length: n }, (_, r) => r * n + i);
      units.push(countUnit(`row ${i + 1}`, row, rows[i]), countUnit(`column ${PuzzleShell.colName(i)}`, col, cols[i]));
    }
    for (const [k, list] of pairs) units.push(lineUnit(n, k, list, name));
    // Each cell: black only in a pair of some line.
    const cover = Array.from({ length: N }, () => []);
    for (const list of pairs.values()) for (const pr of list) for (const j of pr.black) cover[j].push(pr);
    for (let k = 0; k < N; k++) if (cand[k].length > 1) units.push(coverUnit(k, cover[k], name));
    return { cand, units, name, say: (v) => SAY[v], maxWays: 20000 };
  }

  function countUnit(name, cells, want) {
    return {
      name,
      cells,
      ok(get) {
        let black = 0, unknown = 0;
        for (const k of cells) { const v = get(k); if (v === BLACK) black++; else if (!v) unknown++; }
        return black <= want && black + unknown >= want;
      },
    };
  }

  // The twins of the line at k: the pairs that still fit decide.
  function lineUnit(n, k, list, name) {
    const cells = [...new Set(list.flatMap((pr) => [...pr.black, ...pr.ring]))];
    return {
      name: `the twins at the line in ${name(k)}`,
      cells,
      ways(cand) {
        const okv = (j, v) => cand[j].includes(v);
        const seen = cells.map(() => new Set());
        const fit = list.filter((pr) => fits(pr, okv));
        for (const pr of fit) {
          const black = new Set(pr.black), ring = new Set(pr.ring);
          cells.forEach((j, i) => {
            if (black.has(j)) seen[i].add(BLACK);
            else if (ring.has(j)) seen[i].add(WHITE);
            else for (const v of cand[j]) seen[i].add(v);
          });
        }
        return { any: fit.length > 0, seen };
      },
    };
  }

  // Cell k: black only if some pair that still fits holds it.
  function coverUnit(k, list, name) {
    return {
      name: `the twins that could reach ${name(k)}`,
      cells: [k],
      ways(cand) {
        const okv = (j, v) => cand[j].includes(v);
        const can = cand[k].filter((v) => v === WHITE || list.some((pr) => fits(pr, okv)));
        return { any: can.length > 0, seen: [new Set(can)] };
      },
    };
  }

  function drawValue(g, x, y, s, v, cls) {
    if (v === BLACK) el('rect', { x: x + 1, y: y + 1, width: s - 2, height: s - 2, class: 'kp-black' + cls }, g);
    if (v === WHITE) el('circle', { cx: x + s / 2, cy: y + s / 2, r: s * 0.08, class: 'kp-dot' + cls }, g);
  }

  // l: per cell 0, 1 "\" or 2 "/". f: per cell 0 or its given value.
  // r, c: black cells per row and column.
  Cells.startGame({
    id: 'kapama',
    name: 'Kapama',
    rules: 'Blacken cells to make pairs of twin shapes. Each diagonal line joins two twins: one shape touches each end of the ' +
      "line, and they are mirror images across the cell's other diagonal. Every black cell belongs to such a pair. " +
      `Shapes never share a side. Cells with a line stay white. Here a shape has at most ${MAX} cells. ` +
      'The numbers give the black cells in each row and column. Grey cells and dots are given.',
    controls: 'Click a cell to blacken it, again for a white dot, again to clear. Right click cycles the other way.',
    size: { min: 5, max: 10, def: 6 },
    solvedText: 'Every twin found its partner — nicely done.',
    order: [0, BLACK, WHITE],
    blank: WHITE,
    clue: (p, k) => p.line[k] > 0,
    make: randomPairs,
    solve,
    setup: hintSetup,
    say: SAY,
    wrong: 'This cell is wrong.',
    prefix: 'kp',
    cellPx: [30, 48],
    margin: 30,
    done: (p) => { delete p.pairs; },
    drawClue(g, p, k, x, y, s) {
      const back = p.line[k] === BACK;
      el('line', { x1: back ? x + 4 : x + s - 4, y1: y + 4, x2: back ? x + s - 4 : x + 4, y2: y + s - 4, class: 'kp-line' }, g);
    },
    drawValue,
    // The counts right of the rows and below the columns.
    decorate(g, p, s, W) {
      const X = s * 0.8;
      for (let i = 0; i < p.n; i++) {
        el('text', { x: W + X / 2, y: i * s + s / 2, 'font-size': s * 0.42, class: 'pt-clue kp-count' }, g).textContent = p.rows[i];
        el('text', { x: i * s + s / 2, y: W + X / 2, 'font-size': s * 0.42, class: 'pt-clue kp-count' }, g).textContent = p.cols[i];
      }
    },
    encode: (p) => ({ n: p.n, l: p.line.join(''), f: p.fixed.join(''), r: p.rows.join(','), c: p.cols.join(',') }),
    parse(d) {
      const n = Cells.parseGrid(d, ['l', 'f'], { l: /^[0-2]*$/, f: /^[0-2]*$/ });
      const rows = String(d.r).split(',').map(Number), cols = String(d.c).split(',').map(Number);
      if (rows.length !== n || cols.length !== n || [...rows, ...cols].some((x) => !Number.isInteger(x) || x < 0 || x > n)) throw new Error('Invalid counts');
      return { n, line: Uint8Array.from(String(d.l), Number), fixed: Uint8Array.from(String(d.f), Number), rows, cols };
    },
  });
})();
