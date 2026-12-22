// Kapama. Blacken cells to make pairs of twin shapes. Each diagonal line
// joins two twins: one shape touches each end of the line, and they are
// mirror images across the cell's other diagonal. Every black cell is in
// such a pair. Shapes never share a side. Cells with a line stay white.
// Numbers give the black cells per row (right) and column (bottom).
// Some cells may be given. Cell values: 1 black, 2 white (0: not set).

(() => {
  const BLACK = 1, WHITE = 2;
  const BACK = 1, SLASH = 2; // "\" and "/"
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
    for (let k = 0; k < N; k++) if (line[k]) val[k] = WHITE; else if (fixed[k]) val[k] = fixed[k];
    const rowB = new Int16Array(n), colB = new Int16Array(n);
    let nodes = 0;
    const ok = (j, v) => !val[j] || val[j] === v;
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

  // Null when it takes too long.
  function generate(n) {
    let found = null;
    for (const stop = Date.now() + 30000; !found && Date.now() < stop;) {
      const p = randomPairs(n);
      if (p && makeUnique(p)) { thin(p); found = p; }
    }
    if (found) delete found.pairs;
    return found;
  }

  const open = (p, k) => !p.line[k] && !p.fixed[k];

  // Gives cells until the hints solve the board. False if the search
  // gets too big.
  function makeUnique(p) {
    for (;;) {
      if (logicSolve(p)) return true;
      const r = solve(p, 2);
      if (r.capped) return false;
      const alt = r.solutions.find((x) => x.some((v, k) => v !== p.solution[k]));
      const spots = [...p.solution.keys()].filter((k) => open(p, k) && (!alt || alt[k] !== p.solution[k]));
      if (!spots.length) return false;
      const k = spots[Math.floor(Math.random() * spots.length)];
      p.fixed[k] = p.solution[k];
    }
  }

  // Fewer given cells while the hints still solve the board.
  function thin(p) {
    for (const k of PuzzleShell.shuffle([...p.fixed.keys()])) {
      if (!p.fixed[k]) continue;
      const v = p.fixed[k];
      p.fixed[k] = 0;
      if (!logicSolve(p, 500)) p.fixed[k] = v;
    }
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

  // True if the hint deductions alone settle every cell (in less than ms).
  function logicSolve(p, ms = 4000) {
    const N = p.n * p.n;
    let found = 0;
    const want = (k, c) => {
      if (k === 0) found = 0;
      if (c.length === 1) found++;
      return k === N - 1 && found === N;
    };
    return Boolean(PuzzleShell.unitHint({ ...hintSetup(p, new Uint8Array(N)), want, ms }));
  }

  function hints(p, s) {
    const sol = p.solution;
    for (let k = 0; k < s.length; k++) if (open(p, k) && s[k] && s[k] !== sol[k]) return [{ cells: [k], v: 0, reason: 'This cell is wrong.' }];
    const step = PuzzleShell.unitHint({ ...hintSetup(p, s), want: (k, c) => c.length === 1 && open(p, k) && !s[k] });
    if (step) return [{ cells: [step.k], v: step.v, reason: step.reason }];
    const k = [...sol.keys()].find((x) => open(p, x) && !s[x]);
    return k === undefined ? [] : [{ cells: [k], v: sol[k], reason: `No simple step is left. This cell is ${SAY[sol[k]]}.` }];
  }

  // --- Page ----------------------------------------------------------

  const check = (p, s) => s.every((v, k) => !open(p, k) || (v || WHITE) === p.solution[k]);

  const NS = 'http://www.w3.org/2000/svg';
  function el(name, attrs, parent) {
    const e = document.createElementNS(NS, name);
    for (const a in attrs) e.setAttribute(a, attrs[a]);
    if (parent) parent.appendChild(e);
    return e;
  }

  function drawValue(g, x, y, s, v, cls) {
    if (v === BLACK) el('rect', { x: x + 1, y: y + 1, width: s - 2, height: s - 2, class: 'kp-black' + cls }, g);
    if (v === WHITE) el('circle', { cx: x + s / 2, cy: y + s / 2, r: s * 0.08, class: 'kp-dot' + cls }, g);
  }

  const mark = (p, s, k) => (open(p, k) ? ' ' + PuzzleShell.resultClass(s[k] || WHITE, p.solution[k], Boolean(s[k])) : '');

  function addInput(g, x, y, s, state, k, onChange) {
    const hit = el('rect', { x, y, width: s, height: s, fill: 'transparent' }, g);
    hit.style.cursor = 'pointer';
    const order = [0, BLACK, WHITE];
    const cycle = (step) => { state[k] = order[(order.indexOf(state[k]) + step) % 3]; onChange(); };
    hit.addEventListener('click', () => cycle(1));
    hit.addEventListener('contextmenu', (ev) => { ev.preventDefault(); cycle(2); });
  }

  function drawCell(g, p, state, k, s, opts) {
    const x = (k % p.n) * s, y = Math.floor(k / p.n) * s;
    if (p.line[k] === BACK) { el('line', { x1: x + 4, y1: y + 4, x2: x + s - 4, y2: y + s - 4, class: 'kp-line' }, g); return; }
    if (p.line[k] === SLASH) { el('line', { x1: x + s - 4, y1: y + 4, x2: x + 4, y2: y + s - 4, class: 'kp-line' }, g); return; }
    if (p.fixed[k]) { drawValue(g, x, y, s, p.fixed[k], ' given'); return; }
    drawValue(g, x, y, s, opts.result ? p.solution[k] : state[k], opts.result ? mark(p, state, k) : '');
    if (!opts.readonly) addInput(g, x, y, s, state, k, opts.onChange);
  }

  function render(p, state, opts = {}) {
    const { n } = p;
    const { readonly, result, hint } = opts;
    const s = Math.max(30, Math.min(48, Math.floor((Math.min(window.innerWidth, 900) - 70) / n)));
    const W = n * s, L = PuzzleShell.SVG_LABEL, X = s * 0.8;
    const svg = el('svg', { width: W + 4 + L + X, height: W + 4 + L + X, class: 'gx-board pt-board kp-board' + (readonly ? ' readonly' : '') });
    PuzzleShell.svgLabels(svg, n, n, s);
    const g = el('g', { transform: `translate(${L + 2} ${L + 2})` }, svg);
    const hintSet = new Set(hint ? hint.cells : []);
    for (let k = 0; k < n * n; k++) {
      const x = (k % n) * s, y = Math.floor(k / n) * s;
      el('rect', { x, y, width: s, height: s, class: 'gx-bg kp-cell' + (hintSet.has(k) ? ' hint' : '') + (result ? mark(p, state, k) : '') }, g);
    }
    for (let i = 1; i < n; i++) {
      el('line', { x1: i * s, y1: 0, x2: i * s, y2: W, class: 'gx-grid' }, g);
      el('line', { x1: 0, y1: i * s, x2: W, y2: i * s, class: 'gx-grid' }, g);
    }
    for (let k = 0; k < n * n; k++) drawCell(g, p, state, k, s, opts);
    el('rect', { x: 0, y: 0, width: W, height: W, class: 'gx-frame', fill: 'none' }, g);
    for (let i = 0; i < n; i++) {
      el('text', { x: W + X / 2, y: i * s + s / 2, 'font-size': s * 0.42, class: 'pt-clue kp-count' }, g).textContent = p.rows[i];
      el('text', { x: i * s + s / 2, y: W + X / 2, 'font-size': s * 0.42, class: 'pt-clue kp-count' }, g).textContent = p.cols[i];
    }
    return svg;
  }

  // l: per cell 0, 1 "\" or 2 "/". f: per cell 0 or its given value.
  // r, c: black cells per row and column.
  PuzzleShell.start({
    id: 'kapama',
    name: 'Kapama',
    rules: 'Blacken cells to make pairs of twin shapes. Each diagonal line joins two twins: one shape touches each end of the ' +
      "line, and they are mirror images across the cell's other diagonal. Every black cell belongs to such a pair. " +
      `Shapes never share a side. Cells with a line stay white. Here a shape has at most ${MAX} cells. ` +
      'The numbers give the black cells in each row and column. Grey cells and dots are given.',
    controls: 'Click a cell to blacken it, again for a white dot, again to clear. Right click cycles the other way.',
    size: { min: 5, max: 8, def: 6 },
    solvedText: 'Every twin found its partner — nicely done.',
    generate,
    encode: (p) => ({ n: p.n, l: p.line.join(''), f: p.fixed.join(''), r: p.rows.join(','), c: p.cols.join(',') }),
    decode(d) {
      const n = d?.n;
      if (!Number.isInteger(n) || n < 3 || n > 12) throw new Error('Invalid size');
      const l = String(d.l), f = String(d.f);
      if (l.length !== n * n || f.length !== n * n || !/^[0-2]*$/.test(l) || !/^[0-2]*$/.test(f)) throw new Error('Invalid board');
      const rows = String(d.r).split(',').map(Number), cols = String(d.c).split(',').map(Number);
      if (rows.length !== n || cols.length !== n || [...rows, ...cols].some((x) => !Number.isInteger(x) || x < 0 || x > n)) throw new Error('Invalid counts');
      const p = { n, line: Uint8Array.from(l, Number), fixed: Uint8Array.from(f, Number), rows, cols };
      const res = solve(p, 2, 1000000);
      if (res.solutions.length !== 1) throw new Error('Puzzle has no unique solution');
      p.solution = res.solutions[0];
      return p;
    },
    newState: (p) => new Uint8Array(p.n * p.n),
    saveState: (s) => Array.from(s).join(''),
    loadState(p, v) {
      const s = new Uint8Array(p.n * p.n);
      if (typeof v === 'string' && v.length === s.length) for (let k = 0; k < s.length; k++) s[k] = Number(v[k]) % 3;
      return s;
    },
    render,
    check,
    hints,
    applyHint(p, s, h) { for (const k of h.cells) s[k] = h.v; },
  });
})();
