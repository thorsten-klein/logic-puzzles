// Terra X. Put a digit 0 to 9 in each region. Regions that share a side
// hold different digits. Where four regions meet (a dot), their digits
// add up to 10.
// Inside the code a digit d is stored as d + 1, so 0 can mean "empty".
// State: one entry per region.

(() => {
  const SUM = 10;

  // --- Board shape ---------------------------------------------------

  // Mostly one-cell regions, some of two cells.
  function randomRegions(n) {
    const N = n * n, region = new Int16Array(N).fill(-1);
    let id = 0;
    for (const k of PuzzleShell.shuffle([...region.keys()])) {
      if (region[k] >= 0) continue;
      region[k] = id;
      if (Math.random() < 0.2) {
        const free = PuzzleShell.sides(n, n, k).filter((j) => region[j] < 0);
        if (free.length) region[free[Math.floor(Math.random() * free.length)]] = id;
      }
      id++;
    }
    return region;
  }

  // Dots: grid points where four different regions meet, as the four
  // regions; and pairs of regions that share a side.
  function shape(p) {
    if (p.dots) return p;
    const { n, region } = p;
    p.count = Math.max(...region) + 1;
    p.dots = [];
    p.dotAt = [];
    for (let r = 0; r < n - 1; r++) for (let c = 0; c < n - 1; c++) {
      const k = r * n + c, rs = [k, k + 1, k + n, k + n + 1].map((j) => region[j]);
      if (new Set(rs).size === 4) { p.dots.push(rs); p.dotAt.push(k); }
    }
    const pairs = new Set();
    for (let k = 0; k < n * n; k++) {
      for (const j of PuzzleShell.sides(n, n, k)) {
        if (region[j] !== region[k]) pairs.add(Math.min(region[j], region[k]) * p.count + Math.max(region[j], region[k]));
      }
    }
    p.pairs = [...pairs].map((x) => [Math.floor(x / p.count), x % p.count]);
    return p;
  }

  // --- Solver --------------------------------------------------------

  // Counts answers (values 1..10 per region) up to stopAt.
  function solve(p, stopAt = 2, maxNodes = 200000, random = false) {
    const { count, dots, pairs, given } = shape(p);
    const val = Int8Array.from(given);
    const dotsOf = Array.from({ length: count }, () => []), nb = Array.from({ length: count }, () => []);
    dots.forEach((d, i) => d.forEach((r) => dotsOf[r].push(i)));
    for (const [a, b] of pairs) { nb[a].push(b); nb[b].push(a); }
    const okAt = (r) => nb[r].every((j) => val[j] !== val[r]) && dotsOf[r].every((i) => {
      let s = 0, open = 0;
      for (const x of dots[i]) { if (val[x]) s += val[x] - 1; else open++; }
      return s <= SUM && s + 9 * open >= SUM && (open || s === SUM);
    });
    const solutions = [];
    if (!val.every((v, r) => !v || okAt(r))) return { solutions, capped: false };
    // Regions in reading order of their first cell: dots fill up early.
    const first = Array.from({ length: count }, (_, r) => p.region.indexOf(r));
    const order = [...val.keys()].filter((r) => !val[r]).sort((a, b) => first[a] - first[b]);
    const digits = Array.from({ length: 10 }, (_, v) => v + 1);
    let nodes = 0;
    const rec = (i) => {
      if (solutions.length >= stopAt || ++nodes > maxNodes) return;
      if (i === order.length) { solutions.push(Int8Array.from(val)); return; }
      const r = order[i];
      for (const v of random ? PuzzleShell.shuffle(digits.slice()) : digits) {
        val[r] = v;
        if (okAt(r)) rec(i + 1);
      }
      val[r] = 0;
    };
    rec(0);
    return { solutions, capped: nodes > maxNodes };
  }

  // --- Making a board ------------------------------------------------

  // The answer by the hint deductions alone (one run of the hint search
  // from an empty board), or null if they do not settle every region.
  // Deductions are sound, so an answer found this way is the only one.
  function logicSolve(p) {
    const seen = new Int8Array(p.count);
    let found = 0;
    const want = (r, c) => {
      if (r === 0) found = 0;
      if (c.length === 1) { found++; seen[r] = c[0]; }
      return r === p.count - 1 && found === p.count;
    };
    return PuzzleShell.unitHint({ ...hintSetup(p, new Int8Array(p.count)), want, ms: 4000 }) ? seen : null;
  }

  const byLogic = (p) => !!logicSolve(p);

  // Givens until the answer is the only one (fast to test) and the
  // hints can solve it, then fewer while they still can.
  function setGivens(p) {
    const sol = p.solution;
    const unique = () => { const r = solve(p, 2, 20000); return !r.capped && r.solutions.length === 1; };
    for (const r of PuzzleShell.shuffle([...sol.keys()])) {
      if (unique() && byLogic(p)) break;
      p.given[r] = sol[r];
    }
    for (const r of PuzzleShell.shuffle([...sol.keys()])) {
      if (!p.given[r]) continue;
      p.given[r] = 0;
      if (!byLogic(p)) p.given[r] = sol[r];
    }
    PuzzleShell.addClues(p.given, sol);
  }

  function generate(n) {
    for (;;) {
      const p = shape({ n, region: randomRegions(n) });
      p.given = new Int8Array(p.count);
      const res = solve(p, 1, 50000, true);
      if (!res.solutions.length) continue;
      p.solution = res.solutions[0];
      setGivens(p);
      return p;
    }
  }

  // --- Hints ---------------------------------------------------------

  const say = (v) => String(v - 1);

  function hintSetup(p, s) {
    const { n, region, count, dots, dotAt, pairs, given } = shape(p);
    const first = Array.from({ length: count }, (_, r) => region.indexOf(r));
    const cellName = (k) => PuzzleShell.cellName(k, n);
    const name = (r) => (region.filter((x) => x === r).length > 1 ? `the region at ${cellName(first[r])}` : cellName(first[r]));
    const all = Array.from({ length: 10 }, (_, v) => v + 1);
    const cand = Array.from({ length: count }, (_, r) => {
      if (given[r]) return [given[r]];
      return s[r] ? [s[r]] : all.slice();
    });
    const units = dots.map((d, i) => ({
      name: `the dot at the bottom right of ${cellName(dotAt[i])}`,
      cells: d,
      ok(get, full) {
        const vs = d.map(get), known = vs.filter(Boolean);
        const total = known.reduce((x, v) => x + v - 1, 0);
        if (full) return total === SUM;
        return total <= SUM && total + 9 * (vs.length - known.length) >= SUM;
      },
    }));
    for (const [a, b] of pairs) {
      units.push({ name: `${name(a)} and ${name(b)} (side by side)`, cells: [a, b], ok: (get) => !get(a) || get(a) !== get(b) });
    }
    return { cand, units, name, say, maxWays: 20000 };
  }

  function hints(p, s) {
    const { count, solution: sol, given } = shape(p);
    for (let r = 0; r < count; r++) if (s[r] && s[r] !== sol[r]) return [{ region: r, v: 0, reason: 'This digit is wrong.' }];
    const o = hintSetup(p, s);
    const step = PuzzleShell.unitHint({ ...o, want: (r, c) => c.length === 1 && !given[r] && !s[r] });
    if (step) return [{ region: step.k, v: step.v, reason: step.reason, details: step.details }];
    const r = [...sol.keys()].find((x) => !given[x] && !s[x]);
    return r === undefined ? [] : [{ region: r, v: sol[r], reason: `No simple step is left. ${o.name(r)} is ${sol[r] - 1}.` }];
  }

  // --- Page ----------------------------------------------------------

  const check = (p, s) => s.every((v, r) => p.given[r] || v === p.solution[r]);

  // Typing a digit into region r (keys 0-9; Backspace clears).
  function addKeys(el, s, r, onChange) {
    el.tabIndex = 0;
    el.addEventListener('keydown', (ev) => {
      if (/^\d$/.test(ev.key)) s[r] = Number(ev.key) + 1;
      else if (ev.key === 'Backspace' || ev.key === 'Delete' || ev.key === ' ') s[r] = 0;
      else return;
      ev.preventDefault();
      onChange();
    });
  }

  function render(p, s, opts = {}) {
    const { n, region, given, solution, dotAt } = shape(p);
    const { readonly, result, hint, onChange } = opts;
    const dotCells = new Set(dotAt);
    return PuzzleShell.gridBoard({
      rows: n, cols: n, cellPx: PuzzleShell.fitCell(n, 46), className: 'pz-board pz-regions tx-board', readonly,
      renderCell(k, el) {
        const r = region[k];
        PuzzleShell.regionBorders(el, k, region, n, n);
        if (dotCells.has(k)) { const d = document.createElement('span'); d.className = 'tx-dot'; el.append(d); }
        if (hint && hint.region === r) el.classList.add('hint');
        // The digit shows in the region's first cell.
        if (region.indexOf(r) !== k) return;
        const v = given[r] || (result ? solution[r] : s[r]);
        const t = document.createElement('span');
        t.textContent = v ? String(v - 1) : '';
        el.append(t);
        if (given[r]) el.classList.add('given');
        else if (result) el.classList.add(PuzzleShell.resultClass(s[r], solution[r]));
        if (!readonly && !given[r]) addKeys(el, s, r, onChange);
      },
      // Click order: empty, 0, 1, ... 9; right click goes back.
      onCell(k, ev) {
        const r = region[k];
        if (given[r]) return;
        s[r] = (s[r] + (ev.button === 2 ? 10 : 1)) % 11;
        onChange();
      },
    });
  }

  PuzzleShell.start({
    id: 'terra-x',
    name: 'Terra X',
    rules: 'Put a digit from 0 to 9 in each region. Regions that share a side hold different digits. ' +
      'At each dot four regions meet: their digits add up to 10.',
    controls: 'Click a region to cycle its digit (0 to 9, then blank). Right click cycles back. Or select it and type a digit.',
    size: { min: 4, max: 7, def: 5 },
    solvedText: 'Every dot adds up to 10 — nicely done.',
    generate,
    // r: the regions (two characters per cell); g: a given digit per
    // region, or '.'.
    encode: (p) => ({ n: p.n, r: PuzzleShell.encodeRegions({ R: p.n, region: p.region }).g, g: Array.from(p.given, (v) => (v ? String(v - 1) : '.')).join('') }),
    decode(d) {
      const n = d?.n;
      if (!Number.isInteger(n) || n < 2 || n > 12) throw new Error('Invalid size');
      const { region } = PuzzleShell.decodeRegions({ n, g: d.r });
      if (!region.every((x, k) => x >= 0 && region.indexOf(x) <= k && (x === 0 || region.includes(x - 1)))) throw new Error('Invalid regions');
      const p = shape({ n, region });
      const g = String(d.g);
      if (g.length !== p.count || !/^[.0-9]*$/.test(g)) throw new Error('Invalid digits');
      p.given = Int8Array.from(g, (x) => (x === '.' ? 0 : Number(x) + 1));
      p.solution = logicSolve(p);
      if (!p.solution) {
        const res = solve(p, 2, 1000000);
        if (res.solutions.length !== 1) throw new Error('Puzzle has no unique solution');
        p.solution = res.solutions[0];
      }
      return p;
    },
    newState: (p) => new Int8Array(shape(p).count),
    saveState: (s) => Array.from(s).join(','),
    loadState(p, v) {
      const s = new Int8Array(shape(p).count);
      const parts = String(v).split(',');
      if (parts.length === s.length) parts.forEach((x, r) => { const y = Number(x); if (y >= 0 && y <= 10 && !p.given[r]) s[r] = y; });
      return s;
    },
    render,
    check,
    hints,
    applyHint(p, s, h) { s[h.region] = h.v; },
  });
})();
