// Hukuwall. Draw a line across or down through every cell without a
// letter. Cells next to each other with the same direction make one
// line. Each letter stands for a number: the total length of the lines
// that end at it. Same letters have the same number, different letters
// different numbers. The lines at one letter all have different
// lengths, and every letter has at least one line. Some cells are given.
// Cell values: 1 across, 2 down (0 in the state: not set yet).

(() => {
  const ACROSS = 1, DOWN = 2;
  const SAY = { [ACROSS]: 'a line across', [DOWN]: 'a line down' };
  const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

  // --- Lines and letters ---------------------------------------------

  // The line that ends next to letter cell k, coming from side (dr, dc):
  // { len, closed } or null if there is none. closed: its far end is
  // known. Unknown cells (0) next to the letter: { open: true }.
  function lineAt(p, val, k, dr, dc) {
    const { n, letter } = p;
    const dir = dr ? DOWN : ACROSS;
    let r = Math.floor(k / n) + dr, c = (k % n) + dc, len = 0;
    for (;;) {
      if (r < 0 || c < 0 || r >= n || c >= n) return { len, closed: true };
      const j = r * n + c;
      if (letter[j] || (val[j] && val[j] !== dir)) return len ? { len, closed: true } : null;
      if (!val[j]) return len ? { len, closed: false } : { open: true };
      len++;
      r += dr; c += dc;
    }
  }

  // What is known about letter cell k: lengths of its known lines, the
  // smallest total, and whether all is known.
  function letterInfo(p, val, k) {
    const lens = [];
    let done = true, low = 0;
    for (const [dr, dc] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
      const line = lineAt(p, val, k, dr, dc);
      if (!line) continue;
      if (line.open) { done = false; continue; }
      low += line.len;
      if (line.closed) lens.push(line.len);
      else done = false;
    }
    return { lens, low, done };
  }

  // Numbers of the letters with all lines known, and the smallest totals
  // of the others. A string if a letter breaks a rule on its own.
  function letterValues(p, val) {
    const { letter } = p, value = new Map(), lows = [];
    for (let k = 0; k < letter.length; k++) {
      if (!letter[k]) continue;
      const { lens, low, done } = letterInfo(p, val, k);
      if (new Set(lens).size !== lens.length) return 'same length';
      if (!done) lows.push([letter[k], low]);
      else if (!low) return 'no line';
      else if (value.has(letter[k]) && value.get(letter[k]) !== low) return 'two numbers';
      else value.set(letter[k], low);
    }
    return { value, lows };
  }

  // Problems with the known cells, or null if none.
  function broken(p, val) {
    const r = letterValues(p, val);
    if (typeof r === 'string') return r;
    const vs = [...r.value.values()];
    if (new Set(vs).size !== vs.length) return 'same number';
    for (const [l, low] of r.lows) if (r.value.has(l) && low > r.value.get(l)) return 'too long';
    return null;
  }

  // --- Solver --------------------------------------------------------

  function solve(p, stopAt = 2, maxNodes = 400000) {
    const { n, letter, fixed } = p, val = new Uint8Array(n * n), solutions = [];
    let nodes = 0;
    const rec = (k) => {
      if (solutions.length >= stopAt || ++nodes > maxNodes) return;
      if (k === n * n) { solutions.push(Uint8Array.from(val)); return; }
      if (letter[k]) { rec(k + 1); return; }
      for (const v of fixed[k] ? [fixed[k]] : [ACROSS, DOWN]) {
        val[k] = v;
        if (!broken(p, val)) rec(k + 1);
      }
      val[k] = 0;
    };
    rec(0);
    return { solutions, capped: nodes > maxNodes };
  }

  // --- Making a board ------------------------------------------------

  // Letters on about a third of the cells, random lines, letters named by
  // their numbers. Null if the lines break a rule.
  function randomBoard(n) {
    const N = n * n, at = new Uint8Array(N), val = new Uint8Array(N);
    for (const k of PuzzleShell.shuffle([...at.keys()]).slice(0, Math.round(N * 0.35))) at[k] = 1;
    for (let k = 0; k < N; k++) if (!at[k]) val[k] = Math.random() < 0.5 ? ACROSS : DOWN;
    const p = { n, letter: at, fixed: new Uint8Array(N) }, names = new Map(), letter = new Uint8Array(N);
    for (let k = 0; k < N; k++) {
      if (!at[k]) continue;
      const { lens, low } = letterInfo(p, val, k);
      if (!low || new Set(lens).size !== lens.length) return null;
      if (!names.has(low)) names.set(low, names.size + 1);
      letter[k] = names.get(low);
    }
    return { n, letter, fixed: new Uint8Array(N), solution: val };
  }

  // Null when it takes too long.
  function generate(n) {
    let found = null;
    for (const stop = Date.now() + 30000; !found && Date.now() < stop;) {
      const p = randomBoard(n);
      if (p && makeUnique(p)) { thin(p); found = p; }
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
      const spots = [...p.solution.keys()].filter((k) => !p.letter[k] && !p.fixed[k] && (!alt || alt[k] !== p.solution[k]));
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

  const open = (p, k) => !p.letter[k] && !p.fixed[k];

  function hintSetup(p, s) {
    const { n, letter, fixed } = p, N = n * n;
    const name = (k) => PuzzleShell.cellName(k, n);
    // Letter cells get a stand-in value so every cell is settled.
    const cand = Array.from({ length: N }, (_, k) => {
      if (letter[k]) return [3];
      if (fixed[k]) return [fixed[k]];
      return s[k] ? [s[k]] : [ACROSS, DOWN];
    });
    const units = [];
    for (let k = 0; k < N; k++) if (cand[k].length > 1) units.push(cellUnit(p, k, name));
    return { cand, units, name, say: (v) => SAY[v], maxWays: 20000 };
  }

  // Cell k by the letters: with the cells known so far, a direction must
  // not break a letter's rules.
  function cellUnit(p, k, name) {
    return {
      name: `the letters near ${name(k)}`,
      cells: [k],
      ways(cand) {
        const val = cand.map((c) => (c.length === 1 && c[0] !== 3 ? c[0] : 0));
        const ok = cand[k].filter((v) => { val[k] = v; return !broken(p, val); });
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
    for (let k = 0; k < s.length; k++) if (open(p, k) && s[k] && s[k] !== sol[k]) return [{ cells: [k], v: 0, reason: 'This line is wrong.' }];
    const step = PuzzleShell.unitHint({ ...hintSetup(p, s), want: (k, c) => c.length === 1 && open(p, k) && !s[k] });
    if (step) return [{ cells: [step.k], v: step.v, reason: step.reason }];
    const k = [...sol.keys()].find((x) => open(p, x) && !s[x]);
    return k === undefined ? [] : [{ cells: [k], v: sol[k], reason: `No simple step is left. This cell has ${SAY[sol[k]]}.` }];
  }

  // --- Page ----------------------------------------------------------

  const check = (p, s) => s.every((v, k) => !open(p, k) || v === p.solution[k]);

  const NS = 'http://www.w3.org/2000/svg';
  function el(name, attrs, parent) {
    const e = document.createElementNS(NS, name);
    for (const a in attrs) e.setAttribute(a, attrs[a]);
    if (parent) parent.appendChild(e);
    return e;
  }

  // The line of value v in the cell at (x, y): from edge to edge, so
  // lines of cells next to each other join.
  function drawLine(g, x, y, s, v, cls) {
    if (v === ACROSS) el('line', { x1: x, y1: y + s / 2, x2: x + s, y2: y + s / 2, class: 'hw-line' + cls }, g);
    if (v === DOWN) el('line', { x1: x + s / 2, y1: y, x2: x + s / 2, y2: y + s, class: 'hw-line' + cls }, g);
  }

  const mark = (p, s, k) => (open(p, k) ? ' ' + PuzzleShell.resultClass(s[k], p.solution[k]) : '');

  function addInput(g, x, y, s, state, k, onChange) {
    const hit = el('rect', { x, y, width: s, height: s, fill: 'transparent' }, g);
    hit.style.cursor = 'pointer';
    const cycle = (step) => { state[k] = (state[k] + step) % 3; onChange(); };
    hit.addEventListener('click', () => cycle(1));
    hit.addEventListener('contextmenu', (ev) => { ev.preventDefault(); cycle(2); });
  }

  function drawCell(g, p, state, k, s, opts) {
    const x = (k % p.n) * s, y = Math.floor(k / p.n) * s;
    if (p.letter[k]) {
      el('rect', { x: x + 3, y: y + 3, width: s - 6, height: s - 6, rx: 4, class: 'hw-box' }, g);
      el('text', { x: x + s / 2, y: y + s / 2, 'font-size': s * 0.45, class: 'pt-clue hw-letter' }, g).textContent = LETTERS[p.letter[k] - 1];
      return;
    }
    if (p.fixed[k]) { drawLine(g, x, y, s, p.fixed[k], ' given'); return; }
    drawLine(g, x, y, s, opts.result ? p.solution[k] : state[k], opts.result ? mark(p, state, k) : '');
    if (!opts.readonly) addInput(g, x, y, s, state, k, opts.onChange);
  }

  function render(p, state, opts = {}) {
    const { n } = p;
    const { readonly, result, hint } = opts;
    const s = Math.max(30, Math.min(52, Math.floor((Math.min(window.innerWidth, 900) - 40) / n)));
    const W = n * s, L = PuzzleShell.SVG_LABEL;
    const svg = el('svg', { width: W + 4 + L, height: W + 4 + L, class: 'gx-board pt-board hw-board' + (readonly ? ' readonly' : '') });
    PuzzleShell.svgLabels(svg, n, n, s);
    const g = el('g', { transform: `translate(${L + 2} ${L + 2})` }, svg);
    const hintSet = new Set(hint ? hint.cells : []);
    for (let k = 0; k < n * n; k++) {
      const x = (k % n) * s, y = Math.floor(k / n) * s;
      el('rect', { x, y, width: s, height: s, class: 'gx-bg hw-cell' + (hintSet.has(k) ? ' hint' : '') + (result ? mark(p, state, k) : '') }, g);
    }
    for (let i = 1; i < n; i++) {
      el('line', { x1: i * s, y1: 0, x2: i * s, y2: W, class: 'gx-grid' }, g);
      el('line', { x1: 0, y1: i * s, x2: W, y2: i * s, class: 'gx-grid' }, g);
    }
    for (let k = 0; k < n * n; k++) drawCell(g, p, state, k, s, opts);
    el('rect', { x: 0, y: 0, width: W, height: W, class: 'gx-frame', fill: 'none' }, g);
    return svg;
  }

  // g: per cell '.', or its letter. f: per cell 0, or its given value.
  PuzzleShell.start({
    id: 'hukuwall',
    name: 'Hukuwall',
    rules: 'Draw a line across or down through every cell without a letter. Cells next to each other with the same direction ' +
      'make one line. Each letter stands for a number: the total length of the lines that end next to it. ' +
      'Same letters have the same number, different letters different numbers. The lines at one letter all have different ' +
      'lengths, and every letter has at least one line. Grey lines are given.',
    controls: 'Click a cell for a line across, again for a line down, again to clear. Right click cycles the other way.',
    size: { min: 4, max: 7, def: 5 },
    solvedText: 'Every letter adds up — nicely done.',
    generate,
    encode: (p) => ({ n: p.n, g: Array.from(p.letter, (v) => (v ? LETTERS[v - 1] : '.')).join(''), f: p.fixed.join('') }),
    decode(d) {
      const n = d?.n;
      if (!Number.isInteger(n) || n < 2 || n > 12) throw new Error('Invalid size');
      const g = String(d.g), f = String(d.f);
      if (g.length !== n * n || f.length !== n * n || !/^[.A-Z]*$/.test(g) || !/^[0-2]*$/.test(f)) throw new Error('Invalid board');
      const p = { n, letter: Uint8Array.from(g, (x) => (x === '.' ? 0 : LETTERS.indexOf(x) + 1)), fixed: Uint8Array.from(f, Number) };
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
