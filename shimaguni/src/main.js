// Shimaguni (Islands). Shade some cells in every room: at least one, and
// the shaded cells of a room form one connected block. A number tells how
// many cells its room has shaded. Two neighbouring rooms never have the
// same number of shaded cells, and shaded cells in different rooms never
// share a side.
// Built on the shared Binary game page (YES = shaded).

(() => {
  const { UNKNOWN, YES, NO } = Binary;
  const side = (C, N, k) => [k - C, k + C, k % C ? k - 1 : -1, (k + 1) % C ? k + 1 : -1].filter((j) => j >= 0 && j < N);

  function isRoomConnected(cells, targetSet, C, N) {
    if (!cells.length) return false;
    const seen = new Set([cells[0]]), st = [cells[0]];
    while (st.length) {
      const k = st.pop();
      for (const j of side(C, N, k)) {
        if (targetSet.has(j) && !seen.has(j)) { seen.add(j); st.push(j); }
      }
    }
    return cells.every((k) => seen.has(k));
  }

  function validateRoomBlack(cells, s, done, C, N) {
    const black = cells.filter((k) => s[k] === YES);
    if (black.length > 1) {
      const ok = new Set(cells.filter((k) => s[k] !== NO));
      if (!isRoomConnected(black, ok, C, N)) return -1;
    }
    if (done || cells.every((k) => s[k] !== UNKNOWN)) {
      if (!black.length || !isRoomConnected(black, new Set(black), C, N)) return -1;
      return black.length;
    }
    return null;
  }

  function checkRoomSizes(rooms, count, s, near, done, C, N) {
    for (let g = 0; g < rooms.length; g++) {
      const cells = rooms[g];
      if (!cells) continue;
      const res = validateRoomBlack(cells, s, done, C, N);
      if (res === -1) return Binary.fail('the shaded cells of the room at @ can not form one block', cells[0]);
      if (res !== null) count[g] = res;
    }
    for (let g = 0; g < rooms.length; g++) {
      if (count[g] < 0) continue;
      for (const h of near[g]) if (count[h] === count[g]) return false;
    }
    return true;
  }

  // Every connected block of `want` cells inside the room.
  function roomBlocks(cells, want, C, N) {
    const set = new Set(cells), out = new Set();
    const grow = (cur) => {
      if (cur.length === want) { out.add(cur.slice().sort((x, y) => x - y).join(',')); return; }
      for (const x of cur) for (const j of side(C, N, x)) {
        if (!set.has(j) || cur.includes(j) || j < cur[0]) continue;
        cur.push(j); grow(cur); cur.pop();
      }
    };
    for (const k of cells) grow([k]);
    return [...out].map((t) => t.split(',').map(Number));
  }

  function roomCons(rooms, clues) {
    const cons = [];
    rooms.forEach((cells, g) => {
      if (!cells) return;
      if (clues[g] > 0) cons.push({ cells, min: clues[g], max: clues[g], at: cells[0], why: (v) => (v === YES ? `This room needs ${clues[g]} shaded cells.` : `This room already has its ${clues[g]} shaded cells.`) });
      else cons.push({ cells, min: 1, max: cells.length, at: cells[0], why: () => 'Every room has at least one shaded cell.' });
    });
    return cons;
  }

  // Blocks that still fit the room's cells in s.
  const fitting = (blocks, cells, s) => blocks.filter((ks) => cells.every((k) => {
    if (s[k] === YES) return ks.includes(k);
    if (s[k] === NO) return !ks.includes(k);
    return true;
  }));

  // Set the room cells that all fitting blocks agree on. Returns the count.
  function forceRoom(cells, fit, s, log) {
    let set = 0;
    for (const k of cells) {
      if (s[k] !== UNKNOWN) continue;
      const inAll = fit.every((ks) => ks.includes(k)), inNone = fit.every((ks) => !ks.includes(k));
      if (!inAll && !inNone) continue;
      s[k] = inAll ? YES : NO;
      set++;
      if (log) { log.push({ cells: [k], v: s[k], reason: inAll ? 'Every block that still fits this room covers this cell.' : 'No block that still fits this room covers this cell.' }); return set; }
    }
    return set;
  }

  function model(p) {
    const { R, C, room, clues } = p;
    const N = R * C;
    const rooms = [];
    room.forEach((g, k) => { rooms[g] ??= []; rooms[g].push(k); });
    const cons = roomCons(rooms, clues);
    // Neighbouring rooms.
    const near = rooms.map(() => new Set());
    for (let k = 0; k < N; k++) for (const j of side(C, N, k)) {
      if (room[j] === room[k]) continue;
      near[room[k]].add(room[j]);
      if (j > k) cons.push({ cells: [k, j], min: 0, max: 1, why: () => 'Shaded cells in different rooms never share a side.' });
    }
    // For rooms with a number: every connected block of that size.
    const blocks = rooms.map((cells, g) => {
      if (!cells || !Number.isInteger(clues[g]) || clues[g] <= 0 || cells.length > 14) return null;
      return roomBlocks(cells, clues[g], C, N);
    });
    function propagate(s, log) {
      let set = 0;
      for (let g = 0; g < rooms.length; g++) {
        if (!blocks[g]) continue;
        const fit = fitting(blocks[g], rooms[g], s);
        if (!fit.length) return Binary.failStep('no block fits into the room at @', rooms[g][0]);
        const now = forceRoom(rooms[g], fit, s, log);
        set += now;
        if (log && now) return set;
      }
      return set;
    }
    function check(s, done) {
      const count = rooms.map(() => -1);
      return checkRoomSizes(rooms, count, s, near, done, C, N);
    }
    return { N, cons, check, propagate };
  }

  // A connected blob in room g, apart from other rooms' blobs; null if none.
  function placeBlob(rooms, room, sol, g, C, N) {
    const cells = rooms[g];
    for (let t = 0; t < 30; t++) {
      const want = 1 + Math.floor(Math.random() * Math.min(4, cells.length));
      const blob = [cells[Math.floor(Math.random() * cells.length)]];
      for (let u = 0; u < 20 && blob.length < want; u++) {
        const opts = side(C, N, blob[Math.floor(Math.random() * blob.length)]).filter((j) => room[j] === g && !blob.includes(j));
        if (opts.length) blob.push(opts[Math.floor(Math.random() * opts.length)]);
      }
      if (blob.some((k) => side(C, N, k).some((j) => room[j] !== g && sol[j] === YES))) continue;
      blob.forEach((k) => { sol[k] = YES; });
      return blob;
    }
    return null;
  }

  // Shaded cells per room, or null if a room gets no blob.
  function placeBlobs(rooms, room, sol, C, N) {
    const count = [];
    for (let g = 0; g < rooms.length; g++) {
      const blob = placeBlob(rooms, room, sol, g, C, N);
      if (!blob) return null;
      count[g] = blob.length;
    }
    return count;
  }

  // True if room g stays connected without cell x.
  function connectedWithout(room, g, x, C, N) {
    const rest = [...new Array(N).keys()].filter((k) => room[k] === g && k !== x);
    return isRoomConnected(rest, new Set(rest), C, N);
  }

  // Move one cell that is shaded only in the other answer to a
  // neighbour room. True if a move was made.
  function moveCell(p, sol, other, C, N) {
    const { room } = p;
    for (const x of PuzzleShell.shuffle([...new Array(N).keys()].filter((k) => other[k] === YES && sol[k] === NO))) {
      const g = room[x];
      const to = side(C, N, x).filter((j) => room[j] !== g && sol[j] === NO);
      if (!to.length || !connectedWithout(room, g, x, C, N)) continue;
      room[x] = room[to[Math.floor(Math.random() * to.length)]];
      if (model(p).check(sol, true) !== false) return true;
      room[x] = g;
    }
    return false;
  }

  // Repair rooms until the answer is unique (see LITS).
  function repairRooms(p, sol, deadline, C, N) {
    for (let fix = 0; fix < 30 && Date.now() < deadline; fix++) {
      const r = Binary.solve(model(p), 2, 20000);
      if (r.capped || !r.solutions.length) return false;
      const other = r.solutions.find((x) => x.some((v, k) => v !== sol[k]));
      if (!other) return true;
      if (!moveCell(p, sol, other, C, N)) return false;
    }
    return false;
  }

  // Drop numbers that are not needed.
  function dropClues(p) {
    const isUnique = () => { const r = Binary.solve(model(p), 2, 4000); return r.solutions.length === 1 && !r.capped; };
    const stop = Date.now() + 1500;
    const shown = p.clues.slice();
    for (const g of PuzzleShell.shuffle([...p.clues.keys()])) {
      const keep = p.clues[g];
      p.clues[g] = 0;
      if (!isUnique()) p.clues[g] = keep;
      if (Date.now() > stop) break;
    }
    PuzzleShell.addClues(p.clues, shown);
  }

  function generate(n) {
    const deadline = PuzzleShell.makeUntil((n > 5 ? 14000 : 8000));
    while (Date.now() < deadline) {
      const R = n, C = n, N = R * C;
      const seeds = PuzzleShell.shuffle([...new Array(N).keys()]).slice(0, Math.round(N / 5));
      const room = PuzzleShell.growRegions(R, C, seeds.map((k) => [k]));
      const rooms = [];
      room.forEach((g, k) => { rooms[g] ??= []; rooms[g].push(k); });
      const sol = new Uint8Array(N).fill(NO);
      const count = placeBlobs(rooms, room, sol, C, N);
      if (!count) continue;
      const p = { R, C, room, clues: Int8Array.from(count) };
      if (model(p).check(sol, true) === false) continue;
      if (!repairRooms(p, sol, deadline, C, N)) continue;
      dropClues(p);
      p.solution = sol;
      return p;
    }
    return null;
  }

  Binary.startGame({
    id: 'shimaguni',
    name: 'Shimaguni',
    rules: 'Shade some cells in every outlined room: at least one, and the shaded cells of a room form one connected ' +
      'block. A number tells how many cells its room has shaded. Two neighbouring rooms never have the same number of ' +
      'shaded cells, and shaded cells in different rooms never share a side.',
    controls: 'Click a cell to shade it, click again to mark it white. Right click cycles the other way.',
    size: { min: 4, max: 5, def: 5 },
    solvedText: 'All islands charted — nicely done.',
    generate,
    encode: Binary.encodeRoomClues,
    decode: Binary.decodeRoomClues,
    model,
    draw(p, k, el) {
      PuzzleShell.regionBorders(el, k, p.room, p.R, p.C);
      if (p.room.indexOf(p.room[k]) === k && p.clues[p.room[k]] > 0) {
        const lab = document.createElement('span');
        lab.className = 'room-clue';
        lab.textContent = p.clues[p.room[k]];
        el.appendChild(lab);
      }
    },
    noun: 'shaded cell', noNoun: 'white cell',
    className: 'pz-regions ck-board',
  });
})();
