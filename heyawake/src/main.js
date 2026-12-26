// Heyawake. Shade cells in a grid of rooms. Numbers tell how many
// shaded cells a room has. Shaded cells never touch by a side, white
// cells stay connected, and no straight white line crosses two room
// borders. Built on the shared Binary game page.
// Special rule (p.sym, "Ayeheya"): the shaded cells of each room are
// point symmetric about the room's centre. Rooms are rectangles.

(() => {
  // Each cell and its mirror through the centre of its room: the two
  // are both shaded or both white (weights 1 and -1, sum 0).
  function mirrorConstraints(R, C, rooms) {
    const cons = [];
    const why = () => 'The shading of a room is point symmetric. This cell mirrors a cell through the room centre.';
    const whyTouch = () => 'These cells mirror each other in their room and touch. Both shaded would touch, so both stay white.';
    for (const cells of rooms.values()) {
      const rows = cells.map((k) => Math.floor(k / C)), cols = cells.map((k) => k % C);
      const sumR = Math.min(...rows) + Math.max(...rows), sumC = Math.min(...cols) + Math.max(...cols);
      for (const k of cells) {
        const j = (sumR - Math.floor(k / C)) * C + (sumC - (k % C));
        if (j <= k) continue;
        // A cell next to its own mirror: shading both would make them touch.
        const touch = j === k + C || (j === k + 1 && j % C !== 0);
        if (touch) cons.push({ cells: [k, j], min: 0, max: 0, why: whyTouch });
        else cons.push({ cells: [k, j], w: [1, -1], min: 0, max: 0, why });
      }
    }
    return cons;
  }

  function model(p) {
    const { R, C, room, clues } = p;
    const rooms = Binary.buildRoomsMap(R, C, room);
    const cons = Binary.roomClueConstraints(rooms, clues);
    cons.push(...Binary.noTouchConstraints(R, C), ...Binary.whiteBorderConstraints(R, C, room));
    if (p.sym) cons.push(...mirrorConstraints(R, C, rooms));
    return { N: R * C, cons, check: (s) => Binary.openConnected(R, C, s) };
  }

  function tryOnce(n, sym) {
    // Symmetric rooms hit dead ends often: back up instead of starting over.
    return sym ? Binary.generateRoomClues(n, model, 0.3, { sym: true }, 300) : Binary.generateRoomClues(n, model, 0.3);
  }

  Binary.startGame({
    id: 'heyawake',
    name: 'Heyawake',
    rules: 'Shade some cells. A number tells how many shaded cells its room has. Shaded cells must never touch by a side. ' +
      'All white cells are connected. A straight line of white cells may not pass through more than two rooms.',
    controls: 'Click a cell to shade it, click again to mark it white. Right click cycles the other way.',
    size: { min: 5, max: 10, def: 7 },
    solvedText: 'Every room checks out — nicely done.',
    options: [{ id: 'sym', label: 'Special rule: each room is shaded point symmetric', def: false }],
    ruleNotes: (p) => (p.sym ? ['The shaded cells of each room are point symmetric about its centre (Ayeheya).'] : []),
    generate(n, opts = {}) {
      const deadline = PuzzleShell.makeUntil(8000);
      while (Date.now() < deadline) { const p = tryOnce(n, opts.sym); if (p) return p; }
      return null;
    },
    encode: (p) => (p.sym ? { ...Binary.encodeRoomClues(p), y: 1 } : Binary.encodeRoomClues(p)),
    decode(d) {
      const p = Binary.decodeRoomClues(d);
      if (d.y === 1) p.sym = true;
      return p;
    },
    model,
    draw: Binary.drawRoomClues,
    noun: 'shaded cell', noNoun: 'white cell',
    className: 'pz-regions hw-board',
  });
})();
