// Kabingurodo. Blacken some cells. Circles stay white. Black cells never
// touch by a side. All white cells form one area. Every white path from
// one circle to another turns at least twice: so a straight path, or a
// path with one turn, between two circles has a black cell. Some cells
// are given. Cell values: 1 white, 2 black (0 in the state: not set yet).

(() => {
  const WHITE = 1, BLACK = 2;
  const { el } = Cells;
  const SAY = { [WHITE]: 'white', [BLACK]: 'black' };

  const nbs = (n, k) => {
    const r = Math.floor(k / n), c = k % n, out = [];
    if (r > 0) out.push(k - n);
    if (r < n - 1) out.push(k + n);
    if (c > 0) out.push(k - 1);
    if (c < n - 1) out.push(k + 1);
    return out;
  };

  // Cells strictly between a and b on one row or column, or null.
  function between(n, a, b) {
    const ra = Math.floor(a / n), ca = a % n, rb = Math.floor(b / n), cb = b % n, out = [];
    if (ra === rb) for (let c = Math.min(ca, cb) + 1; c < Math.max(ca, cb); c++) out.push(ra * n + c);
    else if (ca === cb) for (let r = Math.min(ra, rb) + 1; r < Math.max(ra, rb); r++) out.push(r * n + ca);
    else return null;
    return out;
  }

  // Paths with at most one turn between two circles: { a, b, via, cells }.
  // Each needs a black cell.
  function shortPaths(p) {
    const { n, circle } = p, list = [...circle.keys()].filter((k) => circle[k]), out = [];
    for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
      const a = list[i], b = list[j], line = between(n, a, b);
      if (line) { out.push({ a, b, via: -1, cells: line }); continue; }
      for (const via of [Math.floor(a / n) * n + (b % n), Math.floor(b / n) * n + (a % n)]) {
        out.push({ a, b, via, cells: [...between(n, a, via), via, ...between(n, via, b)] });
      }
    }
    return out;
  }

  // True if the cells that are not black (unknown counts as white) form
  // one area.
  function connected(n, val) {
    const open = [...val.keys()].filter((k) => val[k] !== BLACK);
    if (!open.length) return true;
    const seen = new Set([open[0]]), stack = [open[0]];
    while (stack.length) {
      for (const j of nbs(n, stack.pop())) if (val[j] !== BLACK && !seen.has(j)) { seen.add(j); stack.push(j); }
    }
    return seen.size === open.length;
  }

  // --- Solver --------------------------------------------------------

  function solve(p, stopAt = 2, maxNodes = 300000) {
    const { n, circle, fixed } = p, N = n * n, val = new Uint8Array(N), solutions = [];
    const paths = shortPaths(p), byCell = Array.from({ length: N }, () => []);
    for (const path of paths) for (const k of path.cells) byCell[k].push(path.cells);
    let nodes = 0;
    const fits = (k, v) => {
      if (v === BLACK) return nbs(n, k).every((j) => val[j] !== BLACK) && connected(n, val);
      return byCell[k].every((cells) => cells.some((j) => val[j] !== WHITE));
    };
    const rec = (k) => {
      if (solutions.length >= stopAt || ++nodes > maxNodes) return;
      if (k === N) { solutions.push(Uint8Array.from(val)); return; }
      let opts = [WHITE, BLACK];
      if (circle[k]) opts = [WHITE];
      else if (fixed[k]) opts = [fixed[k]];
      for (const v of opts) {
        val[k] = v;
        if (fits(k, v)) rec(k + 1);
      }
      val[k] = 0;
    };
    // A path with no cells (two circles side by side) can never work.
    if (paths.every((path) => path.cells.length)) rec(0);
    return { solutions, capped: nodes > maxNodes };
  }

  // --- Making a board ------------------------------------------------

  // Random black cells that keep the rules.
  function randomBlack(n) {
    const val = new Uint8Array(n * n).fill(WHITE);
    for (const k of PuzzleShell.shuffle([...val.keys()])) {
      if (Math.random() < 0.2 || nbs(n, k).some((j) => val[j] === BLACK)) continue;
      val[k] = BLACK;
      if (!connected(n, val)) val[k] = WHITE;
    }
    return val;
  }

  // As many circles as the answer allows, in random order.
  function addCircles(p) {
    const val = p.solution;
    for (const k of PuzzleShell.shuffle([...val.keys()])) {
      if (val[k] !== WHITE) continue;
      p.circle[k] = 1;
      if (!shortPaths(p).every((path) => path.cells.some((j) => val[j] === BLACK))) p.circle[k] = 0;
    }
  }

  // Random black cells with as many circles as they allow.
  function make(n) {
    const p = { n, circle: new Uint8Array(n * n), fixed: new Uint8Array(n * n), solution: randomBlack(n) };
    addCircles(p);
    return p;
  }

  // --- Hints ---------------------------------------------------------

  function hintSetup(p, s) {
    const { n, circle, fixed } = p, N = n * n;
    const name = (k) => PuzzleShell.cellName(k, n);
    const cand = Array.from({ length: N }, (_, k) => {
      if (circle[k]) return [WHITE];
      if (fixed[k]) return [fixed[k]];
      return s[k] ? [s[k]] : [WHITE, BLACK];
    });
    const units = [];
    for (let k = 0; k < N; k++) {
      for (const j of nbs(n, k)) {
        if (j > k) units.push({ name: `the cells ${name(k)} and ${name(j)}`, cells: [k, j], ok: (get) => get(k) !== BLACK || get(j) !== BLACK });
      }
      if (cand[k].length > 1) units.push(areaUnit(p, k, name));
    }
    for (const { a, b, via, cells } of shortPaths(p)) {
      const how = via < 0 ? '' : ` through ${name(via)}`;
      units.push({ name: `the path from ${name(a)} to ${name(b)}${how}`, cells, ok: (get) => cells.some((j) => get(j) !== WHITE) });
    }
    return { cand, units, name, say: (v) => SAY[v], maxWays: 20000 };
  }

  // Cell k by the white area: black there must not cut the cells that
  // can still be white into parts.
  function areaUnit(p, k, name) {
    return {
      name: `the white area at ${name(k)}`,
      cells: [k],
      ways(cand) {
        const val = cand.map((c) => (c.length === 1 ? c[0] : 0));
        const ok = cand[k].filter((v) => { val[k] = v; return v === WHITE || connected(p.n, val); });
        return { any: ok.length > 0, seen: [new Set(ok)] };
      },
    };
  }

  // Black square or white dot for value v in the cell at (x, y).
  function drawValue(g, x, y, s, v, cls) {
    if (v === BLACK) el('rect', { x: x + 2, y: y + 2, width: s - 4, height: s - 4, class: 'kb-black' + cls }, g);
    if (v === WHITE) el('circle', { cx: x + s / 2, cy: y + s / 2, r: s * 0.08, class: 'kb-dot' + cls }, g);
  }

  // g: per cell 'o' for a circle or '.'. f: per cell 0, or its given value.
  Cells.startGame({
    id: 'kabingurodo',
    name: 'Kabingurodo',
    rules: 'Blacken some cells. Cells with circles stay white. Black cells never touch by a side. All white cells form one ' +
      'connected area. Every path on white cells from one circle to another must turn at least twice. ' +
      'Grey black cells and grey dots are given.',
    controls: 'Click a cell to blacken it, again for a white dot, again to clear. Right click cycles the other way.',
    size: { min: 5, max: 8, def: 6 },
    solvedText: 'Every road curves — nicely done.',
    order: [0, BLACK, WHITE],
    blank: WHITE,
    clue: (p, k) => p.circle[k] > 0,
    make,
    solve,
    setup: hintSetup,
    say: SAY,
    wrong: 'This cell is wrong.',
    prefix: 'kb',
    cellPx: [30, 52],
    drawClue: (g, p, k, x, y, s) => el('circle', { cx: x + s / 2, cy: y + s / 2, r: s * 0.34, class: 'kb-circle' }, g),
    drawValue,
    encode: (p) => ({ n: p.n, g: Array.from(p.circle, (v) => (v ? 'o' : '.')).join(''), f: p.fixed.join('') }),
    parse(d) {
      const n = Cells.parseGrid(d, ['g', 'f'], { g: /^[.o]*$/, f: /^[0-2]*$/ });
      return { n, circle: Uint8Array.from(String(d.g), (x) => (x === 'o' ? 1 : 0)), fixed: Uint8Array.from(String(d.f), Number) };
    },
  });
})();
