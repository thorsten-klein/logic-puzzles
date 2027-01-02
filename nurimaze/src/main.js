// Nurimaze. Shade whole rooms. Cells with S, G, circles or triangles stay
// white. All white cells connect and never form a loop, so there is one
// way from S to G. That way passes every circle and no triangle. No 2×2
// block is all one colour. Built on the shared Binary game page.
// p.room per cell; p.mark: 0 none, 1 S, 2 G, 3 circle, 4 triangle.

(() => {
  const { UNKNOWN, YES, NO } = Binary;

  // Breadth-first search from start over cells where ok(j): the previous
  // cell of each reached cell (-1 at start, -2 not reached), and the order.
  function search(N, nb, ok, start) {
    const prev = new Int32Array(N).fill(-2);
    prev[start] = -1;
    const queue = [start];
    for (const cur of queue) for (const j of nb(cur)) if (ok(j) && prev[j] === -2) { prev[j] = cur; queue.push(j); }
    return { prev, queue };
  }

  // The last cell the search reaches.
  const farthest = (N, nb, ok, start) => search(N, nb, ok, start).queue.at(-1);

  // The shortest way from start to goal, goal first; null if none.
  function wayFrom(N, nb, ok, start, goal) {
    const { prev } = search(N, nb, ok, start);
    if (prev[goal] === -2) return null;
    const way = [];
    for (let x = goal; x !== -1; x = prev[x]) way.push(x);
    return way;
  }

  function model(p) {
    const { R, C, room, mark } = p;
    const N = R * C;
    const rooms = [];
    room.forEach((g, k) => { rooms[g] ??= []; rooms[g].push(k); });
    const nb = (k) => {
      const r = Math.floor(k / C), c = k % C, out = [];
      if (r > 0) out.push(k - C);
      if (r < R - 1) out.push(k + C);
      if (c > 0) out.push(k - 1);
      if (c < C - 1) out.push(k + 1);
      return out;
    };
    const cons = [];
    for (let r = 0; r < R - 1; r++) for (let c = 0; c < C - 1; c++) {
      cons.push({ cells: [r * C + c, r * C + c + 1, (r + 1) * C + c, (r + 1) * C + c + 1], min: 1, max: 3,
        why: (v) => (v === YES ? 'No 2×2 block may be all white.' : 'No 2×2 block may be all shaded.') });
    }
    for (let k = 0; k < N; k++) if (mark[k]) cons.push({ cells: [k], min: 0, max: 0, why: () => 'Marked cells stay white.' });
    const start = mark.indexOf(1), goal = mark.indexOf(2);
    function propagate(s, log) {
      for (const cells of rooms) {
        const known = cells.find((k) => s[k] !== UNKNOWN);
        if (known === undefined) continue;
        const v = s[known];
        if (cells.some((k) => s[k] !== UNKNOWN && s[k] !== v)) return Binary.fail('the room at @ is partly shaded and partly white', cells[0]);
        const open = cells.filter((k) => s[k] === UNKNOWN);
        if (!open.length) continue;
        open.forEach((k) => { s[k] = v; });
        if (log) log.push({ cells: open, v, reason: 'A room is shaded or white as a whole.' });
        return open.length;
      }
      return 0;
    }
    // White cells never form a loop.
    function noLoop(s) {
      const parent = Int32Array.from({ length: N }, (_, i) => i);
      const find = (x) => { while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; } return x; };
      for (let k = 0; k < N; k++) {
        if (s[k] !== NO) continue;
        for (const j of nb(k)) {
          if (j < k || s[j] !== NO) continue;
          const a = find(k), b = find(j);
          if (a === b) return Binary.fail('the white cells form a loop at @', k);
          parent[a] = b;
        }
      }
      return true;
    }
    // The way from S to G: every circle on it, no triangle.
    function wayOk(s) {
      const way = wayFrom(N, nb, (j) => s[j] === NO, start, goal);
      if (!way) return false;
      const onWay = new Set(way);
      for (let k = 0; k < N; k++) {
        if (mark[k] === 3 && !onWay.has(k)) return false;
        if (mark[k] === 4 && onWay.has(k)) return false;
      }
      return true;
    }
    function check(s, done) {
      if (!noLoop(s) || !Binary.canConnect(R, C, s, NO)) return false;
      return !done || wayOk(s) || Binary.fail('the way from S to G misses a circle or passes a triangle');
    }
    return { N, cons, propagate, check };
  }

  // S and G at the ends of the way, circles on it, triangles elsewhere.
  function marksFor(N, way, whites) {
    const mark = new Uint8Array(N);
    mark[way.at(-1)] = 1;
    mark[way[0]] = 2;
    for (const k of way) if (!mark[k]) mark[k] = 3;
    for (const k of whites) if (!mark[k]) mark[k] = 4;
    return mark;
  }

  // Drop circles and triangles the answer does not need.
  function dropMarks(p, deadline) {
    const { mark } = p;
    const shown = mark.slice();
    for (const k of PuzzleShell.shuffle([...mark.keys()])) {
      if (mark[k] !== 3 && mark[k] !== 4) continue;
      const keep = mark[k];
      mark[k] = 0;
      if (!Binary.isUnique(model(p))) mark[k] = keep;
      if (Date.now() > deadline + 3000) break;
    }
    PuzzleShell.addClues(mark, shown);
  }

  function generate(n) {
    const deadline = PuzzleShell.makeUntil(8000);
    while (Date.now() < deadline) {
      const R = n, C = n, N = R * C;
      const seeds = PuzzleShell.shuffle([...new Array(N).keys()]).slice(0, Math.round(N / 3));
      const room = PuzzleShell.growRegions(R, C, seeds.map((k) => [k]));
      const base = { R, C, room, mark: new Uint8Array(N) };
      const fill = Binary.randomFill({ ...model(base), check: (s, done) => model(base).check(s, false) }, 0.4, 10);
      if (!fill) continue;
      const whites = [...new Array(N).keys()].filter((k) => fill[k] === NO);
      if (whites.length < 6) continue;
      const start = whites[Math.floor(Math.random() * whites.length)];
      // Farthest white cell from S becomes G.
      const nb = (k) => PuzzleShell.sides(R, C, k);
      const goal = farthest(N, nb, (j) => fill[j] === NO, start);
      const way = wayFrom(N, nb, (j) => fill[j] === NO, start, goal);
      if (way.length < 4) continue;
      const p = { R, C, room, mark: marksFor(N, way, whites) };
      if (!Binary.isUnique(model(p))) continue;
      dropMarks(p, deadline);
      p.solution = fill;
      return p;
    }
    return null;
  }

  Binary.startGame({
    id: 'nurimaze',
    name: 'Nurimaze',
    rules: 'Shade whole rooms: each outlined room is either all shaded or all white. Cells with S, G, circles or ' +
      'triangles stay white. All white cells connect and never form a loop, so there is exactly one way from S to G. ' +
      'That way passes every circle and no triangle. No 2×2 block is all one colour.',
    controls: 'Click a cell to shade it, click again to mark it white. Right click cycles the other way.',
    size: { min: 5, max: 7, def: 6 },
    solvedText: 'Out of the maze — nicely done.',
    generate,
    encode: (p) => ({ r: p.R, c: p.C, g: Array.from(p.room, (v) => v.toString(36).padStart(2, '0')).join(''), m: Array.from(p.mark).join('') }),
    decode(d) {
      const R = d?.r, C = d?.c;
      if (![R, C].every((x) => Number.isInteger(x) && x >= 2 && x <= 20)) throw new Error('Invalid board size');
      if (typeof d.g !== 'string' || d.g.length !== 2 * R * C) throw new Error('Invalid rooms');
      if (typeof d.m !== 'string' || d.m.length !== R * C || !/^[0-4]+$/.test(d.m)) throw new Error('Invalid marks');
      const room = Int32Array.from({ length: R * C }, (_, k) => Number.parseInt(d.g.slice(2 * k, 2 * k + 2), 36));
      return { R, C, room, mark: Uint8Array.from(d.m, Number) };
    },
    model,
    fixed: (p, k) => (p.mark[k] ? NO : 0),
    draw(p, k, el) {
      PuzzleShell.regionBorders(el, k, p.room, p.R, p.C);
      const m = p.mark[k];
      if (m === 1 || m === 2) { el.classList.add('nm2-letter'); el.textContent = m === 1 ? 'S' : 'G'; }
      if (m === 3) el.append(PuzzleShell.figure(2));
      if (m === 4) el.append(PuzzleShell.figure(3));
    },
    noun: 'shaded cell', noNoun: 'white cell',
    className: 'pz-regions nz-board',
  });
})();
