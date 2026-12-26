// Shared engine for "connect pairs with lines" puzzles (Arukone,
// Mintonette, ...). Lines run between cell centres like in Loop, but
// they form open paths: each path joins two end cells. Uses Loop.grid
// and Loop.render for the board. Exposes the global `Links`.
//
// A model is { g, label, fill, rule }:
//   label[k]  -1 plain cell, 0 end cell that may pair with any end,
//             v > 0 end cell that pairs with the other end labelled v
//   fill      every cell must be on a path
//   rule(s, log)  optional game rule: false, 0, or number of edges set
// Edge states: 0 unknown, 1 line, 2 cross.

const Links = (() => {
  const { UNKNOWN, LINE, CROSS } = Loop;
  // A step result that means "contradiction": -1 (or false, the old form).
  const failed = (r) => r === false || r < 0;

  // Degree rules per cell: end cells have one line, others 0 or 2.
  // With a log it stops after the first change.
  function cellStep(m, s, log) {
    let set = 0;
    for (let k = 0; k < m.g.R * m.g.C; k++) {
      const r = cellStepAt(m, s, k, log);
      if (r < 0) return -1;
      set += r;
      if (log && r) return set;
    }
    return set;
  }

  // cellStep for cell k. Returns -1, or the number of edges set.
  function cellStepAt(m, s, k, log) {
    const es = m.g.cellEdges[k].filter((e) => e >= 0);
    const lines = es.filter((e) => s[e] === LINE).length;
    const open = es.filter((e) => s[e] === UNKNOWN);
    const f = m.label[k] >= 0 ? endCellRule(lines, open.length) : pathCellRule(lines, open.length, m.fill);
    if (f?.fail) return Loop.broken(log, f.fail, k);
    if (!f || !open.length) return 0;
    for (const e of open) s[e] = f.v;
    if (log) log.push({ edges: open, v: f.v, reason: f.why, at: k });
    return open.length;
  }

  // Rule results: { fail } (what broke), null (nothing forced), or { v, why }.

  // An end cell has exactly one line.
  function endCellRule(lines, nOpen) {
    if (lines > 1) return { fail: 'the end at this cell has more than one line' };
    if (!lines && !nOpen) return { fail: 'the end at this cell can not get a line' };
    if (!nOpen) return null;
    if (lines === 1) return { v: CROSS, why: 'An end cell has exactly one line, and it has it.' };
    if (nOpen === 1) return { v: LINE, why: 'An end cell needs one line, and only this side is open.' };
    return null;
  }

  // Other cells have 0 or 2 lines (2 when every cell is used: `fill`).
  function pathCellRule(lines, nOpen, fill) {
    if (lines > 2) return { fail: 'this cell has more than two lines' };
    if (lines === 1 && !nOpen) return { fail: 'the line can not go on from this cell' };
    if (fill && lines + nOpen < 2) return { fail: 'no line can pass through this cell any more' };
    if (!nOpen) return null;
    if (lines === 2) return { v: CROSS, why: 'This cell already has two lines.' };
    if (lines === 1 && nOpen === 1) return { v: LINE, why: 'The line must go on, and this is its only way out.' };
    if (lines === 0 && nOpen === 1) return { v: CROSS, why: 'A line can not end here, and this cell has only one open side.' };
    if (fill && lines + nOpen === 2) return { v: LINE, why: 'Every cell is used, and this cell has only these two sides open.' };
    return null;
  }

  // Path pieces: cells joined by lines. For each piece its end labels.
  function pieces(m, s) {
    const N = m.g.R * m.g.C;
    const id = new Int32Array(N).fill(-1);
    const list = [];
    for (let k = 0; k < N; k++) {
      if (id[k] >= 0) continue;
      const { cells, edges } = growPiece(m.g, s, id, k, list.length);
      const ends = cells.filter((x) => m.label[x] >= 0);
      list.push({ cells, ends, loop: edges / 2 >= cells.length });
    }
    return { id, list };
  }

  // Cells joined to k by lines get piece number `n`. Returns the cells
  // and the line ends counted (each line twice).
  function growPiece(g, s, id, k, n) {
    const cells = [k];
    id[k] = n;
    let edges = 0;
    for (const cur of cells) {
      for (const e of g.cellEdges[cur]) {
        if (e < 0 || s[e] !== LINE) continue;
        edges++;
        const [a, b] = g.ends[e];
        const j = a === cur ? b : a;
        if (id[j] < 0) { id[j] = n; cells.push(j); }
      }
    }
    return { cells, edges };
  }

  // Labels of the ends of a piece must allow one pairing.
  function labelsFit(m, ends) {
    if (ends.length > 2) return false;
    if (ends.length < 2) return true;
    const [a, b] = ends.map((k) => m.label[k]);
    return !a || !b || a === b;
  }

  function pathStep(m, s, log) {
    const { g } = m;
    const { id, list } = pieces(m, s);
    const bad = list.find((pc) => pc.loop || !labelsFit(m, pc.ends));
    if (bad) return Loop.broken(log, bad.loop ? 'a line runs in a closed loop' : 'a line joins ends that do not belong together', bad.cells[0]);
    for (let e = 0; e < g.E; e++) {
      if (s[e] !== UNKNOWN) continue;
      const why = blockReason(m, list, id, g.ends[e]);
      if (!why) continue;
      s[e] = CROSS;
      if (log) log.push({ edges: [e], v: CROSS, reason: why });
      return 1;
    }
    return 0;
  }

  // Why a line between cells a and b is not possible, or ''.
  function blockReason(m, list, id, [a, b]) {
    if (id[a] === id[b]) return 'A line here would close a loop. Lines run from end to end.';
    const ends = [...list[id[a]].ends, ...list[id[b]].ends];
    if (!labelsFit(m, ends)) return ends.length > 2 ? 'A line here would join more than two ends.' : 'A line here would join two different numbers.';
    // A finished path (two ends) can not grow.
    const finished = (pc) => pc.ends.length === 2 && pc.cells.length > 1;
    if (finished(list[id[a]]) || finished(list[id[b]])) return 'That path is already finished.';
    return '';
  }

  // Steps in order: cells, the game's own rule, paths (see Loop.settle).
  function settle(m, s, log) {
    const steps = [(t, l) => cellStep(m, t, l), m.rule && ((t, l) => Loop.gameRule(m, t, l)), (t, l) => pathStep(m, t, l)].filter(Boolean);
    for (let guard = 0; guard < 10000; guard++) {
      const r = Loop.firstChange(steps, s, log);
      if (r < 0) return false;
      if (!r || log) return true;
    }
    return true; // safety limit reached
  }

  // Full answer check: every piece with lines is a path between two ends.
  function complete(m, s) {
    const { list } = pieces(m, s);
    for (const pc of list) {
      if (pc.loop) return false;
      if (pc.cells.length === 1) {
        if (m.label[pc.cells[0]] >= 0) return false;
        if (m.fill) return false;
        continue;
      }
      if (pc.ends.length !== 2 || !labelsFit(m, pc.ends)) return false;
    }
    return true;
  }

  // The rules for short tries (see shortTryAt).
  const rulesOf = (m) => ({
    cell: (s, k, log) => cellStepAt(m, s, k, log),
    others: [m.rule && ((s, log) => Loop.gameRule(m, s, log)), (s, log) => pathStep(m, s, log)].filter(Boolean),
  });

  // Tries both values of each open edge; if one fails, sets the other and
  // returns { e, v, tried }, else null. Tries that a person can follow
  // come first; PuzzleShell.level.easy: only those.
  function lookahead(m, s) {
    const x = Loop.shortTry(m.g, rulesOf(m), s, true);
    if (x) {
      s[x.e] = x.v === LINE ? CROSS : LINE;
      return { e: x.e, v: s[x.e], tried: x.v };
    }
    if (PuzzleShell.level.easy) return null;
    for (let e = 0; e < m.g.E; e++) {
      if (s[e] !== UNKNOWN) continue;
      for (const v of [LINE, CROSS]) {
        const t = Uint8Array.from(s);
        t[e] = v;
        if (!settle(m, t)) {
          s[e] = v === LINE ? CROSS : LINE;
          return { e, v: s[e], tried: v };
        }
      }
    }
    return null;
  }

  function solve(m, stopAt = 2, maxNodes = 20000, start = null) {
    const solutions = [];
    let nodes = 0;
    (function rec(s) {
      if (solutions.length >= stopAt || ++nodes > maxNodes) return;
      if (!settle(m, s)) return;
      let pick = -1;
      for (let e = 0; e < m.g.E && pick < 0; e++) {
        if (s[e] !== UNKNOWN) continue;
        const [a, b] = m.g.ends[e];
        const touches = (k) => m.label[k] >= 0 || m.g.cellEdges[k].some((x) => x >= 0 && s[x] === LINE);
        if (touches(a) || touches(b)) pick = e;
      }
      if (pick < 0) pick = s.indexOf(UNKNOWN);
      if (pick < 0) {
        const t = Uint8Array.from(s, (v) => (v === LINE ? LINE : CROSS));
        if (complete(m, t) && !failed(m.rule?.(t))) solutions.push(t);
        return;
      }
      for (const v of [LINE, CROSS]) {
        const t = Uint8Array.from(s);
        t[pick] = v;
        rec(t);
      }
    })(start ? Uint8Array.from(start) : new Uint8Array(m.g.E));
    return { solutions, capped: nodes > maxNodes };
  }

  function logicSolve(m) {
    const s = new Uint8Array(m.g.E);
    for (;;) {
      if (!settle(m, s)) return null;
      if (!lookahead(m, s)) return s;
    }
  }

  const solvedBy = (s) => s && !s.includes(UNKNOWN);

  // Unique by logic: the hint steps alone fill the board. Each step is
  // sure, so the answer is then the only one.
  function unique(m) {
    const t = logicSolve(m);
    return solvedBy(t) && complete(m, t);
  }

  // Random paths covering the grid: a random tour cut into pieces of
  // `minLen`..`maxLen` cells. Returns { state, paths } (paths: cell lists).
  function randomPaths(n, minLen = 3, maxLen = 8) {
    const tour = Loop.randomTour(n);
    const g = Loop.grid(n, n);
    const step = [-n, n, -1, 1];
    const order = [];
    let x = 0, from = -1;
    do {
      order.push(x);
      const d = [0, 1, 2, 3].find((q) => q !== from && g.cellEdges[x][q] >= 0 && tour[g.cellEdges[x][q]] === LINE);
      x += step[d];
      from = d ^ 1;
    } while (x !== 0);
    // Start the cut at a random point of the tour.
    const shift = Math.floor(Math.random() * order.length);
    const ring = order.slice(shift).concat(order.slice(0, shift));
    const paths = [];
    for (let i = 0; i < ring.length;) {
      let len = minLen + Math.floor(Math.random() * (maxLen - minLen + 1));
      if (ring.length - (i + len) < minLen) len = ring.length - i;
      paths.push(ring.slice(i, i + len));
      i += len;
    }
    const state = new Uint8Array(g.E).fill(CROSS);
    const edgeOf = new Map();
    for (let e = 0; e < g.E; e++) edgeOf.set(g.ends[e].join(','), e);
    for (const path of paths) {
      for (let i = 0; i + 1 < path.length; i++) {
        const [a, b] = [path[i], path[i + 1]].sort((u, v) => u - v);
        state[edgeOf.get(a + ',' + b)] = LINE;
      }
    }
    return { state, paths };
  }

  function hints(m, state, solution) {
    const wrong = Loop.wrongEdges(m.g, state, solution);
    if (wrong.length) return wrong;
    const s = Uint8Array.from(state);
    const log = [];
    settle(m, s, log);
    if (log.length && !log[0].fail) return log.slice(0, 1);
    const easy = Loop.shortTry(m.g, rulesOf(m), state);
    if (easy) return [Loop.tryHint(m.g, easy)];
    const deep = lookahead(m, Uint8Array.from(state));
    if (deep) return [Loop.deepTry(deep)];
    const e = solution.findIndex((v, i) => v === LINE && state[i] !== LINE);
    return e < 0 ? [] : [{ edges: [e], v: LINE, reason: 'No simple step is left. Here is one line.' }];
  }

  // cfg: id, name, rules, size, solvedText, generate, encode, decode,
  //      model(p), drawCell(p) like in Loop.
  function startGame(cfg) {
    PuzzleShell.start({
      id: cfg.id, name: cfg.name, rules: cfg.rules, size: cfg.size, solvedText: cfg.solvedText,
      controls: 'Click between two cells to draw a line, click again for a cross, again to clear. Right click cycles the other way.',
      options: cfg.options,
      ruleNotes: cfg.ruleNotes,
      generate: cfg.generate,
      encode: cfg.encode,
      decode(d) {
        const p = cfg.decode(d);
        const m = cfg.model(p);
        const t = logicSolve(m);
        if (t && solvedBy(t) && complete(m, t)) { p.solution = Uint8Array.from(t); return p; }
        const res = solve(m, 2, 50000, t);
        if (res.solutions.length !== 1) throw new Error('Puzzle has no unique solution');
        p.solution = res.solutions[0];
        return p;
      },
      newState: (p) => new Uint8Array(Loop.grid(p.R, p.C).E),
      saveState: (s) => Array.from(s).join(''),
      loadState(p, v) {
        const s = new Uint8Array(Loop.grid(p.R, p.C).E);
        if (typeof v === 'string' && v.length === s.length) for (let i = 0; i < s.length; i++) s[i] = Number(v[i]) % 3;
        return s;
      },
      render: (p, s, opts) => Loop.render(cfg.model(p), s, { ...opts, solution: p.solution, fixed: [] },
        cfg.drawCell ? cfg.drawCell(p) : null, true),
      check(p, s) {
        const m = cfg.model(p);
        const t = Uint8Array.from(s, (v) => (v === LINE ? LINE : CROSS));
        return complete(m, t) && settle(m, t);
      },
      hints: (p, s) => hints(cfg.model(p), s, p.solution),
      applyHint(p, s, h) { for (const e of h.edges) s[e] = h.v; },
    });
  }

  return { settle, solve, logicSolve, solvedBy, unique, complete, randomPaths, startGame, pieces };
})();
