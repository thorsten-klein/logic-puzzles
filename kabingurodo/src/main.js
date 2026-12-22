// Kabingurodo. Blacken some cells. Circles stay white. Black cells never
// touch by a side. All white cells form one area. Every white path from
// one circle to another turns at least twice: so a straight path, or a
// path with one turn, between two circles has a black cell. Some cells
// are given. Cell values: 1 white, 2 black (0 in the state: not set yet).

(() => {
  const WHITE = 1, BLACK = 2;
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

  // Null when it takes too long.
  function generate(n) {
    let found = null;
    for (const stop = Date.now() + 30000; !found && Date.now() < stop;) {
      const p = { n, circle: new Uint8Array(n * n), fixed: new Uint8Array(n * n), solution: randomBlack(n) };
      addCircles(p);
      if (makeUnique(p)) { thin(p); found = p; }
    }
    return found;
  }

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

  const open = (p, k) => !p.circle[k] && !p.fixed[k];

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

  // Black square or white dot for value v in the cell at (x, y).
  function drawValue(g, x, y, s, v, cls) {
    if (v === BLACK) el('rect', { x: x + 2, y: y + 2, width: s - 4, height: s - 4, class: 'kb-black' + cls }, g);
    if (v === WHITE) el('circle', { cx: x + s / 2, cy: y + s / 2, r: s * 0.08, class: 'kb-dot' + cls }, g);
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
    if (p.circle[k]) { el('circle', { cx: x + s / 2, cy: y + s / 2, r: s * 0.34, class: 'kb-circle' }, g); return; }
    if (p.fixed[k]) { drawValue(g, x, y, s, p.fixed[k], ' given'); return; }
    const v = opts.result ? p.solution[k] : state[k];
    drawValue(g, x, y, s, v, opts.result ? mark(p, state, k) : '');
    if (!opts.readonly) addInput(g, x, y, s, state, k, opts.onChange);
  }

  function render(p, state, opts = {}) {
    const { n } = p;
    const { readonly, result, hint } = opts;
    const s = Math.max(30, Math.min(52, Math.floor((Math.min(window.innerWidth, 900) - 40) / n)));
    const W = n * s, L = PuzzleShell.SVG_LABEL;
    const svg = el('svg', { width: W + 4 + L, height: W + 4 + L, class: 'gx-board pt-board kb-board' + (readonly ? ' readonly' : '') });
    PuzzleShell.svgLabels(svg, n, n, s);
    const g = el('g', { transform: `translate(${L + 2} ${L + 2})` }, svg);
    const hintSet = new Set(hint ? hint.cells : []);
    for (let k = 0; k < n * n; k++) {
      const x = (k % n) * s, y = Math.floor(k / n) * s;
      el('rect', { x, y, width: s, height: s, class: 'gx-bg kb-cell' + (hintSet.has(k) ? ' hint' : '') + (result ? mark(p, state, k) : '') }, g);
    }
    for (let i = 1; i < n; i++) {
      el('line', { x1: i * s, y1: 0, x2: i * s, y2: W, class: 'gx-grid' }, g);
      el('line', { x1: 0, y1: i * s, x2: W, y2: i * s, class: 'gx-grid' }, g);
    }
    for (let k = 0; k < n * n; k++) drawCell(g, p, state, k, s, opts);
    el('rect', { x: 0, y: 0, width: W, height: W, class: 'gx-frame', fill: 'none' }, g);
    return svg;
  }

  // g: per cell 'o' for a circle or '.'. f: per cell 0, or its given value.
  PuzzleShell.start({
    id: 'kabingurodo',
    name: 'Kabingurodo',
    rules: 'Blacken some cells. Cells with circles stay white. Black cells never touch by a side. All white cells form one ' +
      'connected area. Every path on white cells from one circle to another must turn at least twice. ' +
      'Grey black cells and grey dots are given.',
    controls: 'Click a cell to blacken it, again for a white dot, again to clear. Right click cycles the other way.',
    size: { min: 5, max: 8, def: 6 },
    solvedText: 'Every road curves — nicely done.',
    generate,
    encode: (p) => ({ n: p.n, g: Array.from(p.circle, (v) => (v ? 'o' : '.')).join(''), f: p.fixed.join('') }),
    decode(d) {
      const n = d?.n;
      if (!Number.isInteger(n) || n < 2 || n > 12) throw new Error('Invalid size');
      const g = String(d.g), f = String(d.f);
      if (g.length !== n * n || f.length !== n * n || !/^[.o]*$/.test(g) || !/^[0-2]*$/.test(f)) throw new Error('Invalid board');
      const p = { n, circle: Uint8Array.from(g, (x) => (x === 'o' ? 1 : 0)), fixed: Uint8Array.from(f, Number) };
      const res = solve(p, 2, 2000000);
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
