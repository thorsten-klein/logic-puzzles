// Kuroshiro. Draw one loop through cell centres that passes every circle
// and goes straight through each circle. Between two circles that follow
// each other on the loop: if they have the same colour the loop does not
// turn; if their colours differ the loop turns exactly once.
// Built on the shared Loop engine. p.mark: 0 none, 1 white, 2 black.

(() => {
  const { LINE, CROSS } = Loop;

  function model(p) {
    const { R, C, mark } = p;
    const g = Loop.grid(R, C);
    const must = Uint8Array.from(mark, (m) => (m ? 1 : 0));
    const step = [-C, C, -1, 1];
    const linesAt = (s, x) => [0, 1, 2, 3].filter((d) => g.cellEdges[x][d] >= 0 && s[g.cellEdges[x][d]] === LINE);
    // Walk from circle k through side d: turns seen, and the circle reached.
    const walk = (s, k, d) => {
      let x = k + step[d], from = d ^ 1, turns = 0;
      for (let guard = 0; guard < R * C; guard++) {
        if (mark[x]) return { turns, end: x };
        const dirs = linesAt(s, x);
        if (dirs.length < 2) return { turns, end: -1, at: dirs.length === 1 ? x : -1, from };
        const out = dirs.find((e) => e !== from);
        if ((out >> 1) !== (from >> 1)) turns++;
        x += step[out];
        from = out ^ 1;
      }
      return { turns, end: -1, at: -1 };
    };
    const name = (k) => PuzzleShell.cellName(k, C);
    const UNKNOWN = 0;
    const edge = (x, d) => g.cellEdges[x][d];
    // Sets edge e to v with a reason. Returns 1, or -1 if it clashes.
    const put = (s, log, e, v, at, reason) => {
      if (e < 0 || (s[e] !== UNKNOWN && s[e] !== v)) return Loop.broken(log, mark[at] ? 'the loop can not go straight through this circle' : 'the loop can not go straight on at this cell', at);
      if (s[e] === v) return 0;
      s[e] = v;
      if (log) log.push({ edges: [e], v, reason, at });
      return 1;
    };
    // Puts each [e, v, at, reason] in turn. Returns edges set, or -1 on a
    // clash. With a log it stops after the first change.
    const putAll = (s, log, list) => {
      let set = 0;
      for (const [e, v, at, reason] of list) {
        const r = put(s, log, e, v, at, reason);
        if (r < 0) return -1;
        set += r;
        if (r && log) break;
      }
      return set;
    };
    // Straight through the circle.
    function straight(s, log, k) {
      const dirs = linesAt(s, k);
      if (dirs.length === 2 && (dirs[0] >> 1) !== (dirs[1] >> 1)) return Loop.broken(log, 'the loop turns on this circle', k);
      return putAll(s, log, dirs.map((d) => [edge(k, d ^ 1), LINE, k, `The loop goes straight through the circle at ${name(k)}.`]));
    }
    // A blocked side blocks its axis: the loop goes the other way.
    function axis(s, log, k) {
      const blocked = (e) => e < 0 || s[e] === CROSS;
      let set = 0;
      for (const d of [0, 2]) {
        const a = edge(k, d), b = edge(k, d + 1);
        if (!blocked(a) && !blocked(b)) continue;
        const list = [a, b].filter((e) => e >= 0).map((e) => [e, CROSS, k, `The loop goes straight through the circle at ${name(k)}, and one side of this line is blocked.`]);
        const r = putAll(s, log, list);
        if (r < 0) return -1;
        set += r;
        if (r && log) break;
      }
      return set;
    }
    // What is wrong with the turns on the way w from circle k, or ''.
    function wrongTurns(w, k) {
      if (w.end < 0) return w.turns > 1 ? 'the loop turns twice after this circle' : '';
      const need = mark[w.end] === mark[k] ? 0 : 1;
      return w.turns === need ? '' : `the loop turns ${w.turns} times between this circle and ${name(w.end)}, not ${need}`;
    }
    // Turns on the way to the next circle: none for the same colour, one
    // for the other. After one turn an open end goes straight on.
    function turns(s, log, k) {
      let set = 0;
      for (const d of linesAt(s, k)) {
        const w = walk(s, k, d);
        const wrong = wrongTurns(w, k);
        if (wrong) return Loop.broken(log, wrong, k);
        if (w.end >= 0 || w.turns !== 1 || w.at < 0) continue;
        const r = put(s, log, edge(w.at, w.from ^ 1), LINE, w.at, `From the circle at ${name(k)} the loop has turned once already. It can not turn again before the next circle, so it goes straight on.`);
        if (r < 0) return -1;
        set += r;
        if (r && log) break;
      }
      return set;
    }
    // Steps a person sees. Returns edges set, or -1 when a rule breaks.
    function rule(s, log) {
      let set = 0;
      for (let k = 0; k < R * C; k++) {
        if (!mark[k]) continue;
        for (const fn of [straight, axis, turns]) {
          const r = fn(s, log, k);
          if (r < 0) return -1;
          set += r;
          if (r && log) return set;
        }
      }
      return set;
    }
    return { g, must, rule };
  }

  // Loop cells in order, with turn flags.
  function walkLoop(n, loop) {
    const g = Loop.grid(n, n);
    const step = [-n, n, -1, 1];
    const linesAt = (x) => [0, 1, 2, 3].filter((d) => g.cellEdges[x][d] >= 0 && loop[g.cellEdges[x][d]] === LINE);
    let start = -1;
    for (let k = 0; k < n * n && start < 0; k++) if (linesAt(k).length === 2) start = k;
    const order = [];
    let x = start, from = -1;
    do {
      const dirs = linesAt(x);
      order.push({ k: x, turn: (dirs[0] >> 1) !== (dirs[1] >> 1) });
      const out = dirs.find((d) => d !== from);
      x += step[out];
      from = out ^ 1;
    } while (x !== start);
    return order;
  }

  // A loop on a half-size grid, scaled up by two: every straight run then
  // has a free cell between two turns.
  function scaledLoop(n) {
    const m = Math.floor((n + 1) / 2);
    const small = Loop.randomLoop(m, m, 0.5);
    if (!small) return null;
    const sg = Loop.grid(m, m), bg = Loop.grid(n, n);
    const off = [Math.floor(Math.random() * (n - 2 * m + 2)), Math.floor(Math.random() * (n - 2 * m + 2))];
    const edge = new Map();
    for (let e = 0; e < bg.E; e++) edge.set(bg.ends[e].join(','), e);
    const loop = new Uint8Array(bg.E).fill(CROSS);
    const big = (k) => (2 * Math.floor(k / m) + off[0]) * n + 2 * (k % m) + off[1];
    const key = (a, b) => [a, b].sort((x, y) => x - y).join(',');
    for (let e = 0; e < sg.E; e++) {
      if (small[e] !== LINE) continue;
      const [a, b] = sg.ends[e].map(big);
      const mid = (a + b) / 2;
      loop[edge.get(key(a, mid))] = LINE;
      loop[edge.get(key(mid, b))] = LINE;
    }
    return loop;
  }

  // Every straight run between two turns needs at least one circle.
  // False if a run is empty.
  function markRuns(ring, mark) {
    let run = [];
    const runs = [];
    for (const o of ring) {
      if (o.turn) { runs.push(run); run = []; } else run.push(o.k);
    }
    if (runs.some((cells) => !cells.length)) return false;
    for (const cells of runs) {
      for (const k of cells) if (Math.random() < 0.5) mark[k] = 1;
      if (!cells.some((k) => mark[k])) mark[cells[Math.floor(Math.random() * cells.length)]] = 1;
    }
    return true;
  }

  // Colours: same after no turn, different after one turn.
  function colourMarks(ring, mark) {
    let colour = 1, turns = 0;
    for (const o of ring) {
      if (o.turn) { turns++; continue; }
      if (!mark[o.k]) continue;
      if (turns % 2) colour = 3 - colour;
      mark[o.k] = colour;
      turns = 0;
    }
  }

  // Most turns between two circles that follow each other.
  function turnsBetween(ring, mark) {
    let t = 0, max = 0, seen = false;
    for (const o of ring.concat(ring)) {
      if (o.turn) { t++; continue; }
      if (!mark[o.k]) continue;
      if (seen) max = Math.max(max, t);
      seen = true;
      t = 0;
    }
    return max;
  }

  // Logic must solve it; a search only near the time limit.
  function isUnique(p, deadline) {
    if (Loop.solvedBy(Loop.logicSolve(model(p)))) return true;
    if (Date.now() <= deadline - 3000) return false;
    const r = Loop.solve(model(p), 2, 3000);
    return r.solutions.length === 1 && !r.capped;
  }

  // Drop circles where the answer keeps at most one turn between circles.
  function dropCircles(p, ring, deadline) {
    const { mark } = p;
    const shown = mark.slice();
    for (const k of PuzzleShell.shuffle([...mark.keys()])) {
      if (!mark[k]) continue;
      const keep = mark[k];
      mark[k] = 0;
      if (turnsBetween(ring, mark) > 1 || !isUnique(p, deadline)) mark[k] = keep;
      if (Date.now() > deadline + 3000) break;
    }
    PuzzleShell.addClues(mark, shown);
  }

  function generate(n) {
    const deadline = PuzzleShell.makeUntil(8000);
    while (Date.now() < deadline) {
      const loop = scaledLoop(n);
      if (!loop) continue;
      const order = walkLoop(n, loop);
      // Rotate so the walk starts right after a turn.
      const t0 = order.findIndex((o) => o.turn);
      const ring = order.slice(t0 + 1).concat(order.slice(0, t0 + 1));
      const mark = new Uint8Array(n * n);
      if (!markRuns(ring, mark)) continue;
      colourMarks(ring, mark);
      const p = { R: n, C: n, mark };
      if (!isUnique(p, deadline)) continue;
      dropCircles(p, ring, deadline);
      p.solution = loop;
      return p;
    }
    return null;
  }

  Loop.startGame({
    id: 'kuroshiro',
    name: 'Kuroshiro',
    rules: 'Draw one closed loop through the centres of cells that passes every circle and goes straight through each ' +
      'circle. Between two circles that follow each other on the loop: if both have the same colour, the loop does not ' +
      'turn between them; if their colours differ, it turns exactly once.',
    size: { min: 5, max: 9, def: 6 },
    solvedText: 'Black and white in harmony — nicely done.',
    generate,
    encode: (p) => ({ n: p.R, m: Array.from(p.mark).join('') }),
    decode(d) {
      const n = d?.n;
      if (!Number.isInteger(n) || n < 3 || n > 16) throw new Error('Invalid board size');
      if (typeof d.m !== 'string' || d.m.length !== n * n || !/^[012]+$/.test(d.m)) throw new Error('Invalid circles');
      return { R: n, C: n, mark: Uint8Array.from(d.m, Number) };
    },
    model,
    drawCell: (p) => (svg, k, x, y, s) => {
      if (!p.mark[k]) return;
      const o = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      o.setAttribute('cx', x); o.setAttribute('cy', y); o.setAttribute('r', s * 0.24);
      o.setAttribute('class', p.mark[k] === 2 ? 'll-black' : 'll-white');
      svg.appendChild(o);
    },
    drawOnTop: true,
  });
})();
