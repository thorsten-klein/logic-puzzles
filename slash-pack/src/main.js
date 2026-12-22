// Slash Pack. Draw diagonal lines in some cells to cut the grid into
// regions. Each region holds the numbers 1 to N once. A line never ends
// inside the grid. Cells with numbers have no line. Some cells are given.
// Cell values: 1 "/", 2 "\", 3 no line (0 in the state: not set yet).

(() => {
  const SLASH = 1, BACK = 2, NONE = 3;
  const SAY = { [SLASH]: 'a "/" line', [BACK]: String.raw`a "\" line`, [NONE]: 'empty' };

  // --- Regions as groups of cell quarters ----------------------------
  // Quarter q of cell k is 4k+q: 0 top, 1 right, 2 bottom, 3 left.

  // Groups of quarters for cells with known values (val[k] > 0). Quarters
  // of unknown cells stay alone. find(x) gives the group.
  function quarterGroups(n, val) {
    const par = Int32Array.from({ length: 4 * n * n }, (_, i) => i);
    const find = (x) => { while (par[x] !== x) x = par[x] = par[par[x]]; return x; };
    const join = (a, b) => { par[find(a)] = find(b); };
    for (let k = 0; k < n * n; k++) {
      const q = 4 * k, v = val[k];
      if (v === NONE) { join(q, q + 1); join(q, q + 2); join(q, q + 3); }
      if (v === SLASH) { join(q, q + 3); join(q + 1, q + 2); }
      if (v === BACK) { join(q, q + 1); join(q + 2, q + 3); }
      if (!v) continue;
      if (k % n < n - 1 && val[k + 1]) join(q + 1, 4 * (k + 1) + 3);
      if (k >= n * (n - 1) || !val[k + n]) continue;
      join(q + 2, 4 * (k + n));
    }
    return find;
  }

  // Lines at the inner corner (r, c) between four cells.
  function cornerLines(n, val, r, c) {
    let g = 0;
    if (val[(r - 1) * n + c - 1] === BACK) g++;
    if (val[(r - 1) * n + c] === SLASH) g++;
    if (val[r * n + c - 1] === SLASH) g++;
    if (val[r * n + c] === BACK) g++;
    return g;
  }

  // True if a line ends at an inner corner with all four cells known.
  function lineEnds(n, val) {
    for (let r = 1; r < n; r++) for (let c = 1; c < n; c++) {
      const cells = [(r - 1) * n + c - 1, (r - 1) * n + c, r * n + c - 1, r * n + c];
      if (cells.every((k) => val[k]) && cornerLines(n, val, r, c) === 1) return true;
    }
    return false;
  }

  // Quarters of known cell k that touch an unknown cell.
  function openSides(n, val, k) {
    const c = k % n, out = [];
    if (k >= n && !val[k - n]) out.push(4 * k);
    if (c < n - 1 && !val[k + 1]) out.push(4 * k + 1);
    if (k < n * (n - 1) && !val[k + n]) out.push(4 * k + 2);
    if (c > 0 && !val[k - 1]) out.push(4 * k + 3);
    return out;
  }

  // Regions of the known cells: their numbers and whether they touch an
  // unknown cell. Null if a region has a number twice.
  function knownRegions(p, val) {
    const { n, num } = p;
    const find = quarterGroups(n, val), groups = new Map();
    const group = (x) => {
      const id = find(x);
      if (!groups.has(id)) groups.set(id, { nums: new Set(), open: false });
      return groups.get(id);
    };
    for (let k = 0; k < n * n; k++) {
      if (!val[k]) continue;
      for (let q = 0; q < 4; q++) group(4 * k + q);
      for (const x of openSides(n, val, k)) group(x).open = true;
      const nums = group(4 * k).nums;
      if (nums.has(num[k])) return null;
      if (num[k]) nums.add(num[k]);
    }
    return groups;
  }

  // Problems with the known cells: a line that ends, a region with a
  // number twice, a closed region without each number once. Null if
  // none.
  function broken(p, val) {
    if (lineEnds(p.n, val)) return 'end';
    const groups = knownRegions(p, val);
    if (!groups) return 'twice';
    for (const g of groups.values()) if (!g.open && g.nums.size !== p.N) return 'size';
    return null;
  }

  // --- Solver --------------------------------------------------------

  // All answers (up to stopAt) in reading order, checking each corner and
  // the regions as soon as the cells are known.
  function solve(p, stopAt = 2, maxNodes = 400000) {
    const { n, num, fixed } = p, val = new Uint8Array(n * n), solutions = [];
    let nodes = 0;
    const rec = (k) => {
      if (solutions.length >= stopAt || ++nodes > maxNodes) return;
      if (k === n * n) { solutions.push(Uint8Array.from(val)); return; }
      let opts = [SLASH, BACK, NONE];
      if (num[k]) opts = [NONE];
      else if (fixed[k]) opts = [fixed[k]];
      for (const v of opts) {
        val[k] = v;
        if (!broken(p, val)) rec(k + 1);
      }
      val[k] = 0;
    };
    rec(0);
    return { solutions, capped: nodes > maxNodes };
  }

  // --- Making a board ------------------------------------------------

  // A random walk of lines from the edge until it meets the edge or
  // another line. Null if it gets stuck.
  function walk(n, val) {
    const side = Math.floor(Math.random() * 4), i = 1 + Math.floor(Math.random() * (n - 1));
    let [r, c] = [[0, i], [n, i], [i, 0], [i, n]][side];
    const t = Uint8Array.from(val), seen = new Set([r * (n + 1) + c]);
    const cellOf = (r1, c1) => Math.min(r, r1) * n + Math.min(c, c1);
    for (let step = 0; step < 4 * n; step++) {
      const moves = [[1, 1], [1, -1], [-1, 1], [-1, -1]].filter(([dr, dc]) => {
        const r1 = r + dr, c1 = c + dc;
        return r1 >= 0 && c1 >= 0 && r1 <= n && c1 <= n && !t[cellOf(r1, c1)];
      });
      if (!moves.length) return null;
      const [dr, dc] = moves[Math.floor(Math.random() * moves.length)];
      t[cellOf(r + dr, c + dc)] = dr === dc ? BACK : SLASH;
      r += dr; c += dc;
      const edge = r === 0 || c === 0 || r === n || c === n;
      if (edge || seen.has(r * (n + 1) + c) || cornerLines(n, t, r, c) > 1) return t;
      seen.add(r * (n + 1) + c);
    }
    return null;
  }

  // Regions of a full board: lists of cells without a line.
  function regionsOf(n, val) {
    const find = quarterGroups(n, val), regs = new Map();
    for (let k = 0; k < n * n; k++) {
      for (let q = 0; q < 4; q++) if (!regs.has(find(4 * k + q))) regs.set(find(4 * k + q), []);
      if (val[k] === NONE) regs.get(find(4 * k)).push(k);
    }
    return [...regs.values()];
  }

  // Lines with `want` regions, each with room for N numbers.
  function randomLines(n, N, want) {
    for (;;) {
      let val = new Uint8Array(n * n).fill(NONE);
      for (let t = 0; t < 60; t++) {
        const next = walk(n, val.map((v) => (v === NONE ? 0 : v)));
        const full = next?.map((v) => v || NONE);
        if (full && noEnds(n, full) && regionsOf(n, full).every((r) => r.length >= N)) val = full;
        if (regionsOf(n, val).length >= want) return val;
      }
    }
  }

  function noEnds(n, val) {
    for (let r = 1; r < n; r++) for (let c = 1; c < n; c++) if (cornerLines(n, val, r, c) === 1) return false;
    return true;
  }

  const SIZES = { 5: [4, 3], 6: [4, 4], 7: [5, 4] };

  // Null when it takes too long.
  function generate(n) {
    const [N, want] = SIZES[n];
    let found = null;
    for (const stop = Date.now() + 30000; !found && Date.now() < stop;) {
      const answer = randomLines(n, N, want);
      const num = new Uint8Array(n * n);
      for (const cells of regionsOf(n, answer)) PuzzleShell.shuffle(cells).slice(0, N).forEach((k, i) => { num[k] = i + 1; });
      const p = { n, N, num, fixed: new Uint8Array(n * n), solution: answer };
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
      const spots = [...p.solution.keys()].filter((k) => !p.num[k] && !p.fixed[k] && (!alt || alt[k] !== p.solution[k]));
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
      if (!logicSolve(p)) p.fixed[k] = v;
    }
  }

  // --- Hints ---------------------------------------------------------

  function hintSetup(p, s) {
    const { n, num, fixed } = p, N2 = n * n;
    const name = (k) => PuzzleShell.cellName(k, n);
    const cand = Array.from({ length: N2 }, (_, k) => {
      if (num[k]) return [NONE];
      if (fixed[k]) return [fixed[k]];
      return s[k] ? [s[k]] : [SLASH, BACK, NONE];
    });
    const units = [];
    for (let r = 1; r < n; r++) for (let c = 1; c < n; c++) {
      const cells = [(r - 1) * n + c - 1, (r - 1) * n + c, r * n + c - 1, r * n + c];
      units.push({
        name: `the corner at the bottom right of ${name(cells[0])}`,
        cells,
        ok: (get, full) => !full || cornerLines(n, Array.from({ length: N2 }, (_, k) => get(k)), r, c) !== 1,
      });
    }
    for (let k = 0; k < N2; k++) if (cand[k].length > 1) units.push(regionUnit(p, k, name));
    return { cand, units, name, say: (v) => SAY[v], maxWays: 20000 };
  }

  // Cell k by the regions: with the cells known so far, a value must not
  // put a number twice in a region or close a region without 1 to N.
  function regionUnit(p, k, name) {
    return {
      name: `the regions around ${name(k)}`,
      cells: [k],
      ways(cand) {
        const val = cand.map((c) => (c.length === 1 ? c[0] : 0));
        const ok = cand[k].filter((v) => { val[k] = v; return !broken(p, val); });
        return { any: ok.length > 0, seen: [new Set(ok)] };
      },
    };
  }

  // True if the hint deductions alone settle every cell.
  function logicSolve(p) {
    const N2 = p.n * p.n;
    let found = 0;
    const want = (k, c) => {
      if (k === 0) found = 0;
      if (c.length === 1) found++;
      return k === N2 - 1 && found === N2;
    };
    return Boolean(PuzzleShell.unitHint({ ...hintSetup(p, new Uint8Array(N2)), want, ms: 4000 }));
  }

  const open = (p, k) => !p.num[k] && !p.fixed[k];

  function hints(p, s) {
    const sol = p.solution;
    for (let k = 0; k < s.length; k++) if (open(p, k) && s[k] && s[k] !== sol[k]) return [{ cells: [k], v: 0, reason: 'This cell is wrong.' }];
    const step = PuzzleShell.unitHint({ ...hintSetup(p, s), want: (k, c) => c.length === 1 && open(p, k) && !s[k] });
    if (step) return [{ cells: [step.k], v: step.v, reason: step.reason }];
    const k = [...sol.keys()].find((x) => open(p, x) && !s[x]);
    return k === undefined ? [] : [{ cells: [k], v: sol[k], reason: `No simple step is left. This cell is ${SAY[sol[k]]}.` }];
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

  // The line or dot of value v in the cell at (x, y).
  function drawValue(g, x, y, s, v, cls) {
    if (v === SLASH) el('line', { x1: x + s, y1: y, x2: x, y2: y + s, class: 'sp-line' + cls }, g);
    if (v === BACK) el('line', { x1: x, y1: y, x2: x + s, y2: y + s, class: 'sp-line' + cls }, g);
    if (v === NONE) el('circle', { cx: x + s / 2, cy: y + s / 2, r: s * 0.07, class: 'sp-dot' + cls }, g);
  }

  // The result mark of an open cell.
  function mark(p, s, k) {
    if (!open(p, k)) return '';
    return ' ' + PuzzleShell.resultClass(s[k], p.solution[k]);
  }

  function addInput(g, x, y, s, state, k, onChange) {
    const hit = el('rect', { x, y, width: s, height: s, fill: 'transparent' }, g);
    hit.style.cursor = 'pointer';
    const cycle = (step) => { state[k] = (state[k] + step) % 4; onChange(); };
    hit.addEventListener('click', () => cycle(1));
    hit.addEventListener('contextmenu', (ev) => { ev.preventDefault(); cycle(3); });
  }

  // Number, given value, or the player's value (with input) of cell k.
  function drawCell(g, p, state, k, s, opts) {
    const x = (k % p.n) * s, y = Math.floor(k / p.n) * s;
    if (p.num[k]) {
      el('text', { x: x + s / 2, y: y + s / 2, 'font-size': s * 0.5, class: 'pt-clue sp-num' }, g).textContent = p.num[k];
      return;
    }
    if (p.fixed[k]) { drawValue(g, x, y, s, p.fixed[k], ' given'); return; }
    drawValue(g, x, y, s, opts.result ? p.solution[k] : state[k], opts.result ? mark(p, state, k) : '');
    if (!opts.readonly) addInput(g, x, y, s, state, k, opts.onChange);
  }

  function render(p, state, opts = {}) {
    const { n } = p;
    const { readonly, result, hint } = opts;
    const s = Math.max(30, Math.min(52, Math.floor((Math.min(window.innerWidth, 900) - 40) / n)));
    const W = n * s, L = PuzzleShell.SVG_LABEL;
    const svg = el('svg', { width: W + 4 + L, height: W + 4 + L, class: 'gx-board pt-board sp-board' + (readonly ? ' readonly' : '') });
    PuzzleShell.svgLabels(svg, n, n, s);
    const g = el('g', { transform: `translate(${L + 2} ${L + 2})` }, svg);
    const hintSet = new Set(hint ? hint.cells : []);
    for (let k = 0; k < n * n; k++) {
      const x = (k % n) * s, y = Math.floor(k / n) * s;
      el('rect', { x, y, width: s, height: s, class: 'gx-bg sp-cell' + (hintSet.has(k) ? ' hint' : '') + (result ? mark(p, state, k) : '') }, g);
    }
    for (let i = 1; i < n; i++) {
      el('line', { x1: i * s, y1: 0, x2: i * s, y2: W, class: 'gx-grid' }, g);
      el('line', { x1: 0, y1: i * s, x2: W, y2: i * s, class: 'gx-grid' }, g);
    }
    for (let k = 0; k < n * n; k++) drawCell(g, p, state, k, s, opts);
    el('rect', { x: 0, y: 0, width: W, height: W, class: 'gx-frame', fill: 'none' }, g);
    return svg;
  }

  // g: per cell '.', or its number. f: per cell 0, or its given value.
  PuzzleShell.start({
    id: 'slash-pack',
    name: 'Slash Pack',
    rules: 'Draw diagonal lines in some cells to cut the grid into regions. Each region holds the numbers 1 to N exactly once ' +
      '(N is the largest number). Lines never end inside the grid. Cells with a number have no line. ' +
      'Grey lines and dots are given.',
    controls: String.raw`Click a cell for "/", again for "\", again for a dot (no line), again to clear. Right click cycles the other way.`,
    size: { min: 5, max: 7, def: 6 },
    solvedText: 'Every region is packed — nicely done.',
    generate,
    encode: (p) => ({ n: p.n, N: p.N, g: Array.from(p.num, (v) => v || '.').join(''), f: p.fixed.join('') }),
    decode(d) {
      const n = d?.n, N = d?.N;
      if (!Number.isInteger(n) || n < 2 || n > 12 || !Number.isInteger(N) || N < 1 || N > 9) throw new Error('Invalid size');
      const g = String(d.g), f = String(d.f);
      if (g.length !== n * n || f.length !== n * n || !/^[.1-9]*$/.test(g) || !/^[0-3]*$/.test(f)) throw new Error('Invalid board');
      const p = { n, N, num: Uint8Array.from(g, (x) => (x === '.' ? 0 : Number(x))), fixed: Uint8Array.from(f, Number) };
      const res = solve(p, 2, 2000000);
      if (res.solutions.length !== 1) throw new Error('Puzzle has no unique solution');
      p.solution = res.solutions[0];
      return p;
    },
    newState: (p) => new Uint8Array(p.n * p.n),
    saveState: (s) => Array.from(s).join(''),
    loadState(p, v) {
      const s = new Uint8Array(p.n * p.n);
      if (typeof v === 'string' && v.length === s.length) for (let k = 0; k < s.length; k++) s[k] = Number(v[k]) % 4;
      return s;
    },
    render,
    check,
    hints,
    applyHint(p, s, h) { for (const k of h.cells) s[k] = h.v; },
  });
})();
