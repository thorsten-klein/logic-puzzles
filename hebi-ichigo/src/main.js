// Hebi-Ichigo. Snakes of five cells hold 1 (head) to 5 (tail). Snakes do
// not touch by a side, and no snake lies in front of a head. A black cell
// with an arrow names the first snake number in that direction (0: none).
// State: 0 open, 1..5 a number, 6 marked as no snake.

(() => {
  const NONE = 6;
  const ARROW = ['↑︎', '↓︎', '←︎', '→︎'];
  const DIR_NAME = ['up', 'down', 'left', 'right'];

  // --- Making a board ------------------------------------------------

  // The first snake number in each clue's direction, for the answer sol.
  function setClues(p, sol) {
    for (let k = 0; k < p.n * p.n; k++) {
      if (!p.black[k] || p.dir[k] < 0) continue;
      const cells = Hebi.ray(p, k, p.dir[k]);
      if (!cells.length) { p.dir[k] = -1; continue; }
      const first = cells.find((j) => sol[j]);
      p.num[k] = first === undefined ? 0 : sol[first];
    }
  }

  // An arrow for a new black cell: most often towards a snake.
  function pickDir(p, k, sol) {
    const open = PuzzleShell.shuffle([0, 1, 2, 3]).filter((d) => Hebi.ray(p, k, d).length);
    const hit = open.filter((d) => Hebi.ray(p, k, d).some((j) => sol[j]));
    return (hit.length && Math.random() < 0.7 ? hit : open)[0] ?? -1;
  }

  // Random black cells, then snakes wherever they fit by the rules.
  function randomBoard(n) {
    const N = n * n;
    const p = { n, black: new Uint8Array(N), dir: new Int8Array(N).fill(-1), num: new Int8Array(N), given: new Int8Array(N) };
    for (const k of PuzzleShell.shuffle([...p.black.keys()]).slice(0, Math.round(N * 0.12))) p.black[k] = 1;
    const sol = new Int8Array(N), blocked = new Uint8Array(N);
    for (const cells of PuzzleShell.shuffle(Hebi.placements(p))) {
      if (cells.some((k) => blocked[k] || sol[k])) continue;
      const next = Int8Array.from(sol);
      cells.forEach((k, i) => { next[k] = i + 1; });
      if (!Hebi.valid(p, next)) continue;
      sol.set(next);
      for (const k of cells) for (const j of PuzzleShell.sides(n, n, k)) blocked[j] = 1;
    }
    for (let k = 0; k < N; k++) if (p.black[k]) p.dir[k] = pickDir(p, k, sol);
    setClues(p, sol);
    return { p, sol };
  }

  // Adds a black clue (or a given number) where a second answer differs,
  // until the answer is the only one. False if that fails.
  function makeUnique(p, sol) {
    for (let t = 0; t < 200; t++) {
      const r = Hebi.solve(p, 2, 60000);
      if (r.capped) return false;
      if (r.solutions.length === 1) return true;
      const alt = r.solutions.find((x) => x.some((v, k) => v !== sol[k]));
      const spots = [...alt.keys()].filter((k) => alt[k] > 0 && !sol[k] && !p.black[k]);
      if (spots.length) {
        const k = spots[Math.floor(Math.random() * spots.length)];
        p.black[k] = 1;
        p.dir[k] = pickDir(p, k, sol);
        setClues(p, sol);
      } else {
        const diff = [...alt.keys()].filter((k) => alt[k] !== sol[k] && sol[k]);
        const k = diff[Math.floor(Math.random() * diff.length)];
        p.given[k] = sol[k];
      }
    }
    return false;
  }

  // True if the deductions of the hints settle every cell. One run of
  // the hint search from an empty board, much faster than a walk.
  function byLogic(p) {
    const N = p.n * p.n;
    let found = 0;
    const want = (k, c) => {
      if (k === 0) found = 0;
      if (c.length === 1) found++;
      return k === N - 1 && found === N;
    };
    return !!PuzzleShell.unitHint({ ...hintSetup(p, new Int8Array(N)), want, ms: 4000 });
  }

  // Drops clue k (its number) or given k if the hints still solve the
  // board without it (then the answer is also the only one).
  function thinAt(p, k) {
    const field = p.black[k] ? 'dir' : 'given';
    const empty = p.black[k] ? -1 : 0, keep = p[field][k];
    if (keep === empty) return;
    p[field][k] = empty;
    if (!byLogic(p)) p[field][k] = keep;
  }

  // Tries random boards until one works (most do within a few tries).
  function generate(n) {
    for (;;) {
      const { p, sol } = randomBoard(n);
      if (!makeUnique(p, sol)) continue;
      p.solution = sol;
      if (!byLogic(p)) continue;
      const dirs = p.dir.slice();
      for (const k of PuzzleShell.shuffle([...sol.keys()])) thinAt(p, k);
      PuzzleShell.addClues(p.dir, dirs, p.given, Array.from(sol, (v, k) => (p.black[k] ? p.given[k] : v)));
      return p;
    }
  }

  // --- Hints ---------------------------------------------------------

  const say = (v) => (v === NONE ? 'empty' : String(v));

  // Cell k with its side neighbours: a number v needs one v-1 and one
  // v+1 next to it (as far as 1..5 go). Other numbers next to it can
  // only be its own snake bent back (a difference of 3).
  function aroundUnit(p, k, name) {
    const nb = PuzzleShell.sides(p.n, p.n, k).filter((j) => !p.black[j]);
    return {
      name: `the cells next to ${name(k)}`,
      cells: [k, ...nb],
      ok(get) {
        const v = get(k);
        if (!v || v === NONE) return true;
        const t = tally(nb.map((j) => get(j)), v);
        if (!t) return false;
        const needDown = v > 1 ? 1 - t.down : 0, needUp = v < 5 ? 1 - t.up : 0;
        return t.down <= 1 && t.up <= 1 && Math.max(needDown, 0) + Math.max(needUp, 0) <= t.open;
      },
    };
  }

  // Neighbour values of a cell with v: how many are v-1, v+1 and open;
  // null if one can not lie next to v.
  function tally(values, v) {
    let down = 0, up = 0, open = 0;
    for (const u of values) {
      if (!u) open++;
      else if (u !== NONE) {
        const d = Math.abs(u - v);
        if (d !== 1 && d !== 3) return null;
        if (u === v - 1) down++;
        if (u === v + 1) up++;
      }
    }
    return { down, up, open };
  }

  // A clue: the first number in its direction is num (0: there is none).
  function clueUnit(p, k, name) {
    const cells = Hebi.ray(p, k, p.dir[k]), want = p.num[k];
    return {
      name: `the clue ${want}${ARROW[p.dir[k]]} at ${name(k)}`,
      cells,
      ways(cand) {
        const empty = cells.map((j) => cand[j].includes(NONE));
        // first[i]: the clue's number can be first at cell i.
        const before = [true];
        cells.forEach((_, i) => before.push(before[i] && empty[i]));
        if (want === 0) return { any: before[cells.length], seen: cells.map(() => new Set([NONE])) };
        const first = cells.map((j, i) => before[i] && cand[j].includes(want));
        const last = first.lastIndexOf(true), one = first.indexOf(true);
        const seen = cells.map((j, i) => {
          const out = new Set();
          if (i < last) out.add(NONE);
          if (first[i]) out.add(want);
          if (one >= 0 && one < i) for (const v of cand[j]) out.add(v);
          return out;
        });
        return { any: one >= 0, seen };
      },
    };
  }

  // A head at k with its 2 at side b looks away from b: no number may lie
  // there up to a black cell or the edge.
  function headUnit(p, k, b, name) {
    const look = Hebi.dirTo(p.n, b, k);
    const view = Hebi.ray(p, k, look);
    return {
      name: `the view of a head at ${name(k)} (looking ${DIR_NAME[look]})`,
      cells: [k, b, ...view],
      ways(cand) {
        const clear = view.every((j) => cand[j].includes(NONE));
        const pairs = cand[k].flatMap((a) => cand[b].map((x) => [a, x])).filter(([a, x]) => clear || a !== 1 || x !== 2);
        const other = pairs.some(([a, x]) => a !== 1 || x !== 2);
        return {
          any: pairs.length > 0,
          seen: [new Set(pairs.map((q) => q[0])), new Set(pairs.map((q) => q[1])),
            ...view.map((j) => new Set(other ? cand[j] : [NONE]))],
        };
      },
    };
  }

  function units(p, name) {
    const { n, black } = p, out = [];
    for (let k = 0; k < n * n; k++) {
      if (black[k]) {
        if (p.dir[k] >= 0) out.push(clueUnit(p, k, name));
        continue;
      }
      out.push(aroundUnit(p, k, name));
      for (const b of PuzzleShell.sides(n, n, k)) {
        if (!black[b] && Hebi.ray(p, k, Hebi.dirTo(n, b, k)).length) out.push(headUnit(p, k, b, name));
      }
    }
    return out;
  }

  // Candidates per cell (from the board as shown) and the units.
  function hintSetup(p, s) {
    const n = p.n;
    const name = (k) => PuzzleShell.cellName(k, n);
    const all = [1, 2, 3, 4, 5, NONE];
    const cand = Array.from({ length: n * n }, (_, k) => {
      if (p.black[k]) return [NONE];
      if (p.given[k]) return [p.given[k]];
      return s[k] ? [s[k]] : all.slice();
    });
    return { cand, units: units(p, name), name, say };
  }

  // Wrong entries first, then a deduced number, then a deduced empty cell.
  function hints(p, s) {
    const { n, solution: sol } = p, N = n * n;
    for (let k = 0; k < N; k++) {
      if (s[k] && s[k] !== (sol[k] || NONE)) return [{ cells: [k], v: 0, reason: 'This cell is wrong.' }];
    }
    const o = hintSetup(p, s);
    const open = (k) => !p.black[k] && !p.given[k] && !s[k];
    const step = PuzzleShell.unitHint({ ...o, want: (k, c) => c.length === 1 && c[0] !== NONE && open(k) }) ||
      PuzzleShell.unitHint({ ...o, want: (k, c) => c.length === 1 && open(k) });
    if (step) return [{ cells: [step.k], v: step.v, reason: step.reason, details: step.details }];
    const k = [...sol.keys()].find((j) => sol[j] && s[j] !== sol[j] && !p.given[j]);
    return k === undefined ? [] : [{ cells: [k], v: sol[k], reason: `No simple step is left. ${o.name(k)} is ${sol[k]}.` }];
  }

  // --- Page ----------------------------------------------------------

  // Solved when every snake number is in place and no other number is.
  // Black and given cells take no entry.
  function check(p, s) {
    return s.every((v, k) => p.black[k] || p.given[k] || (v === NONE ? 0 : v) === p.solution[k]);
  }

  function render(p, s, opts = {}) {
    const { n, black, dir, num, given, solution } = p;
    const { readonly, result, hint, onChange } = opts;
    const hintCells = new Set(hint ? hint.cells : []);
    const order = [0, 1, 2, 3, 4, 5, NONE];
    return PuzzleShell.gridBoard({
      rows: n, cols: n, cellPx: PuzzleShell.fitCell(n, 46), className: 'pz-board hb-board', readonly,
      renderCell(k, el) {
        if (black[k]) {
          el.classList.add('black');
          if (dir[k] >= 0) el.textContent = num[k] + ARROW[dir[k]];
          return;
        }
        if (given[k]) { el.classList.add('given'); el.textContent = given[k]; return; }
        const v = result ? solution[k] : s[k];
        if (v === NONE) el.classList.add('none');
        else if (v) el.textContent = v;
        // Result view: only snake cells and wrong numbers get a mark.
        const mine = s[k] === NONE ? 0 : s[k];
        if (result && (solution[k] || mine)) el.classList.add(PuzzleShell.resultClass(mine, solution[k]));
        if (hintCells.has(k)) el.classList.add('hint');
        if (!readonly) {
          el.tabIndex = 0;
          el.addEventListener('keydown', (ev) => {
            if (/^[1-5]$/.test(ev.key)) s[k] = Number(ev.key);
            else if (ev.key === 'x' || ev.key === 'X' || ev.key === ' ') s[k] = NONE;
            else if (ev.key === 'Backspace' || ev.key === 'Delete' || ev.key === '0') s[k] = 0;
            else return;
            ev.preventDefault();
            onChange();
          });
        }
      },
      onCell(k, ev) {
        if (black[k] || given[k]) return;
        const i = order.indexOf(s[k]);
        s[k] = order[(i + (ev.button === 2 ? order.length - 1 : 1)) % order.length];
        onChange();
      },
    });
  }

  const CODE = '0123456789';
  PuzzleShell.start({
    id: 'hebi-ichigo',
    name: 'Hebi-Ichigo',
    rules: 'Place snakes. A snake is five cells in a row by sides, numbered 1 (the head) to 5 (the tail). ' +
      'Snakes do not touch each other by a side. A head looks straight ahead, away from its 2, up to a black cell or the edge: ' +
      'no other snake may be there. A number with an arrow in a black cell is the first snake number in that direction ' +
      'before the next black cell; 0 means there is none.',
    controls: 'Click a cell to cycle: 1 to 5, then × (no snake), then blank. Right click cycles back. Or select a cell and type 1 to 5, X for no snake.',
    size: { min: 5, max: 8, def: 6 },
    solvedText: 'Every snake found — nicely done.',
    generate,
    // Per cell: '.' white, '#' plain black, a given number 1..5, or a
    // clue: its arrow (u, d, l, r) then its number.
    encode(p) {
      let g = '';
      for (let k = 0; k < p.n * p.n; k++) {
        if (p.black[k]) g += p.dir[k] >= 0 ? 'udlr'[p.dir[k]] + p.num[k] : '#';
        else g += p.given[k] ? CODE[p.given[k]] : '.';
      }
      return { n: p.n, g };
    },
    decode(d) {
      const n = d?.n;
      if (!Number.isInteger(n) || n < 3 || n > 12) throw new Error('Invalid size');
      const N = n * n;
      const p = { n, black: new Uint8Array(N), dir: new Int8Array(N).fill(-1), num: new Int8Array(N), given: new Int8Array(N) };
      const parts = String(d.g).match(/[udlr]\d|[#.1-5]/g) || [];
      if (parts.join('') !== String(d.g) || parts.length !== N) throw new Error('Invalid board');
      parts.forEach((x, k) => {
        if (x === '.') return;
        if (/^[1-5]$/.test(x)) { p.given[k] = Number(x); return; }
        p.black[k] = 1;
        if (x !== '#') { p.dir[k] = 'udlr'.indexOf(x[0]); p.num[k] = Number(x[1]); }
      });
      const res = Hebi.solve(p, 2);
      if (res.solutions.length !== 1) throw new Error('Puzzle has no unique solution');
      p.solution = res.solutions[0];
      return p;
    },
    newState: (p) => new Int8Array(p.n * p.n),
    saveState: (s) => Array.from(s).join(''),
    loadState(p, v) {
      const s = new Int8Array(p.n * p.n);
      const t = String(v);
      if (t.length === s.length) [...t].forEach((x, k) => { const y = Number(x); if (y >= 0 && y <= NONE && !p.black[k] && !p.given[k]) s[k] = y; });
      return s;
    },
    render,
    check,
    hints,
    applyHint(p, s, h) { s[h.cells[0]] = h.v; },
  });
})();
