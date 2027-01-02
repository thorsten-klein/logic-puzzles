// Doppelblock. Each row and column has two black cells and the digits
// 1..N-2 once each. A clue gives the sum of the digits between the two
// black cells of its row or column.
// Values: 1..N-2 = digits, B = N-1 = black (0 = not filled).

(() => {
  // Lines as [clue index, cells]: columns (top clues), then rows (left clues).
  function lines(n) {
    const out = [];
    for (let c = 0; c < n; c++) out.push([c, Array.from({ length: n }, (_, i) => i * n + c)]);
    for (let r = 0; r < n; r++) out.push([n + r, Array.from({ length: n }, (_, i) => r * n + i)]);
    return out;
  }

  // Sum between the two blacks (or -1 if not exactly two).
  function between(vals, B) {
    const at = [];
    vals.forEach((v, i) => { if (v === B) at.push(i); });
    if (at.length !== 2) return -1;
    let s = 0;
    for (let i = at[0] + 1; i < at[1]; i++) s += vals[i];
    return s;
  }

  function createLineValidator(want, B) {
    const ok = (vals) => {
      let used = 0, blacks = 0;
      for (const v of vals) {
        if (v === B) blacks++;
        else {
          if (used & (1 << v)) return false;
          used |= 1 << v;
        }
      }
      return blacks === 2 && (want < 0 || between(vals, B) === want);
    };
    ok.partial = (vals, j) => {
      let used = 0, blacks = 0, sum = 0;
      for (let x = 0; x <= j; x++) {
        const v = vals[x];
        if (v === B) blacks++;
        else {
          if (used & (1 << v)) return false;
          used |= 1 << v;
          if (blacks === 1) sum += v;
        }
      }
      if (blacks > 2) return false;
      return want < 0 || blacks !== 1 || sum <= want;
    };
    return ok;
  }

  function propagate(p, cand) {
    const { n, clues } = p;
    const B = n - 1;
    const all = lines(n);
    for (let guard = 0; guard < 100; guard++) {
      const before = cand.join(',');
      for (const [i, cells] of all) {
        const ok = createLineValidator(clues[i], B);
        if (!Latin.filterGroup(cells, cand, ok, false)) return false;
      }
      if (cand.some((x) => !x)) return false;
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
      for (let k = 0; k < cand.length; k++) {
        const c = Latin.bitCount(cand[k]);
        if (c > 1 && c < best) { best = c; pick = k; }
      }
      if (pick < 0) { solutions.push(Int8Array.from(cand, Latin.lowBit)); return; }
      for (const v of Latin.values(cand[pick])) {
        const copy = Int32Array.from(cand);
        copy[pick] = 1 << v;
        rec(copy);
      }
    })(Int32Array.from(start));
    return { solutions, capped: nodes > maxNodes };
  }

  const startCand = (p, entries) => Int32Array.from({ length: p.n * p.n },
    (_, k) => (entries?.[k] ? 1 << entries[k] : Latin.full(p.n - 1)));

  function generate(n) {
    const B = n - 1;
    const deadline = PuzzleShell.makeUntil(8000);
    // A board kept in case none a person can solve comes in time.
    let spare = null;
    while (Date.now() < deadline) {
      const sq = Latin.randomSquare(n);
      const sol = Int8Array.from(sq, (v) => (v >= n - 1 ? B : v));
      const clues = lines(n).map(([, cells]) => between(cells.map((k) => sol[k]), B));
      const p = { n, clues, solution: sol };
      const unique = () => {
        const r = solve(p, startCand(p), 2, 4000);
        return r.solutions.length === 1 && !r.capped;
      };
      // With all sums shown, a person must be able to solve it. A spare
      // must still have only one answer.
      if (!humane(p)) {
        if (!spare && unique()) spare = p;
        continue;
      }
      const full = clues.slice();
      for (const i of PuzzleShell.shuffle([...clues.keys()])) {
        const keep = clues[i];
        clues[i] = -1;
        if (!unique()) clues[i] = keep;
      }
      makeHumane(p, full);
      PuzzleShell.addClues(clues, full, PuzzleShell.FILLED);
      return p;
    }
    return spare;
  }

  // Time for one hint while generating: a slower one counts as too hard.
  const GEN_MS = 400;

  // True if every hint is a step a person can follow.
  function humane(p) {
    const s = new Int8Array(p.n * p.n);
    for (let guard = 0; guard < p.n * p.n; guard++) {
      const h = hints(p, s, GEN_MS)[0];
      if (!h) return true;
      if (PuzzleShell.tooHard(h)) return false;
      s[h.cells[0]] = h.v;
    }
    return true;
  }

  // Walks the hints. Where one is too hard, a removed sum comes back:
  // of the hinted cell's column or row if it can. Then every hint is a step a person
  // can follow.
  function makeHumane(p, full) {
    const { n, clues } = p;
    const s = new Int8Array(n * n);
    for (let guard = 0; guard < 3 * n * n; guard++) {
      const h = hints(p, s, GEN_MS)[0];
      if (!h) break;
      const k = h.cells[0];
      let back = [k % n, n + Math.floor(k / n)].filter((i) => clues[i] < 0);
      if (!back.length) back = [...clues.keys()].filter((i) => clues[i] < 0);
      if (!PuzzleShell.tooHard(h) || !back.length) { s[k] = h.v; continue; }
      const i = back[Math.floor(Math.random() * back.length)];
      clues[i] = full[i];
    }
  }

  // A step a person can see: each row and column is a unit (digits once,
  // two blacks, the sum between them). See PuzzleShell.unitHint.
  function logicStep(p, entries, ms = 2000) {
    const { n, clues } = p;
    const B = n - 1;
    const all = Array.from({ length: B }, (_, v) => v + 1);
    const cand = Array.from(entries, (v) => (v ? [v] : all.slice()));
    const units = lines(n).map(([i, cells]) => {
      const valid = createLineValidator(clues[i], B);
      const line = i < n ? `column ${PuzzleShell.colName(i)}` : `row ${i - n + 1}`;
      return {
        name: clues[i] >= 0 ? `${line} (sum ${clues[i]})` : line,
        cells,
        ok(get, full) {
          const vals = cells.map(get);
          if (full) return valid(vals);
          // Cells are filled in order: check the filled start.
          const j = vals.indexOf(0);
          return j === 0 || valid.partial(vals, (j < 0 ? n : j) - 1);
        },
      };
    });
    return PuzzleShell.unitHint({
      cand, units,
      name: (k) => PuzzleShell.cellName(k, n),
      say: (v) => (v === B ? 'black' : String(v)),
      want: (k, c) => c.length === 1 && !entries[k],
      ms,
    });
  }

  function hints(p, entries, ms) {
    const { n, solution } = p;
    for (let k = 0; k < n * n; k++) {
      if (entries[k] && entries[k] !== solution[k]) return [{ cells: [k], v: 0, reason: 'This cell is wrong.' }];
    }
    const st = logicStep(p, entries, ms);
    if (st) return [{ cells: [st.k], v: st.v, reason: st.reason, details: st.details }];
    const k = [...entries.keys()].find((i) => !entries[i]);
    return k === undefined ? [] : [{ cells: [k], v: solution[k], reason: 'No simple step is left. Here is one cell.' }];
  }

  function render(p, entries, opts = {}) {
    const { n, clues, solution } = p;
    const B = n - 1;
    const { readonly, result, hint, onChange } = opts;
    const hintCells = new Set(hint ? hint.cells : []);
    return PuzzleShell.gridBoard({
      rows: n + 1, cols: n + 1, cellPx: PuzzleShell.fitCell(n + 1, 46), className: 'pz-board db-board', readonly,
      renderCell(K, el) {
        const R = Math.floor(K / (n + 1)) - 1, C = (K % (n + 1)) - 1;
        if (R < 0 || C < 0) {
          el.className = 'clue';
          let v;
          if (R < 0 && C >= 0) v = clues[C];
          else if (C < 0 && R >= 0) v = clues[n + R];
          else v = -1;
          el.textContent = v >= 0 ? v : '';
          return;
        }
        const k = R * n + C;
        const v = result ? solution[k] : entries[k];
        if (v === B) el.classList.add('shaded');
        else if (v) el.textContent = v;
        if (result) el.classList.add(PuzzleShell.resultClass(entries[k], solution[k]));
        if (hintCells.has(k)) el.classList.add('hint');
        if (!readonly) {
          el.addEventListener('keydown', (ev) => {
            if (/^[1-9]$/.test(ev.key) && Number(ev.key) <= n - 2) { entries[k] = Number(ev.key); onChange(); }
            else if (ev.key === 'x' || ev.key === 'X' || ev.key === ' ') { entries[k] = B; onChange(); }
            else if (ev.key === 'Backspace' || ev.key === 'Delete' || ev.key === '0') { entries[k] = 0; onChange(); }
          });
          el.tabIndex = 0;
        }
      },
      onCell(K, ev) {
        const R = Math.floor(K / (n + 1)) - 1, C = (K % (n + 1)) - 1;
        if (R < 0 || C < 0) return;
        const k = R * n + C;
        // Click order: empty → black → 1 → 2 ... → empty.
        const order = [0, B, ...Array.from({ length: n - 2 }, (_, i) => i + 1)];
        const i = order.indexOf(entries[k]);
        entries[k] = order[(i + (ev.button === 2 ? order.length - 1 : 1)) % order.length];
        onChange();
      },
    });
  }

  PuzzleShell.start({
    id: 'doppelblock',
    name: 'Doppelblock',
    rules: 'Shade two cells black in every row and column. Fill the other cells with the digits 1 to N-2 so each row and ' +
      'column holds each digit once. A number outside tells the sum of the digits between the two black cells of that line.',
    controls: 'Click a cell to cycle: black, 1, 2, … , empty. Right click cycles back. Or select a cell and type a digit, X for black.',
    size: { min: 5, max: 7, def: 5 },
    solvedText: 'Every sum adds up — nicely done.',
    generate(n) {
      for (let t = 0; t < 60; t++) { const p = generate(n); if (p) return p; }
      return null;
    },
    encode: (p) => ({ n: p.n, c: p.clues.join(',') }),
    decode(d) {
      const n = d?.n;
      if (!Number.isInteger(n) || n < 4 || n > 9) throw new Error('Invalid board size');
      const clues = String(d.c).split(',').map(Number);
      if (clues.length !== 2 * n || clues.some((x) => !(x >= -1 && x <= 45))) throw new Error('Invalid clues');
      const p = { n, clues };
      const res = solve(p, startCand(p), 2, 50000);
      if (res.solutions.length !== 1) throw new Error('Puzzle has no unique solution');
      p.solution = res.solutions[0];
      return p;
    },
    newState: (p) => new Int8Array(p.n * p.n),
    saveState: (s) => Array.from(s).join(''),
    loadState(p, v) {
      const s = new Int8Array(p.n * p.n);
      if (typeof v === 'string' && v.length === s.length) for (let k = 0; k < s.length; k++) s[k] = Number(v[k]) % p.n;
      return s;
    },
    render,
    check: (p, s) => s.every((v, k) => v === p.solution[k]),
    hints,
    applyHint(p, s, h) { for (const k of h.cells) s[k] = h.v; },
  });
})();
