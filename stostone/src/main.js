// Stostone. Shade some cells in every room: at least one, and the shaded
// cells of a room form one block (a stone). A number tells how many cells
// its room has shaded. Cells next to each other across a room border are
// never both shaded. When all stones fall straight down, they fill exactly
// the bottom half of the grid. Built on the shared Binary game page.

(() => {
  const { YES, NO } = Binary;

  // Let stones fall; returns the shaded cells afterwards.
  // Shaded blocks: block id per cell, and the cells of each block.
  function blocksOf(R, C, shaded) {
    const N = R * C;
    const id = new Int32Array(N).fill(-1);
    const blocks = [];
    for (let k = 0; k < N; k++) {
      if (!shaded[k] || id[k] >= 0) continue;
      const cells = [k];
      id[k] = blocks.length;
      for (const cur of cells) for (const j of PuzzleShell.sides(R, C, cur)) if (shaded[j] && id[j] < 0) { id[j] = blocks.length; cells.push(j); }
      blocks.push(cells);
    }
    return { id, blocks };
  }

  function fall(R, C, shaded) {
    const N = R * C;
    const { id, blocks } = blocksOf(R, C, shaded);
    const canFall = (cells, b) => cells.every((k) => k + C < N && (id[k + C] < 0 || id[k + C] === b));
    for (let moved = true; moved;) {
      moved = false;
      for (let b = 0; b < blocks.length; b++) {
        if (!canFall(blocks[b], b)) continue;
        blocks[b].forEach((k) => { id[k] = -1; });
        blocks[b] = blocks[b].map((k) => k + C);
        blocks[b].forEach((k) => { id[k] = b; });
        moved = true;
      }
    }
    return Uint8Array.from(id, (v) => (v >= 0 ? 1 : 0));
  }

  function model(p) {
    const { R, C, room, clues } = p;
    const N = R * C;
    const rooms = [];
    room.forEach((g, k) => { rooms[g] ??= []; rooms[g].push(k); });
    const cons = [];
    for (let k = 0; k < N; k++) {
      const r = Math.floor(k / C), c = k % C;
      for (const j of [c < C - 1 ? k + 1 : -1, r < R - 1 ? k + C : -1]) {
        if (j >= 0 && room[j] !== room[k]) cons.push({ cells: [k, j], min: 0, max: 1, why: () => 'Cells next to each other across a room border are never both shaded.' });
      }
    }
    // Every column ends up half full.
    for (let c = 0; c < C; c++) cons.push({ cells: Array.from({ length: R }, (_, r) => r * C + c), min: R / 2, max: R / 2, why: (v) => (v === YES ? 'The stones fill the bottom half, so every column has half its cells shaded.' : 'This column already has half its cells shaded.') });
    rooms.forEach((cells, g) => {
      if (clues[g] >= 0) cons.push({ cells, min: clues[g], max: clues[g], at: cells[0], why: (v) => (v === YES ? `This room needs ${clues[g]} shaded cells.` : `This room already has its ${clues[g]} shaded cells.`) });
      else cons.push({ cells, min: 1, max: cells.length, why: () => 'Every room needs at least one shaded cell.' });
    });
    // The shaded cells of a room can still form one block.
    function roomOk(s, cells) {
      const inRoom = new Set(cells);
      const yes = cells.filter((k) => s[k] === YES);
      if (!yes.length) return true;
      const seen = new Set([yes[0]]);
      const stack = [yes[0]];
      while (stack.length) {
        for (const j of PuzzleShell.sides(R, C, stack.pop())) if (inRoom.has(j) && !seen.has(j) && s[j] !== NO) { seen.add(j); stack.push(j); }
      }
      const cut = yes.find((k) => !seen.has(k));
      return cut === undefined || Binary.fail('the shaded cells at @ and @ can no longer connect inside their room', yes[0], cut);
    }
    function check(s, done) {
      if (!rooms.every((cells) => roomOk(s, cells))) return false;
      if (!done) return true;
      const after = fall(R, C, Uint8Array.from(s, (v) => (v === YES ? 1 : 0)));
      return after.every((v, k) => v === (Math.floor(k / C) >= R / 2 ? 1 : 0)) || Binary.fail('the stones do not fill the bottom half when they fall');
    }
    return { N, cons, check };
  }

  // Lift each stone at random, from the top stones down, keeping stones
  // apart. Returns the stone id per cell and the lifted stones, or null.
  function liftStones(R, C, stones) {
    const pos = new Int32Array(R * C).fill(-1);
    const placed = [];
    const touches = (k) => pos[k] >= 0 || PuzzleShell.sides(R, C, k).some((j) => pos[j] >= 0);
    stones.sort((a, b) => Math.min(...a) - Math.min(...b));
    for (const cells of stones) {
      const top = Math.min(...cells.map((k) => Math.floor(k / C)));
      const lifts = PuzzleShell.shuffle(Array.from({ length: top + 1 }, (_, i) => i));
      const h = lifts.find((x) => !cells.some((k) => touches(k - x * C)));
      if (h === undefined) return null;
      const moved = cells.map((k) => k - h * C);
      moved.forEach((k) => { pos[k] = placed.length; });
      placed.push(moved);
    }
    return { pos, placed };
  }

  // Rooms grow around the stones.
  function growRooms(R, C, pos) {
    const N = R * C;
    const room = Int32Array.from(pos);
    for (let open = room.filter((x) => x < 0).length, guard = 0; open > 0 && guard < N * 4; guard++) {
      for (const k of PuzzleShell.shuffle([...new Array(N).keys()])) {
        if (room[k] >= 0) continue;
        const near = PuzzleShell.sides(R, C, k).filter((j) => room[j] >= 0).map((j) => room[j]);
        if (!near.length) continue;
        room[k] = near[Math.floor(Math.random() * near.length)];
        open--;
      }
    }
    return room;
  }

  // Drop room numbers the answer does not need.
  function dropClues(p, deadline) {
    const shown = p.clues.slice();
    for (const g of PuzzleShell.shuffle([...p.clues.keys()])) {
      const keep = p.clues[g];
      p.clues[g] = -1;
      if (!Binary.isUnique(model(p))) p.clues[g] = keep;
      if (Date.now() > deadline + 3000) break;
    }
    PuzzleShell.addClues(p.clues, shown);
  }

  function generate(half) {
    const R = 2 * half, C = 2 * half;
    const deadline = PuzzleShell.makeUntil(8000);
    while (Date.now() < deadline) {
      // Stones tile the bottom half; then each is lifted at random.
      const tiles = Pieces.randomTiling(half, C, () => 1 + Math.floor(Math.random() * 4));
      if (!tiles) continue;
      const lifted = liftStones(R, C, tiles.map((cells) => cells.map((k) => k + half * C)));
      if (!lifted) continue;
      const { pos, placed } = lifted;
      const shaded = Uint8Array.from(pos, (v) => (v >= 0 ? 1 : 0));
      const after = fall(R, C, shaded);
      if (!after.every((v, k) => v === (Math.floor(k / C) >= half ? 1 : 0))) continue;
      const room = growRooms(R, C, pos);
      const sol = Uint8Array.from(shaded, (v) => (v ? YES : NO));
      const p = { R, C, room, clues: Int8Array.from(placed, (cells) => cells.length) };
      if (!Binary.isUnique(model(p))) continue;
      dropClues(p, deadline);
      p.solution = sol;
      return p;
    }
    return null;
  }

  Binary.startGame({
    id: 'stostone',
    name: 'Stostone',
    rules: 'Shade some cells in every outlined room: at least one, and the shaded cells of a room form one block, a ' +
      'stone. A number tells how many cells its room has shaded. Cells next to each other across a room border are never ' +
      'both shaded. When all stones fall straight down, they fill exactly the bottom half of the grid.',
    controls: 'Click a cell to shade it, click again to mark it white. Right click cycles the other way.',
    size: { min: 2, max: 3, def: 3, text: (h) => `${2 * h}×${2 * h}` },
    solvedText: 'All stones landed — nicely done.',
    generate,
    encode: Binary.encodeRoomClues,
    decode(d) {
      const R = d?.r, C = d?.c;
      if (![R, C].every((x) => Number.isInteger(x) && x >= 2 && x <= 20) || R % 2) throw new Error('Invalid board size');
      if (typeof d.g !== 'string' || d.g.length !== 2 * R * C) throw new Error('Invalid rooms');
      const room = Int32Array.from({ length: R * C }, (_, k) => Number.parseInt(d.g.slice(2 * k, 2 * k + 2), 36));
      const clues = Int8Array.from(String(d.n).split(','), Number);
      if (room.some((v) => !(v >= 0 && v < clues.length))) throw new Error('Invalid rooms');
      return { R, C, room, clues };
    },
    model,
    draw: Binary.drawRoomClues,
    noun: 'shaded cell', noNoun: 'white cell',
    className: 'pz-regions ck-board',
  });
})();
