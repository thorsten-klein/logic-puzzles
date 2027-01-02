// Obitaru. Draw rectangle loops: one around each black circle, with no
// other black circle inside. Loops may cross, but two lines in the same
// direction never share a cell. Every white circle is on a loop. A
// number in a black circle counts the white circles on its loop.
// State: a list of loops, each the list of its cells (top-left first).
// The board has n rows and columns (also as R and C, for the tests).

(() => {
  const name = (p, k) => PuzzleShell.cellName(k, p.n);
  const loopName = (p, q) => `${name(p, q[0] * p.n + q[1])}–${name(p, q[2] * p.n + q[3])}`;
  const ringCells = (q, n) => Obi.ring(q, n).map(([k]) => k);
  // The loop of a list of its cells (its bounding box).
  function boxOf(cells, n) {
    const rs = cells.map((k) => Math.floor(k / n)), cs = cells.map((k) => k % n);
    return [Math.min(...rs), Math.min(...cs), Math.max(...rs), Math.max(...cs)];
  }

  // --- Making a board ------------------------------------------------

  // Cells inside q where its black circle can go: not on a loop, not
  // inside another loop.
  function blackSpots(n, q, loops, used) {
    const out = [];
    for (let k = 0; k < n * n; k++) {
      if (Obi.inside(q, n, k) && !used[k] && loops.every((o) => !Obi.inside(o, n, k))) out.push(k);
    }
    return out;
  }

  // A random loop that fits next to the loops so far, or null.
  function randomLoop(n, loops, used, circle) {
    // Mostly small loops (2 or 3 steps a side), so many fit.
    const side = () => Math.min(n - 1, 2 + Math.floor(Math.random() * Math.random() * 4));
    const h = side(), w = side();
    const r1 = Math.floor(Math.random() * (n - h)), c1 = Math.floor(Math.random() * (n - w));
    const q = [r1, c1, r1 + h, c1 + w];
    if (Obi.ring(q, n).some(([k, u]) => (used[k] & u) || circle[k] === 2)) return null;
    if (circle.some((v, k) => v === 2 && Obi.inside(q, n, k))) return null;
    return q;
  }

  // Loops one by one, each with its black circle; white circles on some
  // loop cells; every black circle numbered.
  function randomBoard(n) {
    const N = n * n, circle = new Uint8Array(N), num = new Int8Array(N).fill(-1), used = new Uint8Array(N);
    const loops = [];
    for (let t = 0; t < 3000 && loops.length < Math.round(N / 6); t++) {
      const q = randomLoop(n, loops, used, circle);
      if (!q) continue;
      const ring = new Set(ringCells(q, n));
      const spots = blackSpots(n, q, loops, used).filter((k) => !ring.has(k));
      if (!spots.length) continue;
      circle[spots[Math.floor(Math.random() * spots.length)]] = 2;
      loops.push(q);
      for (const [k, u] of Obi.ring(q, n)) used[k] |= u;
    }
    for (let k = 0; k < N; k++) if (used[k] && Math.random() < 0.4) circle[k] = 1;
    const p = { n, R: n, C: n, circle, num };
    p.solution = Obi.blacks(p).map((b) => loops.find((q) => Obi.inside(q, n, b)));
    setNumbers(p);
    return p;
  }

  function setNumbers(p) {
    Obi.blacks(p).forEach((b, i) => { p.num[b] = Obi.ring(p.solution[i], p.n).filter(([k]) => p.circle[k] === 1).length; });
  }

  // White circles where a second answer leaves a cell of the answer
  // empty, until the answer is the only one. False if that fails.
  function makeUnique(p) {
    const { n } = p;
    const mine = new Set(p.solution.flatMap((q) => ringCells(q, n)));
    for (let t = 0; t < 100; t++) {
      const r = Obi.solve(p, 2, 50000);
      if (r.capped) return false;
      if (r.solutions.length === 1) return true;
      const alt = r.solutions.find((x) => x.some((q, i) => Obi.key(q) !== Obi.key(p.solution[i])));
      const theirs = new Set(alt.flatMap((q) => ringCells(q, n)));
      const spots = [...mine].filter((k) => !theirs.has(k) && !p.circle[k]);
      if (!spots.length) return false;
      p.circle[spots[Math.floor(Math.random() * spots.length)]] = 1;
      setNumbers(p);
    }
    return false;
  }

  // True if the hints alone place every loop.
  function byLogic(p) {
    const loops = [];
    // One loop per step, as many steps as loops.
    return p.solution.every(() => {
      const m = deduce(p, loops);
      if (m) loops.push(m.q);
      return Boolean(m);
    });
  }

  // Drops a number or a white circle if the hints still solve the board.
  function thinAt(p, k) {
    if (p.circle[k] === 2 && p.num[k] >= 0) {
      const keep = p.num[k];
      p.num[k] = -1;
      if (!byLogic(p)) p.num[k] = keep;
    } else if (p.circle[k] === 1) {
      p.circle[k] = 0;
      const keep = Int8Array.from(p.num);
      setNumbersKept(p, keep);
      if (!byLogic(p)) { p.circle[k] = 1; p.num.set(keep); }
    }
  }

  // Numbers after a white circle went: recount the numbers still shown.
  function setNumbersKept(p, keep) {
    Obi.blacks(p).forEach((b, i) => {
      if (keep[b] >= 0) p.num[b] = Obi.ring(p.solution[i], p.n).filter(([k]) => p.circle[k] === 1).length;
    });
  }

  function generate(n) {
    for (;;) {
      const p = randomBoard(n);
      if (!p.solution.length || !makeUnique(p) || !byLogic(p)) continue;
      for (const k of PuzzleShell.shuffle([...p.circle.keys()])) thinAt(p, k);
      const all = { ...p, num: p.num.slice() };
      setNumbers(all);
      PuzzleShell.addClues(p.num, all.num);
      return p;
    }
  }

  // --- Hints ---------------------------------------------------------

  // Options per black circle, kept per board (made again when the
  // board maker changes a circle or a number).
  const cache = new WeakMap();
  function optionsOf(p) {
    const sig = `${p.circle.join('')}|${p.num.join(',')}`;
    if (cache.get(p)?.sig !== sig) {
      const N = p.n * p.n;
      cache.set(p, { sig, list: Obi.blacks(p).map((b) => Obi.options(p, b).map((q) => {
        const cells = Obi.ring(q, p.n), use = new Uint8Array(N);
        for (const [k, u] of cells) use[k] = u;
        return { q, cells, use };
      })) });
    }
    return cache.get(p).list;
  }

  const clashes = (a, b) => a.cells.some(([k, u]) => b.use[k] & u);
  const covers = (o, k) => o.use[k] > 0;

  // The next loop that follows from the rules and the loops drawn so far
  // (all right). Returns { q, reason, mark } or null.
  function deduce(p, drawn) {
    const bs = Obi.blacks(p), all = optionsOf(p);
    const N = p.n * p.n, used = new Uint8Array(N);
    const done = bs.map((b) => drawn.some((q) => Obi.inside(q, p.n, b)));
    for (const q of drawn) for (const [k, u] of Obi.ring(q, p.n)) used[k] |= u;
    const live = all.map((list, i) => (done[i] ? [] : list.filter((o) => o.cells.every(([k, u]) => !(used[k] & u)))));
    const whites = [...p.circle.keys()].filter((k) => p.circle[k] === 1 && !used[k]);
    const notes = bs.map(() => '');
    const st = { p, bs, live, done, whites, notes };
    for (let round = 0; round < 50; round++) {
      const m = forced(st);
      if (m) return m;
      if (!narrow(st)) return null;
    }
    return null;
  }

  // A black circle with one loop left, or a white circle that only one
  // loop can reach.
  function forced(st) {
    const { p, bs, live, done, whites, notes } = st;
    const one = bs.findIndex((b, i) => !done[i] && live[i].length === 1);
    if (one >= 0) {
      const text = `Only one loop fits around the black circle at ${name(p, bs[one])}.`;
      return { q: live[one][0].q, mark: bs[one], reason: notes[one] ? `${notes[one]}\n${text}` : text };
    }
    for (const w of whites) {
      const reach = live.flatMap((list) => list.filter((o) => covers(o, w)));
      if (reach.length === 1) return { q: reach[0].q, mark: w, reason: `Only one loop can pass through the white circle at ${name(p, w)}.` };
    }
    return null;
  }

  // One round of ruling out loops. False if nothing changed.
  function narrow(st) {
    return whiteOwner(st) || blocksOther(st) || leavesWhite(st);
  }

  // A white circle only one black circle's loops can reach: that loop
  // must pass through it.
  function whiteOwner(st) {
    const { p, bs, live, whites, notes } = st;
    for (const w of whites) {
      const owners = live.map((list, i) => (list.some((o) => covers(o, w)) ? i : -1)).filter((i) => i >= 0);
      if (owners.length !== 1) continue;
      const i = owners[0], keep = live[i].filter((o) => covers(o, w));
      if (keep.length === live[i].length) continue;
      live[i] = keep;
      notes[i] = `The white circle at ${name(p, w)} can only be on the loop around ${name(p, bs[i])}.`;
      return true;
    }
    return false;
  }

  // A loop that would leave no room for another black circle's loop.
  function blocksOther(st) {
    const { p, bs, live, done, notes } = st;
    for (let i = 0; i < bs.length; i++) {
      for (const o of live[i]) {
        const j = live.findIndex((list, x) => x !== i && !done[x] && list.every((other) => clashes(o, other)));
        if (j < 0) continue;
        live[i] = live[i].filter((x) => x !== o);
        notes[i] = `A loop ${loopName(p, o.q)} would leave no loop for the black circle at ${name(p, bs[j])}.`;
        return true;
      }
    }
    return false;
  }

  // A loop that would leave a white circle off every loop.
  function leavesWhite(st) {
    const { p, live, whites, notes } = st;
    for (let i = 0; i < live.length; i++) {
      for (const o of live[i]) {
        const w = whites.find((x) => !covers(o, x) && !live.some((list, j) => j !== i && list.some((other) => covers(other, x) && !clashes(o, other))));
        if (w === undefined) continue;
        live[i] = live[i].filter((x) => x !== o);
        notes[i] = `A loop ${loopName(p, o.q)} would leave the white circle at ${name(p, w)} off every loop.`;
        return true;
      }
    }
    return false;
  }

  function hints(p, s) {
    const good = new Set(p.solution.map(Obi.key));
    const qs = s.map((cells) => boxOf(cells, p.n));
    const bad = qs.findIndex((q) => !good.has(Obi.key(q)));
    if (bad >= 0) return [{ remove: bad, cells: s[bad], reason: 'This loop is wrong.' }];
    const m = deduce(p, qs);
    if (m) return [{ add: m.q, cells: ringCells(m.q, p.n), mark: m.mark, reason: m.reason }];
    const have = new Set(qs.map(Obi.key));
    const missing = p.solution.find((q) => !have.has(Obi.key(q)));
    return missing ? [{ add: missing, cells: ringCells(missing, p.n), reason: 'No simple step is left. Here is one loop.' }] : [];
  }

  function applyHint(p, s, h) {
    if (h.remove >= 0) s.splice(h.remove, 1);
    else s.push(ringCells(h.add, p.n));
  }

  // Solved when the loops drawn are exactly the loops of the answer.
  const check = (p, s) => {
    const want = new Set(p.solution.map((q) => ringCells(q, p.n).join(',')));
    const have = new Set(s.map((cells) => Array.from(cells).join(',')));
    return have.size === s.length && have.size === want.size && [...want].every((x) => have.has(x));
  };

  // --- Page ----------------------------------------------------------

  // Line pieces of loop q in cell k: half lines towards l, r, u, d.
  function pieces(q, n, k) {
    const [r1, c1, r2, c2] = q, r = Math.floor(k / n), c = k % n, out = [];
    const onRow = r === r1 || r === r2, onCol = c === c1 || c === c2;
    if (onRow && c > c1) out.push('l');
    if (onRow && c < c2) out.push('r');
    if (onCol && r > r1) out.push('u');
    if (onCol && r < r2) out.push('d');
    return out;
  }

  // Draws the line pieces of loop q in cell k (with an extra class).
  function drawLoop(el, q, n, k, cls) {
    for (const d of pieces(q, n, k)) {
      const seg = document.createElement('span');
      seg.className = `ob-seg ob-${d}${cls}`;
      el.append(seg);
    }
  }

  function drawCircle(p, k, el) {
    const c = document.createElement('span');
    c.className = p.circle[k] === 2 ? 'ob-circle ob-black' : 'ob-circle ob-white';
    if (p.circle[k] === 2 && p.num[k] >= 0) c.textContent = p.num[k];
    el.append(c);
  }

  // Result view: loops of the answer (green if drawn, yellow if not),
  // and drawn loops that are not in the answer (red).
  function resultLoops(p, s) {
    const { n, solution } = p;
    const keyOf = (cells) => Array.from(cells).join(',');
    const have = new Set(s.map(keyOf)), good = new Set(solution.map((q) => keyOf(ringCells(q, n))));
    const out = solution.map((q) => [q, have.has(keyOf(ringCells(q, n))) ? ' ok' : ' miss']);
    for (const cells of s) if (!good.has(keyOf(cells))) out.push([boxOf(cells, n), ' bad']);
    return out;
  }

  function render(p, s, opts = {}) {
    const { n, circle } = p;
    const { readonly, result, hint, onChange } = opts;
    const shown = result ? resultLoops(p, s) : s.map((cells) => [boxOf(cells, n), '']);
    const rings = shown.map(([q]) => new Set(ringCells(q, n)));
    const hintCells = new Set(hint ? hint.cells : []);
    const board = PuzzleShell.gridBoard({
      rows: n, cols: n, cellPx: PuzzleShell.fitCell(n, 44), className: 'pz-board ob-board', readonly,
      renderCell(k, el) {
        shown.forEach(([q, cls], i) => { if (rings[i].has(k)) drawLoop(el, q, n, k, cls); });
        if (circle[k]) drawCircle(p, k, el);
        if (hintCells.has(k)) el.classList.add('hint');
        if (hint && hint.mark === k) el.classList.add('hint-clue');
      },
    });
    if (!readonly) addDrag(p, s, board, onChange);
    return board;
  }

  // Drag across a loop's cells (or from one corner to the other) to draw
  // it; drag it again or tap one of its cells to take it away.
  function addDrag(p, s, board, onChange) {
    const { n } = p;
    let seen = null;
    const cellAt = (ev) => {
      const el = document.elementFromPoint(ev.clientX, ev.clientY)?.closest('.cell');
      return el && board.contains(el) ? Number(el.dataset.k) : null;
    };
    const mark = () => {
      for (const el of board.querySelectorAll('.drag')) el.classList.remove('drag');
      const q = boxOf([...seen], n);
      for (const k of ringCells(q, n)) board.children[k].classList.add('drag');
    };
    board.addEventListener('pointerdown', (ev) => {
      const k = cellAt(ev);
      if (k === null) return;
      ev.preventDefault();
      seen = new Set([k]);
      board.setPointerCapture(ev.pointerId);
      mark();
    });
    board.addEventListener('pointermove', (ev) => {
      if (!seen) return;
      const k = cellAt(ev);
      if (k !== null && !seen.has(k)) { seen.add(k); mark(); }
    });
    board.addEventListener('pointerup', () => {
      if (!seen) return;
      const q = boxOf([...seen], n), one = seen.size === 1, k = [...seen][0];
      seen = null;
      const keys = s.map((cells) => Obi.key(boxOf(cells, n)));
      const at = one ? s.findLastIndex((cells) => cells.includes(k)) : keys.indexOf(Obi.key(q));
      if (at >= 0) s.splice(at, 1);
      else if (!one && q[2] - q[0] >= 2 && q[3] - q[1] >= 2) s.push(ringCells(q, n));
      onChange();
    });
    board.addEventListener('contextmenu', (ev) => ev.preventDefault());
  }

  PuzzleShell.start({
    id: 'obitaru',
    name: 'Obitaru',
    rules: 'Draw rectangle loops through the cell centres: one loop around each black circle, with no other black circle inside it. ' +
      'Loops may cross each other, but two lines in the same direction never share a cell, and no line passes through a black circle. ' +
      'Every white circle lies on a loop. A number in a black circle tells how many white circles its loop passes through.',
    controls: 'Drag from one corner of a loop to the other. Drag it again, or tap one of its cells, to take it away.',
    size: { min: 6, max: 14, def: 8 },
    solvedText: 'Every loop in place — nicely done.',
    generate,
    // Per cell: '.' empty, 'o' white, '*' black, or the number of a black.
    encode: (p) => ({ n: p.n, g: Array.from(p.circle, (v, k) => {
      if (v === 1) return 'o';
      if (v === 2) return p.num[k] >= 0 ? String(p.num[k]) : '*';
      return '.';
    }).join('') }),
    decode(d) {
      const n = d?.n;
      if (!Number.isInteger(n) || n < 3 || n > 14) throw new Error('Invalid size');
      const g = String(d.g);
      if (g.length !== n * n || !/^[.o*0-9]*$/.test(g)) throw new Error('Invalid board');
      const p = { n, R: n, C: n, circle: new Uint8Array(n * n), num: new Int8Array(n * n).fill(-1) };
      [...g].forEach((x, k) => {
        if (x === 'o') p.circle[k] = 1;
        else if (x !== '.') { p.circle[k] = 2; if (x !== '*') p.num[k] = Number(x); }
      });
      const res = Obi.solve(p, 2);
      if (res.solutions.length !== 1) throw new Error('Puzzle has no unique solution');
      p.solution = res.solutions[0];
      return p;
    },
    newState: () => [],
    saveState: (s) => s.map((cells) => Obi.key(cells)).join(';'),
    loadState(p, v) {
      const out = [];
      for (const part of String(v || '').split(';').filter(Boolean)) {
        const cells = part.split(',').map(Number);
        if (!cells.every((k) => Number.isInteger(k) && k >= 0 && k < p.n * p.n)) continue;
        const q = boxOf(cells, p.n);
        if (q[2] - q[0] >= 2 && q[3] - q[1] >= 2) out.push(ringCells(q, p.n));
      }
      return out;
    },
    render,
    check,
    hints,
    applyHint,
  });
})();
