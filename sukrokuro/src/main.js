// Sukrokuro. Every row and column has one black cell; its white cells
// hold 1 to N once each. A black cell can give the sums of the white
// cells to its right and below (up to the next black cell or the edge).
// A dot sits between two side neighbours exactly when they differ by 1.
// Board size S = N + 1. In the solver a black cell holds the value S.

(() => {
  // Side pairs [a, b, dot]: b is right of or below a, both white.
  function pairs(p) {
    const { S, black, dots } = p, out = [];
    for (let k = 0; k < S * S; k++) {
      if (black[k]) continue;
      const r = Math.floor(k / S), c = k % S;
      if (c < S - 1 && !black[k + 1]) out.push([k, k + 1, dots[2 * k]]);
      if (r < S - 1 && !black[k + S]) out.push([k, k + S, dots[2 * k + 1]]);
    }
    return out;
  }

  // White cells right of (d = 0) or below (d = 1) black cell k.
  function run(p, k, d) {
    const { S, black } = p, step = d ? S : 1, out = [];
    // Last cell + 1 of the column, or of the row.
    const end = d ? S * S : (Math.floor(k / S) + 1) * S;
    for (let j = k + step; j < end && !black[j]; j += step) out.push(j);
    return out;
  }

  // Sum clues: [black cell, direction, cells, sum].
  function sums(p) {
    const out = [];
    for (let k = 0; k < p.S * p.S; k++) {
      for (const d of [0, 1]) if (p.sum[2 * k + d]) out.push([k, d, run(p, k, d), p.sum[2 * k + d]]);
    }
    return out;
  }

  const near = (m) => (m << 1) | (m >> 1);

  // Prune for Latin.propagate: the dots and the sums.
  function makePrune(p) {
    const list = pairs(p), clues = sums(p);
    return (cand) => {
      for (const [a, b, dot] of list) {
        if (dot) { cand[a] &= near(cand[b]); cand[b] &= near(cand[a]); }
        else {
          // No dot: a known value rules out its two neighbours.
          if (Latin.bitCount(cand[b]) === 1) cand[a] &= ~near(cand[b]);
          if (Latin.bitCount(cand[a]) === 1) cand[b] &= ~near(cand[a]);
        }
        if (!cand[a] || !cand[b]) return false;
      }
      for (const [, , cells, want] of clues) {
        const ok = (vals) => vals.reduce((x, y) => x + y, 0) === want;
        ok.partial = (vals, i) => vals.slice(0, i + 1).reduce((x, y) => x + y, 0) < want + (i + 1 === cells.length ? 1 : 0);
        if (!Latin.filterGroup(cells, cand, ok)) return false;
      }
      return true;
    };
  }

  function start(p) {
    const given = Int8Array.from(p.given, (v, k) => (p.black[k] ? p.S : v));
    return Latin.startCand(p.S, given);
  }

  function solve(p, stopAt = 2, nodes = 20000) {
    return Latin.solve(p.S, start(p), makePrune(p), stopAt, nodes);
  }

  // --- Making a board ------------------------------------------------

  function fromSquare(S, sq) {
    const N = S * S;
    const p = { S, black: Uint8Array.from(sq, (v) => (v === S ? 1 : 0)), dots: new Uint8Array(2 * N), sum: new Int16Array(2 * N), given: new Int8Array(N) };
    for (const [a, b] of pairs(p)) p.dots[2 * a + (b === a + 1 ? 0 : 1)] = Math.abs(sq[a] - sq[b]) === 1 ? 1 : 0;
    for (let k = 0; k < N; k++) {
      if (!p.black[k]) continue;
      for (const d of [0, 1]) {
        const cells = run(p, k, d);
        if (cells.length > 1) p.sum[2 * k + d] = cells.reduce((x, j) => x + sq[j], 0);
      }
    }
    return p;
  }

  // True if the hint deductions settle every cell. One run of the hint
  // search from an empty board, much faster than a walk.
  function byLogic(p) {
    const N = p.S * p.S;
    let found = 0;
    const want = (k, c) => {
      if (k === 0) found = 0;
      if (c.length === 1) found++;
      return k === N - 1 && found === N;
    };
    return !!PuzzleShell.unitHint({ ...hintSetup(p, new Int8Array(N)), want, ms: 4000 });
  }

  // Givens until the hints can solve it (all givens always can), then
  // fewer sums and givens while they still can.
  function generate(S) {
    const sq = Latin.randomSquare(S);
    const p = fromSquare(S, sq);
    p.solution = Int8Array.from(sq, (v) => (v === S ? 0 : v));
    const order = PuzzleShell.shuffle([...sq.keys()].filter((k) => !p.black[k]));
    for (let i = 0; i < order.length && !byLogic(p); i++) p.given[order[i]] = sq[order[i]];
    for (const i of PuzzleShell.shuffle([...p.sum.keys()])) {
      if (!p.sum[i]) continue;
      const keep = p.sum[i];
      p.sum[i] = 0;
      if (!byLogic(p)) p.sum[i] = keep;
    }
    for (const k of PuzzleShell.shuffle([...p.given.keys()])) {
      if (!p.given[k]) continue;
      const keep = p.given[k];
      p.given[k] = 0;
      if (!byLogic(p)) p.given[k] = keep;
    }
    return p;
  }

  // --- Hints ---------------------------------------------------------

  function hintSetup(p, s) {
    const { S, black, given } = p, N = S * S;
    const name = (k) => PuzzleShell.cellName(k, S);
    const all = Array.from({ length: S - 1 }, (_, i) => i + 1);
    const cand = Array.from({ length: N }, (_, k) => {
      if (black[k]) return [S];
      if (given[k]) return [given[k]];
      return s[k] ? [s[k]] : all.slice();
    });
    const units = [];
    for (let i = 0; i < S; i++) {
      const row = all.concat(S).map((_, c) => i * S + c).filter((k) => !black[k]);
      const col = all.concat(S).map((_, r) => r * S + i).filter((k) => !black[k]);
      units.push({ name: `row ${i + 1}`, cells: row, distinct: true }, { name: `column ${PuzzleShell.colName(i)}`, cells: col, distinct: true });
    }
    for (const [a, b, dot] of pairs(p)) {
      units.push({
        name: dot ? `the dot between ${name(a)} and ${name(b)}` : `the gap between ${name(a)} and ${name(b)} (no dot)`,
        cells: [a, b],
        ok(get) {
          const x = get(a), y = get(b);
          return !x || !y || (Math.abs(x - y) === 1) === !!dot;
        },
      });
    }
    for (const [k, d, cells, want] of sums(p)) {
      units.push({
        name: `the sum ${want} ${d ? 'below' : 'right of'} ${name(k)}`,
        cells,
        ok(get, full) {
          const vs = cells.map(get);
          const known = vs.filter(Boolean);
          if (new Set(known).size !== known.length) return false;
          const total = known.reduce((x, y) => x + y, 0);
          return full ? total === want : total + (vs.length - known.length) <= want;
        },
      });
    }
    return { cand, units, name, say: String };
  }

  function hints(p, s) {
    const { S, solution: sol } = p, N = S * S;
    for (let k = 0; k < N; k++) if (s[k] && s[k] !== sol[k]) return [{ cells: [k], v: 0, reason: 'This number is wrong.' }];
    const o = hintSetup(p, s);
    const open = (k) => !p.black[k] && !p.given[k] && !s[k];
    const step = PuzzleShell.unitHint({ ...o, want: (k, c) => c.length === 1 && open(k) });
    if (step) return [{ cells: [step.k], v: step.v, reason: step.reason }];
    const k = [...sol.keys()].find((j) => open(j));
    return k === undefined ? [] : [{ cells: [k], v: sol[k], reason: `No simple step is left. ${o.name(k)} is ${sol[k]}.` }];
  }

  // --- Page ----------------------------------------------------------

  const check = (p, s) => s.every((v, k) => p.black[k] || p.given[k] || v === p.solution[k]);

  function render(p, s, opts = {}) {
    const { S, black, dots, sum, given, solution } = p;
    const { readonly, result, hint, onChange } = opts;
    const hintCells = new Set(hint ? hint.cells : []);
    return PuzzleShell.gridBoard({
      rows: S, cols: S, cellPx: PuzzleShell.fitCell(S, 48), className: 'pz-board sk-board', readonly,
      renderCell(k, el) {
        if (black[k]) {
          el.classList.add('black');
          if (sum[2 * k] || sum[2 * k + 1]) el.classList.add('has-clue');
          const add = (cls, v) => { if (v) { const t = document.createElement('span'); t.className = cls; t.textContent = v; el.append(t); } };
          add('sk-right', sum[2 * k]);
          add('sk-down', sum[2 * k + 1]);
          return;
        }
        if (dots[2 * k]) { const d = document.createElement('span'); d.className = 'sk-dot sk-dot-r'; el.append(d); }
        if (dots[2 * k + 1]) { const d = document.createElement('span'); d.className = 'sk-dot sk-dot-b'; el.append(d); }
        if (hintCells.has(k)) el.classList.add('hint');
        if (given[k]) { el.classList.add('given'); el.append(String(given[k])); return; }
        if (result) {
          el.append(String(solution[k]));
          el.classList.add(PuzzleShell.resultClass(s[k], solution[k]));
        } else if (readonly) el.append(s[k] ? String(s[k]) : '');
        else {
          el.appendChild(PuzzleShell.digitInput({ r: Math.floor(k / S), c: k % S, value: s[k], max: S - 1,
            onSet: (v) => { s[k] = v; onChange(false); } }));
        }
      },
    });
  }

  PuzzleShell.start({
    id: 'sukrokuro',
    name: 'Sukrokuro',
    rules: 'Fill the white cells with the numbers 1 to N: each row and each column has one black cell, ' +
      'and its white cells hold every number once. A number in a black cell is the sum of the white cells to its right ' +
      '(top number) or below it (bottom number), up to the next black cell or the edge. ' +
      'A dot sits between two white cells exactly when their numbers differ by 1.',
    controls: 'Click a white cell and type a number. Arrow keys move between cells.',
    size: { min: 5, max: 8, def: 6 },
    solvedText: 'Every sum and dot checks out — nicely done.',
    generate,
    // Per cell: '#' black, else its given digit or '.'. Dots: 2 bits per
    // cell (right, below) as one character. Sums: list of k:d:sum.
    encode(p) {
      const N = p.S * p.S;
      const g = Array.from({ length: N }, (_, k) => (p.black[k] ? '#' : p.given[k] || '.')).join('');
      const dots = Array.from({ length: N }, (_, k) => p.dots[2 * k] + 2 * p.dots[2 * k + 1]).join('');
      const sumList = [...p.sum.keys()].filter((i) => p.sum[i]).map((i) => `${i}:${p.sum[i]}`).join(',');
      return { S: p.S, g, dots, sums: sumList };
    },
    decode(d) {
      const S = d?.S;
      if (!Number.isInteger(S) || S < 3 || S > 10) throw new Error('Invalid size');
      const N = S * S;
      const g = String(d.g), dt = String(d.dots);
      if (g.length !== N || !/^[#.1-9]*$/.test(g) || dt.length !== N || !/^[0-3]*$/.test(dt)) throw new Error('Invalid board');
      const p = { S, black: new Uint8Array(N), dots: new Uint8Array(2 * N), sum: new Int16Array(2 * N), given: new Int8Array(N) };
      for (let k = 0; k < N; k++) {
        if (g[k] === '#') p.black[k] = 1;
        else if (g[k] !== '.') p.given[k] = Number(g[k]);
        p.dots[2 * k] = Number(dt[k]) & 1;
        p.dots[2 * k + 1] = Number(dt[k]) >> 1;
      }
      for (const part of String(d.sums || '').split(',').filter(Boolean)) {
        const [i, v] = part.split(':').map(Number);
        if (!(i >= 0 && i < 2 * N && p.black[i >> 1] && v > 0)) throw new Error('Invalid sums');
        p.sum[i] = v;
      }
      const res = solve(p, 2, 50000);
      if (res.solutions.length !== 1) throw new Error('Puzzle has no unique solution');
      p.solution = Int8Array.from(res.solutions[0], (v) => (v === S ? 0 : v));
      return p;
    },
    newState: (p) => new Int8Array(p.S * p.S),
    saveState: (s) => Array.from(s).join(''),
    loadState(p, v) {
      const s = new Int8Array(p.S * p.S);
      const t = String(v);
      if (t.length === s.length) [...t].forEach((x, k) => { const y = Number(x); if (y >= 0 && y < p.S && !p.black[k] && !p.given[k]) s[k] = y; });
      return s;
    },
    render,
    check,
    hints,
    applyHint(p, s, h) { s[h.cells[0]] = h.v; },
  });
})();
