// Heyablock. Shade cells in a grid of rooms. Each room has at least one
// shaded cell, and its shaded cells form one connected block. Numbers
// tell how many shaded cells a room has. Shaded cells of different rooms
// never touch by a side. White cells stay connected, and no straight
// white line crosses two room borders. Built on the shared Binary page.

(() => {
  const { YES, NO } = Binary;

  function model(p) {
    const { R, C, room, clues } = p;
    const rooms = Binary.buildRoomsMap(R, C, room);
    const cons = Binary.roomClueConstraints(rooms, clues);
    for (const [, cells] of rooms) cons.push({ cells, min: 1, max: cells.length, why: () => 'Every room has at least one shaded cell.' });
    for (let k = 0; k < R * C; k++) {
      const r = Math.floor(k / C), c = k % C;
      const why = () => 'Shaded cells of different rooms may not touch by a side.';
      if (c < C - 1 && room[k] !== room[k + 1]) cons.push({ cells: [k, k + 1], min: 0, max: 1, why });
      if (r < R - 1 && room[k] !== room[k + C]) cons.push({ cells: [k, k + C], min: 0, max: 1, why });
    }
    cons.push(...Binary.whiteBorderConstraints(R, C, room));
    // Shaded cells of a room must stay joinable inside the room.
    // Cells of the room set reached from start through cells not white.
    function reachInRoom(s, set, start) {
      const seen = new Set([start]);
      const stack = [start];
      while (stack.length) {
        for (const j of PuzzleShell.sides(R, C, stack.pop())) {
          if (set.has(j) && !seen.has(j) && s[j] !== NO) { seen.add(j); stack.push(j); }
        }
      }
      return seen;
    }
    function roomBlocks(s) {
      for (const [, cells] of rooms) {
        const start = cells.find((k) => s[k] === YES);
        if (start === undefined) continue;
        const seen = reachInRoom(s, new Set(cells), start);
        const cut = cells.find((k) => s[k] === YES && !seen.has(k));
        if (cut !== undefined) return Binary.fail('the shaded cells at @ and @ can no longer connect inside their room', start, cut);
      }
      return true;
    }
    return { N: R * C, cons, check: (s) => Binary.openConnected(R, C, s) && roomBlocks(s) };
  }

  function tryOnce(n) {
    return Binary.generateRoomClues(n, model, 0.35);
  }

  Binary.startGame({
    id: 'heyablock',
    name: 'Heyablock',
    rules: 'Shade some cells. Every room has at least one shaded cell, and the shaded cells of a room form one connected block. ' +
      'A number tells how many shaded cells its room has. Shaded cells of different rooms never touch by a side. ' +
      'All white cells are connected. A straight line of white cells may not pass through more than two rooms.',
    controls: 'Click a cell to shade it, click again to mark it white. Right click cycles the other way.',
    size: { min: 4, max: 6, def: 6 },
    solvedText: 'Every block in place — nicely done.',
    generate(n) {
      const deadline = PuzzleShell.makeUntil(8000);
      while (Date.now() < deadline) { const p = tryOnce(n); if (p) return p; }
      return null;
    },
    encode: Binary.encodeRoomClues,
    decode: Binary.decodeRoomClues,
    model,
    draw: Binary.drawRoomClues,
    noun: 'shaded cell', noNoun: 'white cell',
    className: 'pz-regions hb-board',
  });
})();
