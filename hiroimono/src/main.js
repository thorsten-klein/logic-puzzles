// Hiroimono. Pick up all stones in one trip. Start at any stone and move
// in a straight line; the first stone you meet is picked up. At a stone
// you may go on or turn left or right, but never turn back. Number the
// stones in the order you pick them up.
// p.stone marks stone cells; the answer gives each stone its number.

(() => {
  const STEP = [[-1, 0], [0, 1], [1, 0], [0, -1]]; // up, right, down, left

  // All pick-up orders (up to stopAt). An order lists stone cells.
  function orders(p, stopAt = 2, maxNodes = 200000, firstStone = -1) {
    const { n, stone } = p;
    const N = n * n;
    const stones = [...new Array(N).keys()].filter((k) => stone[k]);
    const taken = new Uint8Array(N);
    const out = [];
    const path = [];
    let nodes = 0;
    const next = (k, d) => {
      let r = Math.floor(k / n) + STEP[d][0], c = (k % n) + STEP[d][1];
      while (r >= 0 && c >= 0 && r < n && c < n) {
        const j = r * n + c;
        if (stone[j] && !taken[j]) return j;
        r += STEP[d][0]; c += STEP[d][1];
      }
      return -1;
    };
    const rec = (k, dir) => {
      if (out.length >= stopAt || ++nodes > maxNodes) return;
      if (path.length === stones.length) { out.push(path.slice()); return; }
      for (let d = 0; d < 4; d++) {
        if (dir >= 0 && d === (dir + 2) % 4) continue;
        const j = next(k, d);
        if (j < 0) continue;
        taken[j] = 1; path.push(j);
        rec(j, d);
        taken[j] = 0; path.pop();
      }
    };
    for (const s of firstStone >= 0 ? [firstStone] : stones) {
      taken[s] = 1; path.push(s);
      rec(s, -1);
      taken[s] = 0; path.pop();
    }
    return { orders: out, capped: nodes > maxNodes };
  }

  // A random trip: walk from a random cell, dropping stones where it turns
  // and here and there on straight runs.
  // Empty cells from k in direction d, up to the edge or a stone.
  function freeRun(n, stone, k, d) {
    const r0 = Math.floor(k / n), c0 = k % n;
    const free = [];
    for (let s = 1; s < n; s++) {
      const r = r0 + STEP[d][0] * s, c = c0 + STEP[d][1] * s;
      if (r < 0 || c < 0 || r >= n || c >= n || stone[r * n + c]) break;
      free.push(r * n + c);
    }
    return free;
  }

  // One try: stones in the order the trip picks them up, or null.
  function tryTrip(n, count) {
    const stone = new Uint8Array(n * n);
    let k = Math.floor(Math.random() * n * n), dir = -1;
    stone[k] = 1;
    const order = [k];
    for (let fails = 0; order.length < count && fails < 50;) {
      const dirs = [0, 1, 2, 3].filter((d) => dir < 0 || d !== (dir + 2) % 4);
      const d = dirs[Math.floor(Math.random() * dirs.length)];
      // Move 1..n-1 cells in d over empty cells, place a stone there.
      const free = freeRun(n, stone, k, d);
      if (!free.length) { fails++; continue; }
      const j = free[Math.floor(Math.random() * free.length)];
      stone[j] = 1;
      order.push(j);
      k = j; dir = d;
    }
    return order.length === count ? { stone, order } : null;
  }

  function randomTrip(n, count) {
    for (let t = 0; t < 200; t++) {
      const trip = tryTrip(n, count);
      if (trip) return trip;
    }
    return null;
  }

  function generate(n) {
    const deadline = PuzzleShell.makeUntil(8000);
    while (Date.now() < deadline) {
      const trip = randomTrip(n, Math.round(n * 1.6));
      if (!trip) continue;
      // The board shows the first stone: else a person can not tell where
      // the trip starts.
      const p = { n, stone: trip.stone, first: trip.order[0] };
      const res = orders(p, 2, 100000, p.first);
      if (res.capped || res.orders.length !== 1) continue;
      p.solution = new Int32Array(n * n);
      res.orders[0].forEach((k, i) => { p.solution[k] = i + 1; });
      if (!byLogic(p)) continue;
      return p;
    }
    return null;
  }

  // The first stone is shown on the board (older links: none).
  const withFirst = (p, s) => {
    if (p.first >= 0) s[p.first] = 1;
    return s;
  };

  // True if the hint steps alone number every stone.
  function byLogic(p) {
    const entries = withFirst(p, new Int32Array(p.n * p.n));
    const count = p.stone.reduce((a, b) => a + b, 0);
    for (let v = entries.includes(1) ? 2 : 1; v <= count; v++) {
      const step = nextStone(p, entries, v);
      if (!step || p.solution[step.k] !== v) return false;
      entries[step.k] = v;
    }
    return true;
  }

  const WAY = ['up', 'right', 'down', 'left'];

  // Helpers for a trip on board p: what is in sight, what is left.
  function tripTools(p) {
    const { n, stone } = p;
    const N = n * n, all = [...new Array(N).keys()];
    const next = (t, k, d) => {
      for (let r = Math.floor(k / n) + STEP[d][0], c = (k % n) + STEP[d][1]; r >= 0 && c >= 0 && r < n && c < n; r += STEP[d][0], c += STEP[d][1]) {
        const j = r * n + c;
        if (stone[j] && !t[j]) return j;
      }
      return -1;
    };
    const moves = (t, k, dir) => [0, 1, 2, 3].filter((d) => dir < 0 || d !== (dir + 2) % 4).map((d) => [d, next(t, k, d)]).filter(([, j]) => j >= 0);
    const inLine = (a, b) => Math.floor(a / n) === Math.floor(b / n) || a % n === b % n;
    // A stone with no other stone left in its row or column, and not in
    // line with where the trip is, can never be reached.
    const lonely = (t, k) => all.find((j) => stone[j] && !t[j] && j !== k && !inLine(j, k) &&
      !all.some((x) => x !== j && stone[x] && !t[x] && inLine(x, j))) ?? -1;
    const left = (t) => all.filter((j) => stone[j] && !t[j]).length;
    const dirOf = (a, b) => {
      if (a < 0) return -1;
      const dr = Math.sign(Math.floor(b / n) - Math.floor(a / n)), dc = Math.sign((b % n) - (a % n));
      return STEP.findIndex(([x, y]) => x === dr && y === dc);
    };
    return { N, all, moves, lonely, left, dirOf, name: (k) => PuzzleShell.cellName(k, n) };
  }

  // Follows the forced moves after picking stone c (coming in direction
  // dir). Returns the lines and why it fails, or null if it does not.
  function follow(tt, taken, c, dir) {
    const t = Uint8Array.from(taken);
    t[c] = 1;
    const lines = [];
    let k = c, d = dir;
    for (let i = 0; i < tt.N; i++) {
      if (!tt.left(t)) return null;
      const lost = tt.lonely(t, k);
      if (lost >= 0) return { lines, bad: `Then the stone at ${tt.name(lost)} can never be reached.` };
      const m = tt.moves(t, k, d);
      if (!m.length) {
        const n = tt.left(t);
        return { lines, bad: `Then no stone is in sight from ${tt.name(k)}, but ${n} ${n > 1 ? 'stones are' : 'stone is'} left.` };
      }
      if (m.length > 1) return null;
      [d, k] = m[0];
      t[k] = 1;
      lines.push(`From there the only stone in sight is ${tt.name(k)} (${WAY[d]}).`);
    }
    return null;
  }

  // --- Hints: which stone comes next ----------------------------------
  // From the stones picked so far, each stone in sight is tried: the
  // trip goes on while only one move is left. If it then gets stuck, or a
  // stone can never be reached, that stone is not next.
  function nextStone(p, entries, v) {
    const tt = tripTools(p), name = tt.name;
    const taken = Uint8Array.from(entries, (e) => (e > 0 && e < v ? 1 : 0));
    const at = v > 1 ? entries.indexOf(v - 1) : -1;
    const before = v > 2 ? entries.indexOf(v - 2) : -1;
    const cands = at < 0 ? tt.all.filter((j) => p.stone[j]).map((j) => [-1, j]) : tt.moves(taken, at, tt.dirOf(before, at));
    const ok = [], out = [];
    for (const [d, c] of cands) {
      const f = follow(tt, taken, c, d);
      if (f) out.push([c, f]); else ok.push(c);
      if (ok.length > 1) return null;
    }
    if (ok.length !== 1) return null;
    const what = v === 1 ? 'the trip starts at' : `stone ${v} is`;
    if (at >= 0 && cands.length === 1) return { k: ok[0], reason: `From ${name(at)} the only stone in sight is ${name(ok[0])}. So ${what} ${name(ok[0])}.` };
    const lines = out.map(([c, f]) => {
      let trip = f.lines.slice(0, 4).join(' ');
      if (f.lines.length > 4) trip += ' …';
      return [`Suppose ${what} ${name(c)}.`, trip, f.bad].filter(Boolean).join(' ');
    });
    lines.push(`So ${what} ${name(ok[0])}.`);
    return { k: ok[0], reason: lines.join('\n') };
  }

  function hints(p, entries) {
    const N = p.n * p.n;
    for (let k = 0; k < N; k++) if (entries[k] && entries[k] !== p.solution[k]) return [{ cells: [k], v: 0, reason: 'This number is wrong.' }];
    // The next number after the highest correct run from 1.
    let v = 1;
    while ([...entries].includes(v)) v++;
    if (v > p.stone.reduce((a, b) => a + b, 0)) return [];
    const step = nextStone(p, entries, v);
    if (step) return [{ cells: [step.k], v, reason: step.reason }];
    const k = p.solution.indexOf(v);
    return [{ cells: [k], v, reason: v === 1 ? 'No simple step is left. The trip starts at this stone.' : `No simple step is left. Stone ${v} comes next.` }];
  }

  function render(p, entries, opts = {}) {
    const { n, stone, solution } = p;
    const { readonly, result, hint, onChange } = opts;
    const hintCells = new Set(hint ? hint.cells : []);
    return PuzzleShell.gridBoard({
      rows: n, cols: n, cellPx: PuzzleShell.fitCell(n, 46), className: 'pz-board hr-board', readonly,
      renderCell(k, el) {
        if (!stone[k]) return;
        el.classList.add('hr-stone');
        if (hintCells.has(k)) el.classList.add('hint');
        const label = (text) => { const t = document.createElement('span'); t.className = 'hr-num'; t.textContent = text; el.append(t); };
        if (k === p.first) {
          label(1);
          el.classList.add('given');
          if (result) el.classList.add(PuzzleShell.resultClass(entries[k], solution[k]));
        } else if (result) {
          label(solution[k]);
          el.classList.add(PuzzleShell.resultClass(entries[k], solution[k]));
        } else if (readonly) label(entries[k] || '');
        else {
          el.appendChild(PuzzleShell.digitInput({ r: Math.floor(k / n), c: k % n, value: entries[k], max: 99,
            values: PuzzleShell.oneTo(stone.reduce((a, b) => a + b, 0)).filter((v) => v !== entries[p.first]),
            onSet: (v) => { entries[k] = v; onChange(false); } }));
        }
      },
    });
  }

  PuzzleShell.start({
    id: 'hiroimono',
    name: 'Hiroimono',
    rules: 'Pick up all stones in one trip. Start at any stone and move in a straight line up, down, left or right; the ' +
      'first stone you meet is picked up. At a stone you may go on or turn left or right, but never turn back. Number ' +
      'the stones in the order you pick them up. The trip starts at the stone marked 1.',
    controls: 'Click a stone and type its number. Arrow keys move between cells.',
    size: { min: 5, max: 12, def: 6 },
    solvedText: 'Every stone collected — nicely done.',
    generate,
    encode: (p) => ({ n: p.n, s: Array.from(p.stone).join(''), f: p.first }),
    decode(d) {
      const n = d?.n;
      if (!Number.isInteger(n) || n < 3 || n > 12) throw new Error('Invalid board size');
      if (typeof d.s !== 'string' || d.s.length !== n * n || !/^[01]+$/.test(d.s)) throw new Error('Invalid stones');
      const first = d.f ?? -1;
      if (!Number.isInteger(first) || first < -1 || first >= n * n || (first >= 0 && d.s[first] !== '1')) throw new Error('Invalid first stone');
      const p = { n, stone: Uint8Array.from(d.s, Number), first };
      const res = orders(p, 2, 400000, first);
      if (res.orders.length !== 1) throw new Error('Puzzle has no unique solution');
      p.solution = new Int32Array(n * n);
      res.orders[0].forEach((k, i) => { p.solution[k] = i + 1; });
      return p;
    },
    newState: (p) => withFirst(p, new Int32Array(p.n * p.n)),
    saveState: (s) => Array.from(s).join(','),
    loadState(p, v) {
      const s = new Int32Array(p.n * p.n);
      const parts = String(v).split(',');
      if (parts.length === s.length) parts.forEach((x, k) => { const y = Number(x); if (y >= 0 && y < 100) s[k] = y; });
      return withFirst(p, s);
    },
    render,
    check: (p, s) => s.every((v, k) => !p.stone[k] || v === p.solution[k]),
    look: (p, s, k) => (p.stone[k] ? String(s[k] || 'stone') : ''),
    hints,
    applyHint(p, s, h) { for (const k of h.cells) s[k] = h.v; },
  });
})();
