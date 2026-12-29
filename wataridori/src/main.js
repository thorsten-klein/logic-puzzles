// Wataridori. Join the circles in pairs with lines through cell centres.
// Equal numbers may pair, and an empty circle may pair with any circle.
// A number tells how many rooms its line passes through. A line enters
// each room at most once. Lines never cross or share a cell; cells may
// stay empty. Built on the shared Links engine.
// p.room per cell; p.circle: -1 none, 0 empty circle, v > 0 number.

(() => {
  const { LINE } = Loop;

  function model(p) {
    const { R, C, room, circle } = p;
    const g = Loop.grid(R, C);
    const step = [-C, C, -1, 1];
    // Walk from end k: rooms passed in order, and where it stops.
    const walk = (s, k) => {
      const rooms = [room[k]];
      let x = k, from = -1;
      for (let guard = 0; guard < R * C; guard++) {
        const d = [0, 1, 2, 3].find((q) => q !== from && g.cellEdges[x][q] >= 0 && s[g.cellEdges[x][q]] === LINE);
        if (d === undefined) break;
        x += step[d];
        from = d ^ 1;
        if (room[x] !== rooms.at(-1)) rooms.push(room[x]);
      }
      return { rooms, end: x };
    };
    function rule(s, log) {
      for (let k = 0; k < R * C; k++) {
        if (circle[k] < 0) continue;
        const w = walk(s, k);
        if (new Set(w.rooms).size !== w.rooms.length) return Loop.broken(log, 'the line from this circle enters a room twice', k);
        const v = circle[k];
        if (v > 0 && w.rooms.length > v) return Loop.broken(log, `the line from this circle passes through more than ${v} rooms`, k);
        const done = w.end !== k && circle[w.end] >= 0;
        if (done && v > 0 && w.rooms.length !== v) return Loop.broken(log, `the line from this circle passes through ${w.rooms.length} rooms, not ${v}`, k);
      }
      return 0;
    }
    return { g, label: circle, fill: false, rule };
  }

  // Rooms a path passes, in order (a room once per visit).
  const roomSeq = (path, room) => path.map((k) => room[k]).filter((r, i, a) => i === 0 || r !== a[i - 1]);

  // Circles at both ends of each line (its room count) and the edge
  // states of the lines.
  function drawLines(n, lines, room) {
    const circle = new Int8Array(n * n).fill(-1);
    const g = Loop.grid(n, n);
    const state = new Uint8Array(g.E).fill(2);
    const edgeOf = new Map();
    for (let e = 0; e < g.E; e++) edgeOf.set(g.ends[e].join(','), e);
    for (const path of lines) {
      const count = roomSeq(path, room).length;
      circle[path[0]] = count;
      circle[path.at(-1)] = count;
      for (let i = 0; i + 1 < path.length; i++) state[edgeOf.get([path[i], path[i + 1]].sort((a, b) => a - b).join(','))] = LINE;
    }
    return { circle, state };
  }

  // Every line may enter a room only once.
  const roomsOk = (lines, room) => lines.every((path) => { const seq = roomSeq(path, room); return new Set(seq).size === seq.length; });

  // How many edges logic leaves open with these rooms.
  function openEdges(n, lines, room) {
    if (!roomsOk(lines, room)) return Infinity;
    const p = { R: n, C: n, room, circle: drawLines(n, lines, room).circle };
    const s = Links.logicSolve(model(p));
    return s ? s.filter((v) => !v).length : Infinity;
  }

  // A small change of the rooms: a room is split, or a cell goes to the
  // room next to it.
  function changed(n, room) {
    const N = n * n, count = Math.max(...room) + 1;
    if (Math.random() >= 0.3) return PuzzleShell.moveCell(n, n, room, Math.floor(Math.random() * N));
    const next = room.slice(), id = room[Math.floor(Math.random() * N)];
    return count < N / 3 && PuzzleShell.splitRegion(n, n, next, id, count) ? next : null;
  }

  // Rooms for the lines, so that logic alone finds them.
  function roomsFor(n, lines, until) {
    const seeds = PuzzleShell.shuffle([...new Array(n * n).keys()]).slice(0, Math.round((n * n) / 5));
    const room = PuzzleShell.growRegions(n, n, seeds.map((k) => [k]));
    return PuzzleShell.climb(room, (x) => changed(n, x), (x) => openEdges(n, lines, x), { tries: 600, until });
  }

  function generate(n) {
    const deadline = PuzzleShell.makeUntil(8000);
    const even = n % 2 ? n - 1 : n;
    const remap = (k) => Math.floor(k / even) * n + (k % even);
    while (Date.now() < deadline) {
      // Short paths from a random tour on the even part of the grid. All
      // stay: with gaps, logic alone hardly ever finds the lines.
      const lines = Links.randomPaths(even, 3, 5).paths.map((path) => path.map(remap));
      const room = roomsFor(n, lines, deadline);
      if (!room) continue;
      const { circle, state } = drawLines(n, lines, room);
      const p = { R: n, C: n, room, circle };
      const unique = () => Links.unique(model(p));
      if (!unique()) continue;
      PuzzleShell.dropGivens(circle, unique, { keep: (k) => circle[k] < 0, until: deadline + 3000 });
      p.solution = state;
      return p;
    }
    return null;
  }

  Links.startGame({
    id: 'wataridori',
    name: 'Wataridori',
    rules: 'Join the circles in pairs with lines through the centres of cells. Two equal numbers may pair, and an empty ' +
      'circle may pair with any circle. A number tells how many outlined rooms its line passes through, and a line enters ' +
      'each room at most once. Lines never cross or share a cell; cells may stay empty.',
    size: { min: 4, max: 6, def: 5 },
    solvedText: 'Every bird has flown home — nicely done.',
    generate,
    encode: (p) => ({ n: p.R, g: Array.from(p.room, (v) => v.toString(36).padStart(2, '0')).join(''), o: Array.from(p.circle, (v) => (v < 0 ? '.' : v.toString(36))).join('') }),
    decode(d) {
      const n = d?.n;
      if (!Number.isInteger(n) || n < 2 || n > 16) throw new Error('Invalid board size');
      if (typeof d.g !== 'string' || d.g.length !== 2 * n * n) throw new Error('Invalid rooms');
      if (typeof d.o !== 'string' || d.o.length !== n * n) throw new Error('Invalid circles');
      const room = Int32Array.from({ length: n * n }, (_, k) => Number.parseInt(d.g.slice(2 * k, 2 * k + 2), 36));
      return { R: n, C: n, room, circle: Int8Array.from(d.o, (ch) => (ch === '.' ? -1 : Number.parseInt(ch, 36))) };
    },
    model,
    drawCell: (p) => (svg, k, x, y, s) => {
      const NS = 'http://www.w3.org/2000/svg';
      const r = Math.floor(k / p.C), c = k % p.C;
      const wall = (x1, y1, x2, y2) => {
        const l = document.createElementNS(NS, 'line');
        l.setAttribute('x1', x1); l.setAttribute('y1', y1); l.setAttribute('x2', x2); l.setAttribute('y2', y2);
        l.setAttribute('class', 'dl-wall');
        svg.appendChild(l);
      };
      if (c < p.C - 1 && p.room[k + 1] !== p.room[k]) wall(x + s / 2, y - s / 2, x + s / 2, y + s / 2);
      if (r < p.R - 1 && p.room[k + p.C] !== p.room[k]) wall(x - s / 2, y + s / 2, x + s / 2, y + s / 2);
      if (p.circle[k] < 0) return;
      const o = document.createElementNS(NS, 'circle');
      o.setAttribute('cx', x); o.setAttribute('cy', y); o.setAttribute('r', s * 0.3);
      o.setAttribute('class', 'll-white');
      svg.appendChild(o);
      if (!p.circle[k]) return;
      const t = document.createElementNS(NS, 'text');
      t.setAttribute('x', x); t.setAttribute('y', y); t.setAttribute('font-size', s * 0.34);
      t.setAttribute('class', 'll-num');
      t.textContent = p.circle[k];
      svg.appendChild(t);
    },
  });
})();
