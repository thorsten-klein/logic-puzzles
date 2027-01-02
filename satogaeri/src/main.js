// Satogaeri (Coming Home). Move the circles across or down so each room
// ends up with exactly one circle. A number tells how many cells its
// circle moves (0 = it stays); circles without a number may move any
// distance or stay. Circles never cross or pass over each other's tracks.
// Built on the shared Moves engine.

(() => {
  function partial(p, ends, done) {
    const cnt = new Int32Array(p.rooms);
    for (const e of ends) if (e >= 0 && ++cnt[p.room[e]] > 1) return false;
    if (done) for (let g = 0; g < p.rooms; g++) if (cnt[g] !== 1) return false;
    return true;
  }

  // Hint rules: each room gets exactly one circle.
  function deduce(p, ways, api) {
    const roomName = (g) => `the room at ${PuzzleShell.cellName(p.room.indexOf(g), p.C)}`;
    for (let g = 0; g < p.rooms; g++) {
      const can = [...ways.keys()].filter((i) => ways[i].some((w) => p.room[w.end] === g));
      if (!can.length) return api.bad(`Now no circle can reach ${roomName(g)}.`);
      // The only circle that can reach a room must end in it.
      // (It rests on every circle that could reach the room at the start.)
      const rivals = p.pieces.map((_, i) => i).filter((i) => i !== can[0] && Moves.options(p, i).some((w) => p.room[w.end] === g));
      if (can.length === 1 && api.strike(can[0], (w) => p.room[w.end] !== g, `it is the only circle that can reach ${roomName(g)}.`, rivals)) return true;
      // A circle that surely ends in this room keeps the others out.
      const sure = can.find((i) => ways[i].every((w) => p.room[w.end] === g));
      if (sure === undefined) continue;
      for (const j of can) {
        if (j !== sure && api.strike(j, (w) => p.room[w.end] === g, `${api.at(sure)} ends in ${roomName(g)}, and a room holds one circle.`, [sure])) return true;
      }
    }
    return false;
  }

  function isUnique(p) {
    const r = Moves.solve(p, partial, 2, 20000);
    return r.solutions.length === 1 && !r.capped;
  }

  // Hide the numbers that the answer does not need.
  function hideNumbers(p, deadline) {
    const { pieces } = p;
    const shown = pieces.map((x) => x.num);
    for (const i of PuzzleShell.shuffle([...pieces.keys()])) {
      const keep = pieces[i].num;
      pieces[i].num = -1;
      if (!isUnique(p)) pieces[i].num = keep;
      if (Date.now() > deadline + 3000) break;
    }
    PuzzleShell.giveBack(pieces.flatMap((x, i) => (x.num === shown[i] ? [] : [() => { x.num = shown[i]; }])));
  }

  function generate(n) {
    const deadline = PuzzleShell.makeUntil(8000);
    while (Date.now() < deadline) {
      const N = n * n;
      const seeds = PuzzleShell.shuffle([...new Array(N).keys()]).slice(0, Math.round(N / 5));
      const room = PuzzleShell.growRegions(n, n, seeds.map((k) => [k]));
      const rooms = Math.max(...room) + 1;
      const cells = [];
      room.forEach((g, k) => { cells[g] ??= []; cells[g].push(k); });
      const used = new Uint8Array(N);
      const ends = cells.map((list) => list[Math.floor(Math.random() * list.length)]);
      ends.forEach((k) => { used[k] = 1; });
      const tracks = Moves.placeTracks(n, used, ends, 0.2);
      if (!tracks) continue;
      const pieces = tracks.map(({ k, d }) => ({ k, num: d }));
      const p = { R: n, C: n, pieces, room, rooms };
      if (!isUnique(p)) continue;
      hideNumbers(p, deadline);
      p.solution = Moves.solve(p, partial, 1).solutions[0];
      // At least one circle must move.
      if (p.solution.every((e, i) => e === pieces[i].k)) continue;
      return p;
    }
    return null;
  }

  Moves.startGame({
    id: 'satogaeri',
    name: 'Satogaeri',
    rules: 'Move the circles across or down so that each outlined room ends up with exactly one circle. A number tells ' +
      'how many cells its circle moves (0 means it stays). Circles without a number may move any distance or stay. ' +
      'Circles never cross, pass or land on another circle\'s track.',
    size: { min: 4, max: 12, def: 6 },
    solvedText: 'Everyone made it home — nicely done.',
    generate,
    encodeExtra: (p) => Array.from(p.room, (v) => v.toString(36).padStart(2, '0')).join(''),
    decodeExtra(p, x) {
      if (typeof x !== 'string' || x.length !== 2 * p.R * p.C) throw new Error('Invalid rooms');
      p.room = Int32Array.from({ length: p.R * p.C }, (_, k) => Number.parseInt(x.slice(2 * k, 2 * k + 2), 36));
      p.rooms = Math.max(...p.room) + 1;
    },
    partial,
    noun: 'circle',
    deduce,
    pieceText: (p, i) => (p.pieces[i].num >= 0 ? String(p.pieces[i].num) : ''),
  });
})();
