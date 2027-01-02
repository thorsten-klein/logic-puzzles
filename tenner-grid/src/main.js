// Tenner Grid. Each row of ten cells holds the digits 0-9 once. Cells
// that touch (even at a corner) hold different digits. The numbers at
// the bottom are the column sums. Some digits are given.
// Internally a digit d is stored as d + 1 (0 = empty); candidates are
// bitmasks over 0..9.

(() => {
  const C = 10;
  const FULL = (1 << 10) - 1;
  const bits = (m) => { let c = 0; while (m) { m &= m - 1; c++; } return c; };
  const low = (m) => 31 - Math.clz32(m & -m);
  const high = (m) => 31 - Math.clz32(m);

  // A fixed digit at k leaves its row and the touching cells.
  function clearAround(R, cand, k) {
    const r = Math.floor(k / C), c = k % C;
    for (let j = 0; j < C; j++) if (j !== c) cand[r * C + j] &= ~cand[k];
    for (let nr = Math.max(0, r - 1); nr <= Math.min(R - 1, r + 1); nr++) {
      for (let nc = Math.max(0, c - 1); nc <= Math.min(C - 1, c + 1); nc++) {
        if (nr !== r || nc !== c) cand[nr * C + nc] &= ~cand[k];
      }
    }
  }

  // Each digit has a place in row r; a single place fixes it.
  function rowPlaces(cand, r) {
    for (let d = 0; d < 10; d++) {
      const where = [];
      for (let c = 0; c < C; c++) if (cand[r * C + c] & (1 << d)) where.push(r * C + c);
      if (!where.length) return false;
      if (where.length === 1) cand[where[0]] = 1 << d;
    }
    return true;
  }

  // Column sums: each cell's value must fit the others' min / max.
  function columnSum(p, cand, c) {
    const cells = Array.from({ length: p.R }, (_, r) => r * C + c);
    const mins = cells.map((k) => low(cand[k])), maxs = cells.map((k) => high(cand[k]));
    const sMin = mins.reduce((a, b) => a + b, 0), sMax = maxs.reduce((a, b) => a + b, 0);
    const want = p.sums[c];
    if (sMin > want || sMax < want) return false;
    cells.forEach((k, i) => {
      const lo = want - (sMax - maxs[i]), hi = want - (sMin - mins[i]);
      let m = cand[k];
      for (let d = 0; d < 10; d++) if (d < lo || d > hi) m &= ~(1 << d);
      cand[k] = m;
    });
    return true;
  }

  // One round of all rules. False on a contradiction.
  function round(p, cand) {
    const R = p.R;
    for (let k = 0; k < R * C; k++) {
      if (!cand[k]) return false;
      if (bits(cand[k]) === 1) clearAround(R, cand, k);
    }
    for (let r = 0; r < R; r++) if (!rowPlaces(cand, r)) return false;
    for (let c = 0; c < C; c++) if (!columnSum(p, cand, c)) return false;
    return !cand.some((m) => !m);
  }

  function propagate(p, cand) {
    for (let guard = 0; guard < 200; guard++) {
      const before = cand.join(',');
      if (!round(p, cand)) return false;
      if (cand.join(',') === before) return true;
    }
    return true;
  }

  function solve(p, start, stopAt = 2, maxNodes = 20000) {
    const solutions = [];
    let nodes = 0;
    (function rec(cand) {
      if (solutions.length >= stopAt || ++nodes > maxNodes) return;
      if (!propagate(p, cand)) return;
      let pick = -1, best = 99;
      cand.forEach((m, k) => { const b = bits(m); if (b > 1 && b < best) { best = b; pick = k; } });
      if (pick < 0) { solutions.push(Int8Array.from(cand, (m) => low(m) + 1)); return; }
      for (let d = 0; d < 10; d++) {
        if (!(cand[pick] & (1 << d))) continue;
        const t = Int32Array.from(cand);
        t[pick] = 1 << d;
        rec(t);
      }
    })(Int32Array.from(start));
    return { solutions, capped: nodes > maxNodes };
  }

  const startCand = (p, given) => Int32Array.from({ length: p.R * C }, (_, k) => (given[k] ? 1 << (given[k] - 1) : FULL));

  function randomGrid(R) {
    const g = new Int8Array(R * C);
    let nodes = 0;
    // Digit d fits at k: not left of it in the row, not touching above.
    const fits = (k, d) => {
      const r = Math.floor(k / C), c = k % C;
      for (let j = r * C; j < k; j++) if (g[j] === d + 1) return false;
      if (r === 0) return true;
      for (let nc = Math.max(0, c - 1); nc <= Math.min(C - 1, c + 1); nc++) if (g[(r - 1) * C + nc] === d + 1) return false;
      return true;
    };
    const rec = (k) => {
      if (k === R * C) return true;
      if (++nodes > 20000) return false;
      for (const d of PuzzleShell.shuffle([...new Array(10).keys()])) {
        if (!fits(k, d)) continue;
        g[k] = d + 1;
        if (rec(k + 1)) return true;
        g[k] = 0;
      }
      return false;
    };
    return rec(0) ? g : null;
  }

  // Add given digits until the answer is unique.
  function addGivens(p, sol, run) {
    for (let left = sol.length; left > 0; left--) {
      const res = run();
      if (res.solutions.length === 1 && !res.capped) return;
      const other = res.solutions.find((x) => x.some((v, k) => v !== sol[k]));
      const diff = [...sol.keys()].filter((k) => !p.given[k] && (other?.[k] !== sol[k]));
      const k = diff[Math.floor(Math.random() * diff.length)];
      p.given[k] = sol[k];
    }
  }

  function generate(R) {
    const deadline = PuzzleShell.makeUntil(8000);
    while (Date.now() < deadline) {
      const sol = randomGrid(R);
      if (!sol) continue;
      const sums = Array.from({ length: C }, (_, c) => {
        let s = 0;
        for (let r = 0; r < R; r++) s += sol[r * C + c] - 1;
        return s;
      });
      const p = { R, sums, given: new Int8Array(R * C) };
      const run = () => solve(p, startCand(p, p.given), 2, 4000);
      addGivens(p, sol, run);
      const unique = () => { const r = run(); return r.solutions.length === 1 && !r.capped; };
      if (!unique()) continue;
      for (const k of PuzzleShell.shuffle([...sol.keys()])) {
        if (!p.given[k]) continue;
        p.given[k] = 0;
        if (!unique()) p.given[k] = sol[k];
      }
      p.solution = sol;
      makeHumane(p);
      PuzzleShell.addClues(p.given, sol);
      return p;
    }
    return null;
  }

  // A step a person can see: rows (0-9 once), columns (the sum, and
  // cells above each other differ) and cells that touch at a corner.
  // See PuzzleShell.unitHint. Values are digit + 1.
  function logicStep(p, val) {
    const { R } = p;
    const name = (k) => PuzzleShell.cellName(k, C);
    const all = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    const cand = Array.from(val, (v) => (v ? [v] : all.slice()));
    const units = [];
    for (let r = 0; r < R; r++) {
      const cells = all.map((_, c) => r * C + c);
      units.push({ name: `row ${r + 1}`, cells, distinct: true, ok: () => true });
    }
    for (let c = 0; c < C; c++) {
      const cells = Array.from({ length: R }, (_, r) => r * C + c);
      const want = p.sums[c];
      units.push({
        name: `column ${PuzzleShell.colName(c)} (sum ${want})`,
        cells,
        ok(get, full) {
          const vs = cells.map((k) => get(k));
          for (let i = 1; i < vs.length; i++) if (vs[i] && vs[i] === vs[i - 1]) return false;
          const known = vs.filter(Boolean);
          const sum = known.reduce((a, v) => a + v - 1, 0);
          if (full) return sum === want;
          return sum <= want && sum + 9 * (cells.length - known.length) >= want;
        },
      });
    }
    for (let r = 0; r + 1 < R; r++) {
      for (let c = 0; c < C; c++) {
        for (const dc of [-1, 1]) {
          const a = r * C + c, b = (r + 1) * C + c + dc;
          if (c + dc < 0 || c + dc >= C) continue;
          units.push({ name: `the touching cells ${name(a)} and ${name(b)}`, cells: [a, b], ok: (get) => !get(a) || get(a) !== get(b) });
        }
      }
    }
    return PuzzleShell.unitHint({ cand, units, name, say: (v) => String(v - 1), want: (k, c) => !val[k] && c.length === 1 });
  }

  // Walks the hints. Where one is too hard, its cell becomes a given.
  function makeHumane(p) {
    const s = new Int8Array(p.R * C);
    for (let guard = 0; guard < p.R * C; guard++) {
      const h = hints(p, s)[0];
      if (!h) break;
      const k = h.cells[0];
      if (PuzzleShell.tooHard(h)) p.given[k] = p.solution[k];
      else s[k] = h.v;
    }
  }

  function hints(p, entries) {
    const val = Int8Array.from(entries, (v, k) => p.given[k] || v);
    const out = [];
    for (let k = 0; k < val.length; k++) {
      if (entries[k] && !p.given[k] && entries[k] !== p.solution[k]) out.push({ cells: [k], v: 0, reason: 'This digit is wrong.' });
    }
    if (out.length) return out;
    const st = logicStep(p, val);
    if (st) out.push({ cells: [st.k], v: st.v, reason: st.reason, details: st.details });
    if (!out.length) {
      const k = [...val.keys()].find((i) => !val[i]);
      if (k !== undefined) out.push({ cells: [k], v: p.solution[k], reason: `No simple step is left. This cell is ${p.solution[k] - 1}.` });
    }
    return out;
  }

  function render(p, entries, opts = {}) {
    const { R, given, solution, sums } = p;
    const { readonly, result, hint, onChange } = opts;
    const hintCells = new Set(hint ? hint.cells : []);
    return PuzzleShell.gridBoard({
      rows: R + 1, cols: C, cellPx: PuzzleShell.fitCell(C, 42), className: 'pz-board tg-board', readonly,
      renderCell(K, el) {
        if (K >= R * C) { el.className = 'clue'; el.textContent = sums[K - R * C]; return; }
        const k = K;
        if (hintCells.has(k)) el.classList.add('hint');
        if (given[k]) { el.classList.add('given'); el.textContent = given[k] - 1; return; }
        const v = result ? solution[k] : entries[k];
        el.textContent = v ? v - 1 : '';
        if (result) el.classList.add(PuzzleShell.resultClass(entries[k], solution[k]));
        if (!readonly) {
          el.tabIndex = 0;
          el.addEventListener('keydown', (ev) => {
            if (/^\d$/.test(ev.key)) { entries[k] = Number(ev.key) + 1; onChange(); }
            else if (ev.key === 'Backspace' || ev.key === 'Delete' || ev.key === ' ') { entries[k] = 0; onChange(); }
            else return;
            ev.preventDefault();
            const next = document.querySelector(`#board-wrap [data-k="${Math.min(R * C - 1, k + 1)}"]`);
            if (next) next.focus();
          });
        }
      },
      onCell(K, ev) {
        if (K >= R * C || given[K]) return;
        // Click cycles 0..9 and empty; typing is faster.
        entries[K] = (entries[K] + (ev.button === 2 ? 10 : 1)) % 11;
        onChange();
        const el = document.querySelector(`#board-wrap [data-k="${K}"]`);
        if (el) el.focus();
      },
    });
  }

  PuzzleShell.start({
    id: 'tenner-grid',
    name: 'Tenner Grid',
    rules: 'Fill every row with the digits 0 to 9, each once. Cells that touch, even at a corner, hold different digits. ' +
      'Digits may repeat in a column; the numbers at the bottom are the column sums.',
    controls: 'Click a cell and type a digit (it moves on to the next cell). Clicking also cycles the digits; right click goes back.',
    size: { min: 3, max: 6, def: 4, label: 'Rows' },
    solvedText: 'Every column adds up — nicely done.',
    generate,
    encode: (p) => ({ r: p.R, s: p.sums.join(','), g: Array.from(p.given, (v) => (v ? v - 1 : '.')).join('') }),
    decode(d) {
      const R = d?.r;
      if (!Number.isInteger(R) || R < 2 || R > 10) throw new Error('Invalid board size');
      const sums = String(d.s).split(',').map(Number);
      if (sums.length !== C || typeof d.g !== 'string' || d.g.length !== R * C) throw new Error('Invalid puzzle');
      const p = { R, sums, given: Int8Array.from(d.g, (ch) => (ch === '.' ? 0 : Number(ch) + 1)) };
      const res = solve(p, startCand(p, p.given), 2, 50000);
      if (res.solutions.length !== 1) throw new Error('Puzzle has no unique solution');
      p.solution = res.solutions[0];
      return p;
    },
    newState: (p) => new Int8Array(p.R * C),
    saveState: (s) => Array.from(s).join(','),
    loadState(p, v) {
      const s = new Int8Array(p.R * C);
      const parts = String(v).split(',');
      if (parts.length === s.length) parts.forEach((x, k) => { const n = Number(x); if (n >= 0 && n <= 10) s[k] = n; });
      return s;
    },
    render,
    check: (p, s) => s.every((v, k) => (p.given[k] || v) === p.solution[k]),
    hints,
    applyHint(p, s, h) { for (const k of h.cells) if (!p.given[k]) s[k] = h.v; },
  });
})();
