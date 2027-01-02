// Shared engine for games where each open cell takes one of a few values
// on an SVG grid (Slash Pack, Hukuwall, Kabingurodo, Kapama). Exposes the
// global `Cells`.
//
// A puzzle p has { n, fixed, solution } plus the game's clues. fixed[k]
// is a given value (0: none), solution[k] the answer value. The state
// holds a value per cell (0: not set).
//
// cfg for startGame:
//   id, name, rules, controls, size, solvedText   as for PuzzleShell
//   order            click order of the values, starting with 0
//   blank            value an unset cell counts as (0: none)
//   clue(p, k)       true for clue cells (never open)
//   make(n)          a random answer with its clues, or null
//   solve(p, stopAt, maxNodes) -> { solutions, capped }
//   setup(p, s)      for PuzzleShell.unitHint: { cand, units, name, say, maxWays }
//   say              words per value ("black")
//   wrong            hint text for a wrong cell
//   encode(p), parse(d) -> p without its answer (throws on bad data)
//   prefix           CSS class prefix ("kb")
//   cellPx           [smallest, largest] cell size
//   drawClue(g, p, k, x, y, s), drawValue(g, x, y, s, v, cls)
//   decorate(g, p, s, W) optional, with margin: extra px right and below
//   done(p) optional: clean up a made board

