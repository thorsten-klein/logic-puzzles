// Shared engine for Fillomino-like puzzles: every cell gets the size of
// its region; regions of the same size never touch by a side. Some
// numbers are given. Exposes the global `Fillo`.
//
// cfg: id, name, rules, size, solvedText, maxSize (largest region built),
//      solveMax (largest region the rules allow; default maxSize),
//      sizes (optional list of allowed sizes),
//      parity (offer the special rules "only odd sizes" / "only even
//      sizes": p.odd, p.even).

const Fillo = (() => {
  function nbs(R, C, k) {
    const r = Math.floor(k / C), c = k % C, out = [];
    if (r > 0) out.push(k - C);
    if (r < R - 1) out.push(k + C);
    if (c > 0) out.push(k - 1);
    if (c < C - 1) out.push(k + 1);
    return out;
  }

  // Connected sets of `size` cells containing k, made of open cells
  // with index >= k (so k is the smallest cell; no repeats).
  function shapes(R, C, k, size, open) {
    const out = [];
    const seen = new Set();
    const rec = (set) => {
      const key = set.slice().sort((a, b) => a - b).join(',');
      if (seen.has(key)) return;
      seen.add(key);
      if (set.length === size) { out.push(set.slice()); return; }
      const front = new Set();
      for (const x of set) for (const j of nbs(R, C, x)) if (j > k && open(j) && !set.includes(j)) front.add(j);
      for (const j of front) { set.push(j); rec(set); set.pop(); }
    };
    rec([k]);
    return out;
  }

  // Counts solutions (value per cell). `given` holds sizes (0 = none).
  function solve(p, stopAt = 2, maxNodes = 20000, random = false) {
    const { R, C, given } = p;
    const N = R * C;
    const val = new Int8Array(N);
    const solutions = [];
    let nodes = 0;
    const sizes = p.sizes;
    // Regions of size s through cell k over free cells (shuffled if random).
    const shapesFor = (k, s) => {
      const list = shapes(R, C, k, s, (j) => !val[j] && (!given[j] || given[j] === s));
      return random ? PuzzleShell.shuffle(list) : list;
    };
    // No same-size neighbour region, and no same-size given touching
    // from outside (it would form a second touching region).
    const clear = (cells, s) => {
      const inside = new Set(cells);
      return cells.every((x) => nbs(R, C, x).every((j) => inside.has(j) || (val[j] !== s && given[j] !== s)));
    };
    // Region sizes to try at cell k.
    const sizesAt = (k) => {
      const options = given[k] ? [given[k]] : sizes;
      return random ? PuzzleShell.shuffle(options.slice()) : options;
    };
    const rec = () => {
      if (solutions.length >= stopAt || ++nodes > maxNodes) return;
      const k = val.indexOf(0);
      if (k < 0) { solutions.push(Int8Array.from(val)); return; }
      for (const s of sizesAt(k)) {
        for (const cells of shapesFor(k, s)) {
          tryShape(cells, s);
          if (solutions.length >= stopAt) return;
        }
      }
    };
    // Place a region of size s on `cells`, search on, take it back.
    const tryShape = (cells, s) => {
      if (!clear(cells, s)) return;
      for (const x of cells) val[x] = s;
      rec();
      for (const x of cells) val[x] = 0;
    };
    rec();
    return { solutions, capped: nodes > maxNodes };
  }

  // Sizes 1..max, without the ones the parity rule forbids.
  const upTo = (p, max) => Array.from({ length: max }, (_, i) => i + 1).filter((s) => !(p.odd && s % 2 === 0) && !(p.even && s % 2));

  // An empty board with the special rules of opts.
  function emptyBoard(cfg, n, opts) {
    const p = { R: n, C: n, given: new Int8Array(n * n) };
    if (opts.odd) p.odd = true;
    else if (opts.even) p.even = true;
    // Even sizes only: one size more, so the answer has three sizes.
    p.sizes = cfg.sizes || upTo(p, cfg.maxSize + (p.even ? 1 : 0));
    return p;
  }

  function generate(cfg, n, opts = {}) {
    const deadline = PuzzleShell.makeUntil(8000);
    while (Date.now() < deadline) {
      const p = emptyBoard(cfg, n, opts);
      const fill = solve(p, 1, 3000, true);
      if (!fill.solutions.length) continue;
      const sol = fill.solutions[0];
      // Uniqueness is checked against every region size the rules allow.
      if (cfg.solveMax) p.sizes = upTo(p, cfg.solveMax);
      p.given = Int8Array.from(sol);
      const unique = () => { const r = solve(p, 2, 4000); return r.solutions.length === 1 && !r.capped; };
      if (!unique()) continue;
      p.solution = sol;
      for (const k of PuzzleShell.shuffle([...sol.keys()])) {
        const keep = p.given[k];
        p.given[k] = 0;
        if (!unique() || !PuzzleShell.staysEasy(p)) p.given[k] = keep;
        if (Date.now() > deadline + 4000) break;
      }
      addGivensForLogic(p);
      PuzzleShell.addClues(p.given, sol);
      return p;
    }
    return null;
  }

  // Adds a given wherever the hint logic gets stuck, until it solves the
  // whole board: then a person can solve it by deduction alone.
  function addGivensForLogic(p) {
    for (let left = p.given.length; left > 0; left--) {
      const k = stuckAt(p);
      if (k < 0) return;
      p.given[k] = p.solution[k];
    }
  }

  // Where a new given helps most: a cell of the answer region with the
  // most open cells (one number often settles a whole region).
  function bestGiven(p, entries) {
    const val = Int8Array.from(entries, (v, k) => p.given[k] || v);
    const g = groupsOf(p, p.solution);
    let best = -1, most = 0;
    for (const gr of g.groups) {
      const open = gr.cells.filter((k) => !val[k]);
      if (open.length > most) { most = open.length; best = open[Math.floor(open.length / 2)]; }
    }
    return best;
  }

  // Where the hints get stuck: a cell to give (-1: logic solves it all).
  function stuckAt(p) {
    const entries = new Int8Array(p.R * p.C);
    for (let i = 0; i < 4 * entries.length; i++) {
      const step = logicStep(p, entries);
      if (!step) return bestGiven(p, entries);
      entries[step.k] = step.v;
    }
    return -1;
  }

  // --- Hints from the numbers on the board ---------------------------
  // A board view: val (number per cell, 0 = empty) and cand (possible
  // sizes per empty cell, a bit mask: bit s = size s).
  const name = (p, k) => PuzzleShell.cellName(k, p.C);
  const SIZES = Array.from({ length: 15 }, (_, i) => i + 1);
  const bitsOf = (m) => SIZES.filter((s) => m & (1 << s));
  // May cell j be part of a region of size s?
  const fits = (val, cand, j, s) => val[j] === s || (!val[j] && cand[j] & (1 << s));
  const list = (xs) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs.at(-1)}`);

  // Groups of side-touching cells with the same number.
  function groupsOf(p, val) {
    const N = val.length, id = new Int32Array(N).fill(-1), groups = [];
    for (let k = 0; k < N; k++) {
      if (!val[k] || id[k] >= 0) continue;
      const cells = [k];
      id[k] = groups.length;
      for (const x of cells) for (const j of nbs(p.R, p.C, x)) if (id[j] < 0 && val[j] === val[k]) { id[j] = groups.length; cells.push(j); }
      groups.push({ v: val[k], cells });
    }
    return { id, groups };
  }

  // Cells a region of size s through the start cells can use (empty cells
  // that may hold s, cells with s), counted up to s.
  function room(p, val, cand, start, s) {
    const seen = new Set(start), todo = start.slice();
    for (const x of todo) {
      if (seen.size >= s) return seen.size;
      for (const j of nbs(p.R, p.C, x)) {
        if (seen.has(j)) continue;
        if (fits(val, cand, j, s)) { seen.add(j); todo.push(j); }
      }
    }
    return seen.size;
  }

  // Empty cells a region could still take (within reach of its size).
  function reachOf(p, val, cand, start, s) {
    const dist = new Map(start.map((k) => [k, 0])), todo = start.slice();
    for (const x of todo) {
      if (dist.get(x) >= s - start.length) continue;
      for (const j of nbs(p.R, p.C, x)) {
        if (dist.has(j)) continue;
        if (fits(val, cand, j, s)) { dist.set(j, dist.get(x) + (val[j] ? 0 : 1)); todo.push(j); }
      }
    }
    return [...dist.keys()].filter((k) => !val[k]);
  }

  // Why size s can not go in empty cell k, or '' if it can (one look at
  // the board: neighbour regions and room).
  function whyNot(p, val, cand, g, k, s) {
    const near = new Set(nbs(p.R, p.C, k).filter((j) => val[j] === s).map((j) => g.id[j]));
    const joined = 1 + [...near].reduce((a, i) => a + g.groups[i].cells.length, 0);
    if (joined > s) return 'join';
    if (room(p, val, cand, [k], s) < s) return 'room';
    return '';
  }

  // Sizes that empty cell k can still take.
  function candAt(p, val, cand, g, k) {
    let m = 0;
    for (const s of bitsOf(cand[k])) if (!whyNot(p, val, cand, g, k, s)) m |= 1 << s;
    return m;
  }

  // One look at the board: a forced number with its reason, or null.
  function directStep(p, val, cand) {
    const g = groupsOf(p, val);
    const open = g.groups.filter((gr) => gr.cells.length < gr.v);
    for (const gr of open) {
      const step = oneWayOut(p, val, cand, gr);
      if (step) return step;
    }
    for (const gr of open) {
      const step = mustTake(p, val, cand, gr);
      if (step) return step;
    }
    for (let k = 0; k < val.length; k++) {
      const step = val[k] ? null : onlySize(p, val, cand, g, k);
      if (step) return step;
    }
    return null;
  }

  // A region that needs more cells and has one way out.
  function oneWayOut(p, val, cand, gr) {
    const out = new Set();
    for (const x of gr.cells) for (const j of nbs(p.R, p.C, x)) if (!val[j] && cand[j] & (1 << gr.v)) out.add(j);
    if (out.size !== 1) return null;
    const k = [...out][0];
    return { k, v: gr.v, reason: `The region of ${gr.v} at ${name(p, gr.cells[0])} needs more cells, and ${name(p, k)} is its only way out.` };
  }

  // A cell the region can not do without: blocked, too little room is
  // left for it.
  function mustTake(p, val, cand, gr) {
    const need = gr.v;
    for (const k of reachOf(p, val, cand, gr.cells, need)) {
      const keep = cand[k];
      cand[k] = 0;
      const left = room(p, val, cand, gr.cells, need);
      cand[k] = keep;
      if (left < need) {
        return { k, v: need, reason: `The region of ${need} at ${name(p, gr.cells[0])} needs ${need} cells. Without ${name(p, k)} it can not reach that many, so ${name(p, k)} belongs to it.` };
      }
    }
    return null;
  }

  // A cell where only one size fits.
  function onlySize(p, val, cand, g, k) {
    const by = { join: [], room: [], '': [] };
    for (const s of bitsOf(cand[k])) by[whyNot(p, val, cand, g, k, s)].push(s);
    const ok = by[''];
    if (ok.length !== 1) return null;
    const parts = [`${name(p, k)} can only hold ${ok[0]}.`];
    if (by.join.length) parts.push(`With ${list(by.join)} it would join a region of the same size next to it and make it too big.`);
    if (by.room.length) parts.push(`For ${list(by.room)} there is not enough room around it.`);
    return { k, v: ok[0], reason: parts.join(' ') };
  }

  // What breaks on the board: a region too big, or one that can not
  // grow to its size. A text, or ''.
  function brokenGroup(p, val, cand, g) {
    for (const gr of g.groups) {
      const at = `the region of ${gr.v} at ${name(p, gr.cells[0])}`;
      if (gr.cells.length > gr.v) return `Now ${at} has too many cells.`;
      if (gr.cells.length < gr.v && room(p, val, cand, gr.cells, gr.v) < gr.v) return `Now ${at} can not grow to ${gr.v} cells.`;
    }
    return '';
  }

  // Fills forced numbers until stuck. Returns { log, bad } where bad
  // tells what broke (text) or null.
  function settle(p, val, cand, limit = 200) {
    const log = [];
    for (let i = 0; i < limit; i++) {
      const g = groupsOf(p, val);
      const broken = brokenGroup(p, val, cand, g);
      if (broken) return { log, bad: broken };
      for (let k = 0; k < val.length; k++) {
        if (val[k]) continue;
        cand[k] = candAt(p, val, cand, g, k);
        if (!cand[k]) return { log, bad: `Now no number fits in ${name(p, k)}.` };
      }
      const step = directStep(p, val, cand);
      if (!step) return { log, bad: null };
      val[step.k] = step.v;
      log.push(`${name(p, step.k)} is ${step.v}: ${step.reason}`);
    }
    return { log, bad: null };
  }

  // Tries every size in cell k. If all but one fail: { k, v, fails,
  // size } (size: lines to show), else null.
  function tryCell(p, val, cand, k) {
    const sizes = bitsOf(cand[k]);
    if (sizes.length < 2 || sizes.length > 5) return null;
    const fails = [], left = [];
    for (const s of sizes) {
      const v2 = Int8Array.from(val), c2 = Uint16Array.from(cand);
      v2[k] = s;
      const r = settle(p, v2, c2, 30);
      if (r.bad) fails.push({ s, lines: [...r.log, r.bad] });
      else left.push(s);
      if (left.length > 1) return null;
    }
    if (left.length !== 1) return null;
    return { k, v: left[0], fails, size: fails.reduce((a, f) => a + f.lines.length, 0) };
  }

  // Try every size in one cell: if all but one fail, that one is right.
  function tryStep(p, val, cand) {
    let best = null;
    const order = [...val.keys()].filter((k) => !val[k]).sort((a, b) => bitsOf(cand[a]).length - bitsOf(cand[b]).length);
    for (const k of order) {
      const t = tryCell(p, val, cand, k);
      if (t && (!best || t.size < best.size)) best = t;
      if (best && best.size <= 3) break;
    }
    if (!best) return null;
    const lines = [];
    for (const f of best.fails) {
      lines.push(`Suppose ${name(p, best.k)} is ${f.s}. Then:`, ...f.lines.slice(0, 8));
      if (f.lines.length > 8) lines.push(`(${f.lines.length - 8} more steps)`, f.lines.at(-1));
    }
    lines.push(`So ${name(p, best.k)} is ${best.v}.`);
    return { k: best.k, v: best.v, reason: lines.join('\n') };
  }

  // The next deduction from the board: { k, v, reason } or null.
  function logicStep(p, entries) {
    const val = Int8Array.from(entries, (v, k) => p.given[k] || v);
    const all = p.sizes.reduce((m, s) => m | (1 << s), 0);
    const cand = Uint16Array.from(val, (v) => (v ? 0 : all));
    return directStep(p, val, cand) || tryStep(p, val, cand);
  }

  function hints(p, entries) {
    const val = Int8Array.from(entries, (v, k) => p.given[k] || v);
    for (let k = 0; k < val.length; k++) {
      if (entries[k] && !p.given[k] && entries[k] !== p.solution[k]) return [{ cells: [k], v: 0, reason: 'This number is wrong.' }];
    }
    const step = logicStep(p, entries);
    if (step) return [{ cells: [step.k], v: step.v, reason: step.reason }];
    const k = val.findIndex((v) => !v);
    return k >= 0 ? [{ cells: [k], v: p.solution[k], reason: `No simple step is left. This cell belongs to a region of ${p.solution[k]}.` }] : [];
  }

  function render(p, entries, opts = {}) {
    const { R, C, given, solution } = p;
    const { readonly, result, hint, onChange } = opts;
    const val = result ? solution : Int8Array.from(entries, (v, k) => given[k] || v);
    // Borders between different values (or unknown cells).
    const ids = Int32Array.from(val, (v, k) => (v || -1 - k));
    const hintCells = new Set(hint ? hint.cells : []);
    const max = Math.max(...(p.sizes || [9]));
    return PuzzleShell.gridBoard({
      rows: R, cols: C, cellPx: PuzzleShell.fitCell(C, 44), className: 'pz-board pz-regions fl-board', readonly,
      renderCell(k, el) {
        PuzzleShell.regionBorders(el, k, ids, R, C);
        if (hintCells.has(k)) el.classList.add('hint');
        if (val[k]) el.style.background = PuzzleShell.TINTS[val[k] % PuzzleShell.TINTS.length];
        if (given[k]) { el.classList.add('given'); el.append(String(given[k])); return; }
        if (result) {
          el.append(String(solution[k]));
          el.classList.add(PuzzleShell.resultClass(entries[k], solution[k]));
        } else if (readonly) {
          el.append(entries[k] ? String(entries[k]) : '');
          el.classList.add('entry');
        } else {
          el.appendChild(PuzzleShell.digitInput({ r: Math.floor(k / C), c: k % C, value: entries[k], max, values: p.sizes,
            onSet: (v) => {
              entries[k] = v;
              onChange();
              // Redraw borders, then keep typing in the same cell.
              const again = document.querySelector(`#board-wrap input[data-r="${Math.floor(k / C)}"][data-c="${k % C}"]`);
              if (again && again.inputMode !== 'none') { again.focus(); again.setSelectionRange(1, 1); }
            } }));
        }
      },
    });
  }

  const PARITY = [
    { id: 'odd', label: 'Special rule: only odd region sizes', def: false, excludes: ['even'] },
    { id: 'even', label: 'Special rule: only even region sizes', def: false, excludes: ['odd'] },
  ];

  function startGame(cfg) {
    const sizesOf = (p) => cfg.sizes || upTo(p, cfg.solveMax || cfg.maxSize);
    PuzzleShell.start({
      id: cfg.id, name: cfg.name, rules: cfg.rules, size: cfg.size, solvedText: cfg.solvedText,
      controls: 'Click a cell and type a number. Arrow keys move between cells. Borders appear between different numbers.',
      options: cfg.parity ? PARITY : undefined,
      ruleNotes: (p) => [p.odd && 'Every region has an odd size (1, 3, 5, ...).', p.even && 'Every region has an even size (2, 4, 6, ...).'].filter(Boolean),
      generate: (n, opts) => generate(cfg, n, opts),
      encode: (p) => ({ r: p.R, c: p.C, g: Array.from(p.given).join(''), ...(p.odd || p.even ? { o: p.odd ? 'odd' : 'even' } : {}) }),
      decode(d) {
        const R = d?.r, C = d?.c;
        if (![R, C].every((x) => Number.isInteger(x) && x >= 2 && x <= 15)) throw new Error('Invalid board size');
        if (typeof d.g !== 'string' || d.g.length !== R * C || !/^\d+$/.test(d.g)) throw new Error('Invalid givens');
        const p = { R, C, given: Int8Array.from(d.g, Number) };
        if (d.o === 'odd') p.odd = true;
        if (d.o === 'even') p.even = true;
        p.sizes = sizesOf(p);
        const res = solve(p, 2, 50000);
        if (res.solutions.length !== 1) throw new Error('Puzzle has no unique solution');
        p.solution = res.solutions[0];
        return p;
      },
      newState: (p) => new Int8Array(p.R * p.C),
      saveState: (s) => Array.from(s).join(''),
      loadState(p, v) {
        const s = new Int8Array(p.R * p.C);
        if (typeof v === 'string' && v.length === s.length) for (let k = 0; k < s.length; k++) s[k] = Number(v[k]) || 0;
        return s;
      },
      render,
      check: (p, s) => s.every((v, k) => (p.given[k] || v) === p.solution[k]),
      look: (p, s, k) => String(p.given[k] || s[k] || 'open'),
      hints,
      applyHint(p, s, h) { for (const k of h.cells) if (!p.given[k]) s[k] = h.v; },
    });
  }

  return { solve, generate, startGame };
})();
