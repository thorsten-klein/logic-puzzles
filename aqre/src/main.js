// Aqre. Shade some cells. A number tells how many cells its room has
// shaded; rooms without a number may have any amount. All shaded cells
// connect. No row or column has four or more cells of the same colour in
// a row. Built on the shared Binary game page (YES = shaded).
// p.room: room per cell; p.clues: count per room (-1 = none).

(() => {
  const { YES } = Binary;

  function model(p) {
    const { R, C, room, clues } = p;
    const N = R * C;
    const rooms = [];
    room.forEach((g, k) => { rooms[g] ??= []; rooms[g].push(k); });
    const cons = [];
    // Any four in a line: 1 to 3 shaded.
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
      if (c + 3 < C) cons.push({ cells: [0, 1, 2, 3].map((i) => r * C + c + i), min: 1, max: 3, why: (v) => (v === YES ? 'Four white cells in a row are not allowed.' : 'Four shaded cells in a row are not allowed.') });
      if (r + 3 < R) cons.push({ cells: [0, 1, 2, 3].map((i) => (r + i) * C + c), min: 1, max: 3, why: (v) => (v === YES ? 'Four white cells in a column are not allowed.' : 'Four shaded cells in a column are not allowed.') });
    }
    rooms.forEach((cells, g) => {
      if (clues[g] >= 0) cons.push({ cells, min: clues[g], max: clues[g], at: cells[0], why: (v) => (v === YES ? `This room needs ${clues[g]} shaded cells.` : `This room already has its ${clues[g]} shaded cells.`) });
    });
    const check = (s) => Binary.canConnect(R, C, s, YES);
    return { N, cons, check };
  }

  // Clue per room: its number of shaded cells.
  function roomCounts(room, fill) {
    const clues = new Int8Array(Math.max(...room) + 1);
    fill.forEach((v, k) => { if (v === YES) clues[room[k]]++; });
    return clues;
  }

  // Rooms for a shading, so that logic alone finds it: starts with big
  // rooms and splits the room where most cells stay open. Null if that
  // takes too many rooms.
  function roomsFor(n, fill) {
    const N = n * n;
    const seeds = PuzzleShell.shuffle([...new Array(N).keys()]).slice(0, Math.round(N / 6));
    const room = PuzzleShell.growRegions(n, n, seeds.map((k) => [k]));
    for (let count = seeds.length; count <= N / 3; count++) {
      const p = { R: n, C: n, room, clues: roomCounts(room, fill) };
      const s = Binary.logicSolve(model(p));
      if (!s) return null;
      const open = new Int32Array(count);
      s.forEach((v, k) => { if (!v) open[room[k]]++; });
      const most = open.indexOf(Math.max(...open));
      if (!open[most]) return p;
      if (!PuzzleShell.splitRegion(n, n, room, most, count)) return null;
    }
    return null;
  }

  function generate(n) {
    const deadline = PuzzleShell.makeUntil(8000);
    const blank = { R: n, C: n, room: new Int32Array(n * n), clues: new Int8Array([-1]) };
    while (Date.now() < deadline) {
      const fill = Binary.randomFill(model(blank), 0.5, 10);
      const p = fill && roomsFor(n, fill);
      const unique = () => Binary.isUnique(model(p));
      if (!p || !unique()) continue;
      const shown = p.clues.slice();
      for (const g of PuzzleShell.shuffle([...p.clues.keys()])) {
        const keep = p.clues[g];
        p.clues[g] = -1;
        if (!unique()) p.clues[g] = keep;
        if (Date.now() > deadline + 3000) break;
      }
      PuzzleShell.addClues(p.clues, shown);
      p.solution = fill;
      return p;
    }
    return null;
  }

  Binary.startGame({
    id: 'aqre',
    name: 'Aqre',
    rules: 'Shade some cells. A number tells how many cells its outlined room has shaded; rooms without a number may have ' +
      'any amount. All shaded cells connect by their sides. No row or column may have four or more cells of the same ' +
      'colour in a row.',
    controls: 'Click a cell to shade it, click again to mark it white. Right click cycles the other way.',
    size: { min: 5, max: 6, def: 6 },
    solvedText: 'No long runs anywhere — nicely done.',
    generate,
    encode: Binary.encodeRoomClues,
    decode: Binary.decodeRoomClues,
    model,
    draw: Binary.drawRoomClues,
    noun: 'shaded cell', noNoun: 'white cell',
    className: 'pz-regions ck-board',
  });
})();