const Cells = (() => {
  const NS = 'http://www.w3.org/2000/svg';
  function el(name, attrs, parent) {
    const e = document.createElementNS(NS, name);
    for (const a in attrs) e.setAttribute(a, attrs[a]);
    if (parent) parent.appendChild(e);
    return e;
  }

  const open = (cfg, p, k) => !cfg.clue(p, k) && !p.fixed[k];

  // True if the hint deductions alone settle every cell (in less than ms).
  function logicSolve(cfg, p, ms = 4000) {
    const N = p.n * p.n;
    let found = 0;
    const want = (k, c) => {
      if (k === 0) found = 0;
      if (c.length === 1) found++;
      return k === N - 1 && found === N;
    };
    return Boolean(PuzzleShell.unitHint({ ...cfg.setup(p, new Uint8Array(N)), want, ms }));
  }

  // Gives cells until the hints solve the board: where a second answer
  // differs, else anywhere. False if the search gets too big.
  function giveCells(cfg, p) {
    for (;;) {
      if (logicSolve(cfg, p)) return true;
      const r = cfg.solve(p, 2);
      if (r.capped) return false;
      const alt = r.solutions.find((x) => x.some((v, k) => v !== p.solution[k]));
      const spots = [...p.solution.keys()].filter((k) => open(cfg, p, k) && (!alt || alt[k] !== p.solution[k]));
      if (!spots.length) return false;
      const k = spots[Math.floor(Math.random() * spots.length)];
      p.fixed[k] = p.solution[k];
    }
  }

  // Fewer given cells while the hints still solve the board. A slow check
  // counts as a fail.
  function thin(cfg, p) {
    for (const k of PuzzleShell.shuffle([...p.fixed.keys()])) {
      if (!p.fixed[k]) continue;
      const v = p.fixed[k];
      p.fixed[k] = 0;
      if (!logicSolve(cfg, p, 500)) p.fixed[k] = v;
    }
    PuzzleShell.addClues(p.fixed, Array.from(p.solution, (v, k) => (cfg.clue(p, k) ? p.fixed[k] : v)));
  }

  // Null when it takes too long.
  function generate(cfg, n) {
    let found = null;
    for (const stop = Date.now() + 30000; !found && Date.now() < stop;) {
      const p = cfg.make(n);
      if (p && giveCells(cfg, p)) { thin(cfg, p); found = p; }
    }
    if (found && cfg.done) cfg.done(found);
    return found;
  }

  function hints(cfg, p, s) {
    const sol = p.solution;
    for (let k = 0; k < s.length; k++) if (open(cfg, p, k) && s[k] && s[k] !== sol[k]) return [{ cells: [k], v: 0, reason: cfg.wrong }];
    const step = PuzzleShell.unitHint({ ...cfg.setup(p, s), want: (k, c) => c.length === 1 && open(cfg, p, k) && !s[k] });
    if (step) return [{ cells: [step.k], v: step.v, reason: step.reason, details: step.details }];
    const k = [...sol.keys()].find((x) => open(cfg, p, x) && !s[x]);
    return k === undefined ? [] : [{ cells: [k], v: sol[k], reason: `No simple step is left. This cell is ${cfg.say[sol[k]]}.` }];
  }

  const shown = (cfg, v) => v || cfg.blank || 0;

  // Result mark of an open cell: ok, bad or show.
  const mark = (cfg, p, s, k) => (open(cfg, p, k) ? ' ' + PuzzleShell.resultClass(shown(cfg, s[k]), p.solution[k], Boolean(s[k])) : '');

  // Click cycles the values; right click cycles back.
  function addInput(cfg, g, [x, y, s], state, k, onChange) {
    const hit = el('rect', { x, y, width: s, height: s, fill: 'transparent' }, g);
    hit.style.cursor = 'pointer';
    const { order } = cfg;
    const cycle = (step) => { state[k] = order[(order.indexOf(state[k]) + step) % order.length]; onChange(); };
    hit.addEventListener('click', () => cycle(1));
    hit.addEventListener('contextmenu', (ev) => { ev.preventDefault(); cycle(order.length - 1); });
  }

  function drawCell(cfg, g, p, state, k, s, opts) {
    const x = (k % p.n) * s, y = Math.floor(k / p.n) * s;
    if (cfg.clue(p, k)) { cfg.drawClue(g, p, k, x, y, s); return; }
    if (p.fixed[k]) { cfg.drawValue(g, x, y, s, p.fixed[k], ' given'); return; }
    cfg.drawValue(g, x, y, s, opts.result ? p.solution[k] : state[k], opts.result ? mark(cfg, p, state, k) : '');
    if (!opts.readonly) addInput(cfg, g, [x, y, s], state, k, opts.onChange);
  }

  function render(cfg, p, state, opts = {}) {
    const { n } = p;
    const { readonly, result, hint } = opts;
    const margin = cfg.margin || 0, [lo, hi] = cfg.cellPx;
    const s = Math.max(lo, Math.min(hi, Math.floor((Math.min(window.innerWidth, 900) - 40 - margin) / n)));
    const W = n * s, L = PuzzleShell.SVG_LABEL, X = margin ? s * 0.8 : 0;
    const svg = el('svg', { width: W + 4 + L + X, height: W + 4 + L + X, class: `gx-board pt-board ${cfg.prefix}-board` + (readonly ? ' readonly' : '') });
    PuzzleShell.svgLabels(svg, n, n, s);
    const g = el('g', { transform: `translate(${L + 2} ${L + 2})` }, svg);
    const hintSet = new Set(hint ? hint.cells : []);
    for (let k = 0; k < n * n; k++) {
      const x = (k % n) * s, y = Math.floor(k / n) * s;
      el('rect', { x, y, width: s, height: s, class: `gx-bg ${cfg.prefix}-cell` + (hintSet.has(k) ? ' hint' : '') + (result ? mark(cfg, p, state, k) : '') }, g);
    }
    for (let i = 1; i < n; i++) {
      el('line', { x1: i * s, y1: 0, x2: i * s, y2: W, class: 'gx-grid' }, g);
      el('line', { x1: 0, y1: i * s, x2: W, y2: i * s, class: 'gx-grid' }, g);
    }
    for (let k = 0; k < n * n; k++) drawCell(cfg, g, p, state, k, s, opts);
    el('rect', { x: 0, y: 0, width: W, height: W, class: 'gx-frame', fill: 'none' }, g);
    if (cfg.decorate) cfg.decorate(g, p, s, W);
    return svg;
  }

  function startGame(cfg) {
    const count = Math.max(...cfg.order) + 1;
    PuzzleShell.start({
      id: cfg.id, name: cfg.name, rules: cfg.rules, controls: cfg.controls, size: cfg.size, solvedText: cfg.solvedText,
      generate: (n) => generate(cfg, n),
      encode: cfg.encode,
      decode(d) {
        const p = cfg.parse(d);
        const res = cfg.solve(p, 2, 2000000);
        if (res.solutions.length !== 1) throw new Error('Puzzle has no unique solution');
        p.solution = res.solutions[0];
        return p;
      },
      newState: (p) => new Uint8Array(p.n * p.n),
      saveState: (s) => Array.from(s).join(''),
      loadState(p, v) {
        const s = new Uint8Array(p.n * p.n);
        if (typeof v === 'string' && v.length === s.length) for (let k = 0; k < s.length; k++) s[k] = Number(v[k]) % count;
        return s;
      },
      render: (p, s, opts) => render(cfg, p, s, opts),
      check: (p, s) => s.every((v, k) => !open(cfg, p, k) || shown(cfg, v) === p.solution[k]),
      hints: (p, s) => hints(cfg, p, s),
      applyHint(p, s, h) { for (const k of h.cells) s[k] = h.v; },
    });
  }

  // Checks n, and the strings d[key] for each key: length n × n, only
  // characters that `ok` matches. Returns n.
  function parseGrid(d, keys, ok) {
    const n = d?.n;
    if (!Number.isInteger(n) || n < 2 || n > 12) throw new Error('Invalid size');
    for (const key of keys) {
      const v = String(d[key]);
      if (v.length !== n * n || !ok[key].test(v)) throw new Error('Invalid board');
    }
    return n;
  }

  return { el, startGame, parseGrid, logicSolve };
})();
