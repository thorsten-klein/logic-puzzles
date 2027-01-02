// Kaero. Move letters across or down so that each room ends up with all
// the letters of one kind (all A's in one room, all B's in another, and
// so on). Letters may stay. Tracks never cross, pass or land on another
// letter's track. Built on the shared Moves engine. Here a letter moves
// in one straight line.

(() => {
  const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

  // Ends so far (-1: open): one kind per room, one room per kind; at the
  // end every room has letters.
  function partial(p, ends, done) {
    const kindIn = new Map(), roomOf = new Map();
    for (let i = 0; i < ends.length; i++) {
      if (ends[i] < 0) continue;
      const g = p.room[ends[i]], l = p.pieces[i].label;
      if (kindIn.has(g) && kindIn.get(g) !== l) return false;
      if (roomOf.has(l) && roomOf.get(l) !== g) return false;
      kindIn.set(g, l);
      roomOf.set(l, g);
    }
    return !done || kindIn.size === p.rooms;
  }

  const roomName = (p, g) => `the room at ${PuzzleShell.cellName(p.room.indexOf(g), p.C)}`;
  const reach = (p, w) => new Set(w.map((x) => p.room[x.end]));
  const kinds = (p) => [...new Set(p.pieces.map((q) => q.label))];

  // Rooms that every letter of kind l can still reach.
  function sharedRooms(p, ways, mine) {
    const first = [...reach(p, ways[mine[0]])];
    return first.filter((g) => mine.every((i) => reach(p, ways[i]).has(g)));
  }

  // Letters of one kind end in one room: only rooms every one of them
  // can reach.
  function sameRoom(p, ways, api) {
    for (const l of kinds(p)) {
      const mine = [...ways.keys()].filter((i) => p.pieces[i].label === l);
      const both = sharedRooms(p, ways, mine), name = LETTERS[l - 1];
      if (!both.length) return api.bad(`Now the ${name}'s can not meet in one room.`);
      const why = `all ${name}'s end in one room, so only a room every ${name} can reach.`;
      for (const i of mine) if (api.strike(i, (w) => !both.includes(p.room[w.end]), why, mine.filter((j) => j !== i))) return true;
    }
    return false;
  }

  // A room only one kind can reach is theirs: all of them end there.
  function onlyKind(p, ways, api, g, can) {
    const ls = [...new Set(can.map((i) => p.pieces[i].label))];
    if (ls.length !== 1) return false;
    const mine = [...ways.keys()].filter((i) => p.pieces[i].label === ls[0]);
    const why = `only ${LETTERS[ls[0] - 1]}'s can reach ${roomName(p, g)}, so they all end there.`;
    return mine.some((i) => api.strike(i, (w) => p.room[w.end] !== g, why, can));
  }

  // A kind sure in a room keeps the other kinds out.
  function keepOut(p, ways, api, g, can) {
    const sure = can.find((i) => ways[i].every((w) => p.room[w.end] === g));
    if (sure === undefined) return false;
    const why = `${api.at(sure)} ends in ${roomName(p, g)}, and a room holds one kind of letter.`;
    return can.some((j) => p.pieces[j].label !== p.pieces[sure].label && api.strike(j, (w) => p.room[w.end] === g, why, [sure]));
  }

  // Each room gets one kind of letter.
  function roomRules(p, ways, api) {
    for (let g = 0; g < p.rooms; g++) {
      const can = [...ways.keys()].filter((i) => ways[i].some((w) => p.room[w.end] === g));
      if (!can.length) return api.bad(`Now no letter can reach ${roomName(p, g)}.`);
      if (onlyKind(p, ways, api, g, can) || keepOut(p, ways, api, g, can)) return true;
    }
    return false;
  }

  const deduce = (p, ways, api) => sameRoom(p, ways, api) || roomRules(p, ways, api);

  const solve2 = (p) => Moves.solve(p, partial, 2, 20000);

  // Distance of piece i in answer `ends`.
  const dist = (p, ends, i) => {
    const a = p.pieces[i].k, b = ends[i];
    return Math.abs(Math.floor(a / p.C) - Math.floor(b / p.C)) + Math.abs((a % p.C) - (b % p.C));
  };

  // Shows distances where another answer differs, until the answer is the
  // only one; then hides the ones it does not need.
  function makeUnique(p, ends) {
    for (;;) {
      const r = solve2(p);
      if (r.capped) return false;
      if (r.solutions.length === 1) break;
      const alt = r.solutions.find((x) => x.some((e, i) => e !== ends[i]));
      const i = PuzzleShell.shuffle([...ends.keys()]).find((j) => alt[j] !== ends[j] && p.pieces[j].num < 0);
      if (i === undefined) return false;
      p.pieces[i].num = dist(p, ends, i);
    }
    for (const i of PuzzleShell.shuffle([...p.pieces.keys()])) {
      const keep = p.pieces[i].num;
      if (keep < 0) continue;
      p.pieces[i].num = -1;
      const r = solve2(p);
      if (r.capped || r.solutions.length !== 1) p.pieces[i].num = keep;
    }
    PuzzleShell.giveBack(p.pieces.flatMap((x, i) => (x.num < 0 ? [() => { x.num = dist(p, ends, i); }] : [])));
    return true;
  }

  // Rooms, a kind per room, 1 to 3 letters of it ending there.
  function generate(n) {
    const deadline = PuzzleShell.makeUntil(8000);
    while (Date.now() < deadline) {
      const N = n * n;
      const seeds = PuzzleShell.shuffle([...new Array(N).keys()]).slice(0, Math.round(N / 6));
      const room = PuzzleShell.growRegions(n, n, seeds.map((k) => [k]));
      const rooms = Math.max(...room) + 1;
      const cells = [];
      room.forEach((g, k) => { cells[g] ??= []; cells[g].push(k); });
      const ends = cells.flatMap((list) => PuzzleShell.shuffle(list.slice()).slice(0, 1 + Math.floor(Math.random() * Math.min(3, list.length))));
      const used = new Uint8Array(N);
      ends.forEach((k) => { used[k] = 1; });
      const tracks = Moves.placeTracks(n, used, ends, 0.1);
      if (!tracks || tracks.every(({ d }) => !d)) continue;
      const pieces = tracks.map(({ k }, i) => ({ k, num: -1, label: room[ends[i]] + 1 }));
      const p = { R: n, C: n, pieces, room, rooms };
      if (!makeUnique(p, Int32Array.from(ends))) continue;
      p.solution = Moves.solve(p, partial, 1).solutions[0];
      return p;
    }
    return null;
  }

  Moves.startGame({
    id: 'kaero',
    name: 'Kaero',
    rules: 'Move letters across or down so that each outlined room ends up holding all the letters of one kind: all A\'s ' +
      'in one room, all B\'s in another, and so on. Letters may stay. Here a letter moves in one straight line; a small ' +
      'number after a letter tells how many cells it moves (0: it stays). ' +
      'Letters never cross, pass or land on another letter\'s track.',
    size: { min: 4, max: 8, def: 5 },
    solvedText: 'Everyone is home — nicely done.',
    generate,
    encodeExtra: (p) => Array.from(p.room, (v) => v.toString(36).padStart(2, '0')).join(''),
    decodeExtra(p, x) {
      if (typeof x !== 'string' || x.length !== 2 * p.R * p.C) throw new Error('Invalid rooms');
      p.room = Int32Array.from({ length: p.R * p.C }, (_, k) => Number.parseInt(x.slice(2 * k, 2 * k + 2), 36));
      p.rooms = Math.max(...p.room) + 1;
      if (p.pieces.some((q) => !(q.label >= 1 && q.label <= LETTERS.length))) throw new Error('Invalid letters');
    },
    partial,
    noun: 'letter',
    deduce,
    // The distance as small digits: C₂ ("C0" would read like "CO").
    pieceText: (p, i) => LETTERS[p.pieces[i].label - 1] + (p.pieces[i].num >= 0 ? [...String(p.pieces[i].num)].map((d) => '₀₁₂₃₄₅₆₇₈₉'[d]).join('') : ''),
  });
})();
