// Shared engine for loop puzzles through cell centres (Masyu, ...).
// Exposes the global `Loop`.
//
// Edges join neighbouring cells:
//   horizontal (r, c)-(r, c+1):  r * (C-1) + c
//   vertical   (r, c)-(r+1, c):  R * (C-1) + r * C + c
// Edge states: 0 = unknown, 1 = line, 2 = cross (no line).
// A solution is one closed loop; each cell has 0 or 2 lines.

const Loop = (() => {
  const UNKNOWN = 0, LINE = 1, CROSS = 2;
  // A step result that means "contradiction": -1 (or false, the old form).
  const failed = (r) => r === false || r < 0;

  // Precomputed grid data: edge ends and the edges of each cell
  // (as [up, down, left, right], -1 at the border).
  function grid(R, C) {
    const E = R * (C - 1) + (R - 1) * C;
    const ends = new Array(E);
    const cellEdges = Array.from({ length: R * C }, () => [-1, -1, -1, -1]);
    for (let r = 0; r < R; r++) for (let c = 0; c < C - 1; c++) {
      const e = r * (C - 1) + c, a = r * C + c;
      ends[e] = [a, a + 1];
      cellEdges[a][3] = e;
      cellEdges[a + 1][2] = e;
    }
    for (let r = 0; r < R - 1; r++) for (let c = 0; c < C; c++) {
      const e = R * (C - 1) + r * C + c, a = r * C + c;
      ends[e] = [a, a + C];
      cellEdges[a][1] = e;
      cellEdges[a + C][0] = e;
    }
    return { R, C, E, ends, cellEdges };
  }

  // Basic rules for one cell: at most 2 lines, never exactly 1 at the end.
  // `must` marks cells the loop has to visit. Returns -1, or cells set.
  function cellStep(g, s, must, log) {
    let set = 0;
    for (let k = 0; k < g.R * g.C; k++) {
      const r = cellStepAt(g, s, Boolean(must?.[k]), k, log);
      if (r < 0) return -1;
      set += r;
    }
    return set;
  }

  // cellStep for cell k. Returns -1, or the number of edges set.
  function cellStepAt(g, s, mustK, k, log) {
    const es = g.cellEdges[k].filter((e) => e >= 0);
    const lines = es.filter((e) => s[e] === LINE).length;
    const open = es.filter((e) => s[e] === UNKNOWN);
    const bad = brokenCell(lines, open.length, mustK);
    if (bad) return broken(log, bad, k);
    if (!open.length) return 0;
    const f = forcedSides(lines, open.length, mustK);
    if (!f) return 0;
    for (const e of open) s[e] = f.v;
    if (log) log.push({ edges: open, v: f.v, reason: f.why, at: k });
    return open.length;
  }

  // What is wrong at a cell, or ''.
  function brokenCell(lines, nOpen, mustK) {
    if (lines > 2) return 'this cell has more than two lines';
    if (lines && lines + nOpen < 2) return 'the line can not go on from this cell';
    return mustK && lines + nOpen < 2 ? 'the loop can no longer pass through this cell' : '';
  }

  // Notes in the log what broke (for hints) and at which cell. Returns -1.
  function broken(log, text, at = null) {
    if (log) log.push({ fail: text, at });
    return -1;
  }

  // What the open sides of a cell must be, or null if not forced yet.
  function forcedSides(lines, nOpen, mustK) {
    if (lines === 2) return { v: CROSS, why: 'This cell already has two lines. No more lines can touch it.' };
    if (lines === 1 && nOpen === 1) return { v: LINE, why: 'The line must go on, and this is its only way out.' };
    if (lines === 0 && nOpen === 1) return { v: CROSS, why: 'The loop can not pass through this cell: it has only one open side.' };
    if (mustK && lines + nOpen === 2) return { v: LINE, why: 'The loop must pass through this cell, and only these sides are open.' };
    return null;
  }

  // Follows line edges into paths. Returns { loops, loopCells, open,
  // lineCells }: closed loops, and the two end cells of each open path.
  function paths(g, s) {
    const adj = Array.from({ length: g.R * g.C }, () => []);
    for (let e = 0; e < g.E; e++) {
      if (s[e] !== LINE) continue;
      const [a, b] = g.ends[e];
      adj[a].push(b);
      adj[b].push(a);
    }
    const seen = new Uint8Array(g.R * g.C);
    const out = { loops: 0, loopCells: 0, open: [], lineCells: 0 };
    for (let k = 0; k < g.R * g.C; k++) {
      if (seen[k] || !adj[k].length) continue;
      const comp = component(adj, seen, k);
      out.lineCells += comp.length;
      const ends = comp.filter((x) => adj[x].length === 1);
      if (ends.length) out.open.push(ends);
      else { out.loops++; out.loopCells += comp.length; }
    }
    return out;
  }

  // Cells joined to k by lines (marks them in `seen`).
  function component(adj, seen, k) {
    const stack = [k], comp = [];
    seen[k] = 1;
    while (stack.length) {
      const x = stack.pop();
      comp.push(x);
      for (const y of adj[x]) if (!seen[y]) { seen[y] = 1; stack.push(y); }
    }
    return comp;
  }

  // No early small loop: an open edge that joins the two ends of one
  // path is crossed, unless that would finish the whole puzzle.
  function loopStep(g, s, must, log) {
    const info = paths(g, s);
    if (info.loops > 1) return broken(log, 'there are two separate loops');
    if (info.loops === 1) return closedLoopOk(g, s, must, info) ? 0 : broken(log, 'the loop closes too early');
    if (info.open.length < 2) return 0;
    return crossEarlyLoop(g, s, info, log);
  }

  // A closed loop must be everything: no open paths, every must-cell on it.
  function closedLoopOk(g, s, must, info) {
    if (info.open.length) return false;
    if (!must) return true;
    return must.every((m, k) => !m || g.cellEdges[k].some((e) => e >= 0 && s[e] === LINE));
  }

  // Crosses the first open edge that would close one path into a loop.
  function crossEarlyLoop(g, s, info, log) {
    const endOf = new Map();
    info.open.forEach(([a, b], i) => { endOf.set(a, i); endOf.set(b, i); });
    for (let e = 0; e < g.E; e++) {
      if (s[e] !== UNKNOWN) continue;
      const [a, b] = g.ends[e];
      if (!endOf.has(a) || endOf.get(a) !== endOf.get(b)) continue;
      s[e] = CROSS;
      if (log) log.push({ edges: [e], v: CROSS, reason: 'A line here would close a small loop too early. The loop must be one single ring.' });
      return 1;
    }
    return 0;
  }

  // A model: { g, must, rule(s, log) } — rule is the game's own step.
  // The steps run in order; after any change it starts again from the
  // first. With a log it stops after the first change.
  function settle(m, s, log) {
    const steps = [(t, l) => cellStep(m.g, t, m.must, l), m.rule && ((t, l) => gameRule(m, t, l)), (t, l) => loopStep(m.g, t, m.must, l)].filter(Boolean);
    for (let guard = 0; guard < 10000; guard++) {
      const r = firstChange(steps, s, log);
      if (r < 0) return false;
      if (!r || log) return true;
    }
    return true; // safety limit reached
  }

  // The game's own step. m.why: what to say if it breaks without a reason.
  function gameRule(m, s, log) {
    const r = m.rule(s, log);
    if (failed(r) && log && !log.at(-1)?.fail && m.why) broken(log, m.why);
    return r;
  }

  // Runs the steps until one changes something. Returns -1, 0, or 1.
  function firstChange(steps, s, log) {
    for (const f of steps) {
      const r = f(s, log);
      if (failed(r)) return -1;
      if (r) return 1;
    }
    return 0;
  }

  function complete(m, s) {
    const info = paths(m.g, s);
    return info.loops === 1 && !info.open.length;
  }

  // The rules for short tries (see shortTryAt).
  const rulesOf = (m) => ({
    cell: (s, k, log) => cellStepAt(m.g, s, Boolean(m.must?.[k]), k, log),
    others: [m.rule && ((s, log) => gameRule(m, s, log)), (s, log) => loopStep(m.g, s, m.must, log)].filter(Boolean),
  });

  // Tries both values of each open edge; if one fails, sets the other and
  // returns { e, v, tried }, else null. PuzzleShell.level.easy: only tries
  // that a person can follow.
  const lookahead = (m, s) => tryEdges(m, s, rulesOf(m), settle);

  // The same with other rules (see Links): follow(m, s) is false when a
  // rule breaks.
  function tryEdges(m, s, rules, follow) {
    const x = PuzzleShell.level.easy ? shortTry(m.g, rules, s, true) : longTry(m, s, follow);
    if (!x) return null;
    s[x.e] = x.v === LINE ? CROSS : LINE;
    return { e: x.e, v: s[x.e], tried: x.v };
  }

  function longTry(m, s, follow) {
    for (let e = 0; e < m.g.E; e++) {
      if (s[e] !== UNKNOWN) continue;
      for (const v of [LINE, CROSS]) {
        const t = Uint8Array.from(s);
        t[e] = v;
        if (!follow(m, t)) return { e, v };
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
      // Unknown edges left: guess one next to a line end if possible.
      let pick = -1;
      for (let e = 0; e < m.g.E && pick < 0; e++) {
        if (s[e] !== UNKNOWN) continue;
        const [a, b] = m.g.ends[e];
        const touches = (k) => m.g.cellEdges[k].some((x) => x >= 0 && s[x] === LINE);
        if (touches(a) || touches(b)) pick = e;
      }
      if (pick < 0) pick = s.indexOf(UNKNOWN);
      if (pick < 0) {
        // Leftover unknowns are none: done if it is one loop.
        if (complete(m, s)) solutions.push(Uint8Array.from(s, (v) => (v === LINE ? LINE : CROSS)));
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

  // Logic only (forced steps plus look-ahead). Returns the state.
  function logicSolve(m) {
    const s = new Uint8Array(m.g.E);
    for (;;) {
      if (!settle(m, s)) return null;
      if (!lookahead(m, s)) return s;
    }
  }

  const solvedBy = (s) => s && !s.includes(UNKNOWN);

  // Random loop: the border of a random blob on an (R-1) x (C-1) grid
  // of squares. With `thin`, the blob grows like a tree (new squares
  // touch only one old square), so the loop winds through most cells.
  // Returns an edge state.
  function randomLoop(R, C, fill = 0.5, thin = false) {
    const g = grid(R, C);
    for (let tries = 0; tries < 50; tries++) {
      const at = growBlob(R - 1, C - 1, fill, thin);
      const s = blobBorder(g, R, C, at);
      if (complete({ g }, s)) return s;
    }
    return null;
  }

  // A random blob of squares on an H x W grid, without holes and without
  // two squares that touch only at a corner. Returns at(r, c): 1 inside.
  function growBlob(H, W, fill, thin) {
    const inside = new Uint8Array(H * W);
    const at = (r, c) => (r < 0 || c < 0 || r >= H || c >= W ? 0 : inside[r * W + c]);
    inside[Math.floor(Math.random() * H * W)] = 1;
    let size = 1;
    const target = Math.round(H * W * fill);
    for (let fails = 0; size < target && fails < H * W * 10;) {
      const cand = blobCandidates(inside, at, H, W, thin);
      if (!cand.length) break;
      const k = cand[Math.floor(Math.random() * cand.length)];
      inside[k] = 1;
      if (!holeFree(inside, H, W) || hasChecker(at, H, W)) { inside[k] = 0; fails++; continue; }
      size++;
    }
    return at;
  }

  // Squares next to the blob (with `thin`: next to exactly one square).
  function blobCandidates(inside, at, H, W, thin) {
    const cand = [];
    for (let k = 0; k < H * W; k++) {
      if (inside[k]) continue;
      const r = Math.floor(k / W), c = k % W;
      const touch = at(r - 1, c) + at(r + 1, c) + at(r, c - 1) + at(r, c + 1);
      if (touch && (!thin || touch === 1)) cand.push(k);
    }
    return cand;
  }

  // True if every outside square reaches the grid border.
  function holeFree(inside, H, W) {
    const seen = new Uint8Array(H * W);
    const stack = [];
    for (let k = 0; k < H * W; k++) {
      const r = Math.floor(k / W), c = k % W;
      if (!inside[k] && (r === 0 || c === 0 || r === H - 1 || c === W - 1)) { seen[k] = 1; stack.push(k); }
    }
    while (stack.length) {
      const k = stack.pop(), r = Math.floor(k / W), c = k % W;
      for (const [dr, dc] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
        const nr = r + dr, nc = c + dc;
        const j = nr * W + nc;
        if (nr >= 0 && nc >= 0 && nr < H && nc < W && !seen[j] && !inside[j]) { seen[j] = 1; stack.push(j); }
      }
    }
    return inside.every((v, k) => v || seen[k]);
  }

  // True if two inside squares touch only at a corner somewhere.
  function hasChecker(at, H, W) {
    for (let r = 0; r <= H; r++) for (let c = 0; c <= W; c++) {
      const tl = at(r - 1, c - 1), tr = at(r - 1, c), bl = at(r, c - 1), br = at(r, c);
      if (tl === br && tr === bl && tl !== tr) return true;
    }
    return false;
  }

  // The blob's outline as an edge state on the R x C point grid.
  // Square (r, c) has corners at cells (r, c), (r, c+1), (r+1, c), (r+1, c+1).
  function blobBorder(g, R, C, at) {
    const s = new Uint8Array(g.E).fill(CROSS);
    for (let r = 0; r < R; r++) for (let c = 0; c < C - 1; c++) {
      if (at(r - 1, c) !== at(r, c)) s[r * (C - 1) + c] = LINE;
    }
    for (let r = 0; r < R - 1; r++) for (let c = 0; c < C; c++) {
      if (at(r, c - 1) !== at(r, c)) s[R * (C - 1) + r * C + c] = LINE;
    }
    return s;
  }

  // A tour through every point: walk around a random spanning tree of
  // the half-size grid. Each tree square becomes a 2x2 block of points.
  // R and C are even.
  function randomTour(R, C = R) {
    const h = R / 2, w = C / 2;
    const g = grid(R, C);
    const H = (r, c) => r * (C - 1) + c; // (r, c)-(r, c+1)
    const V = (r, c) => R * (C - 1) + r * C + c; // (r, c)-(r+1, c)
    const s = new Uint8Array(g.E).fill(CROSS);
    for (let i = 0; i < h; i++) for (let j = 0; j < w; j++) {
      s[H(2 * i, 2 * j)] = LINE; s[H(2 * i + 1, 2 * j)] = LINE;
      s[V(2 * i, 2 * j)] = LINE; s[V(2 * i, 2 * j + 1)] = LINE;
    }
    // Random spanning tree (randomized depth-first search).
    const seen = new Uint8Array(h * w);
    const stack = [Math.floor(Math.random() * h * w)];
    seen[stack[0]] = 1;
    while (stack.length) {
      const k = stack.at(-1);
      const i = Math.floor(k / w), j = k % w;
      const opts = [[i - 1, j], [i + 1, j], [i, j - 1], [i, j + 1]]
        .filter(([a, b]) => a >= 0 && b >= 0 && a < h && b < w && !seen[a * w + b]);
      if (!opts.length) { stack.pop(); continue; }
      const [a, b] = opts[Math.floor(Math.random() * opts.length)];
      seen[a * w + b] = 1;
      stack.push(a * w + b);
      if (a === i) {
        const jj = Math.min(j, b);
        s[V(2 * i, 2 * jj + 1)] = CROSS; s[V(2 * i, 2 * jj + 2)] = CROSS;
        s[H(2 * i, 2 * jj + 1)] = LINE; s[H(2 * i + 1, 2 * jj + 1)] = LINE;
      } else {
        const ii = Math.min(i, a);
        s[H(2 * ii + 1, 2 * j)] = CROSS; s[H(2 * ii + 2, 2 * j)] = CROSS;
        s[V(2 * ii + 1, 2 * j)] = LINE; s[V(2 * ii + 1, 2 * j + 1)] = LINE;
      }
    }
    return s;
  }

  // Special rule "the loop visits every cell" (toggle `full`).
  const FULL_OPTION = { id: 'full', label: 'Special rule: the loop visits every cell', def: false };
  const FULL_NOTE = 'The loop visits every cell.';

  // Board size for the full rule. A loop through every cell needs an
  // even number of cells, so an odd n gets one more column.
  const fullSize = (n) => [n, n % 2 ? n + 1 : n];

  // must-cells of a model: every cell with the full rule.
  const mustOf = (p, base) => (p.full ? new Uint8Array(p.R * p.C).fill(1) : base);

  // A random loop through every cell (R * C must be even). A random
  // tour of an even board, one more row if needed, then random flips of
  // 2x2 squares while it stays one loop.
  function fullLoop(R, C) {
    const g = grid(R, C);
    const s = new Uint8Array(g.E).fill(CROSS);
    // Work on A rows x B columns with B even; swap rows and columns if C is odd.
    const swap = C % 2 === 1;
    const [A, B] = swap ? [C, R] : [R, C];
    const at = (r, c) => (swap ? c * C + r : r * C + c);
    const edgeOf = (a, b) => g.cellEdges[a].find((e) => e >= 0 && g.ends[e].includes(b));
    const put = (r1, c1, r2, c2, v) => { s[edgeOf(at(r1, c1), at(r2, c2))] = v; };
    const A0 = A - (A % 2);
    const base = randomTour(A0, B), gb = grid(A0, B);
    for (let e = 0; e < gb.E; e++) {
      const [x, y] = gb.ends[e];
      if (base[e] === LINE) put(Math.floor(x / B), x % B, Math.floor(y / B), y % B, LINE);
    }
    // Odd A: the bottom edges of the tour bend down through the new row.
    if (A > A0) addRow(put, A0, B);
    for (let t = 0; t < R * C * 20; t++) flipSquare(g, s);
    return s;
  }

  // The new last row (row r): each bottom edge of the row above bends
  // down through two new cells.
  function addRow(put, r, B) {
    for (let c = 0; c < B; c += 2) {
      put(r - 1, c, r - 1, c + 1, CROSS);
      put(r - 1, c, r, c, LINE);
      put(r, c, r, c + 1, LINE);
      put(r, c + 1, r - 1, c + 1, LINE);
    }
  }

  // Flips a random 2x2 square with two parallel lines to the other two
  // sides, if the result is still one loop.
  function flipSquare(g, s) {
    const { R, C } = g;
    const r = Math.floor(Math.random() * (R - 1)), c = Math.floor(Math.random() * (C - 1));
    const sides = [r * (C - 1) + c, (r + 1) * (C - 1) + c, R * (C - 1) + r * C + c, R * (C - 1) + r * C + c + 1];
    const pattern = sides.map((e) => s[e]).join('');
    if (pattern !== '1122' && pattern !== '2211') return;
    const flip = () => { for (const e of sides) s[e] = s[e] === LINE ? CROSS : LINE; };
    flip();
    if (paths(g, s).loops !== 1) flip();
  }

  // Hints: wrong marks, forced steps, look-ahead, then a reveal.
  function hints(m, state, solution) {
    const wrong = wrongEdges(m.g, state, solution);
    if (wrong.length) return wrong;
    const s = Uint8Array.from(state);
    const log = [];
    settle(m, s, log);
    if (log.length && !log[0].fail) return [explained(m.g, rulesOf(m), state, log[0])];
    const easy = shortTry(m.g, rulesOf(m), state);
    if (easy) return [explained(m.g, rulesOf(m), state, tryHint(m.g, easy), easy)];
    const deep = lookahead(m, Uint8Array.from(state));
    if (deep) return [deepTry(deep)];
    const e = solution.findIndex((v, i) => v === LINE && state[i] !== LINE);
    return e < 0 ? [] : [{ edges: [e], v: LINE, reason: 'No simple step is left. Here is one line of the loop.' }];
  }

  // Lines and crosses that differ from the answer.
  function wrongEdges(g, state, solution) {
    const out = [];
    for (let e = 0; e < g.E; e++) {
      if (state[e] === LINE && solution[e] !== LINE) out.push({ edges: [e], v: CROSS, reason: 'This line is wrong.' });
      if (state[e] === CROSS && solution[e] === LINE) out.push({ edges: [e], v: LINE, reason: 'This cross is wrong. A line goes here.' });
    }
    return out;
  }

  // Shades cell k (crosses on all its sides) or clears it again.
  // Lines at the cell go away. Clearing keeps the crosses of shaded
  // neighbours. canShade(k): can this cell be shaded?
  function toggleShade(g, s, k, canShade) {
    const sides = (j) => g.cellEdges[j].filter((e) => e >= 0);
    const shaded = (j) => canShade(j) && sides(j).every((e) => s[e] === CROSS);
    if (!shaded(k)) {
      for (const e of sides(k)) s[e] = CROSS;
      return;
    }
    const clear = sides(k).filter((e) => !g.ends[e].some((j) => j !== k && shaded(j)));
    for (const e of clear) s[e] = UNKNOWN;
  }

  // A try too long to explain (see PuzzleShell.tooHard).
  const deepTry = (la) => ({ edges: [la.e], v: la.v, reason: la.tried === LINE
    ? 'A line here leads to a dead end, so this edge gets a cross.'
    : 'Leaving this edge empty leads to a dead end, so a line goes here.' });

  // A try that a person can follow: edge e gets value v, and a rule
  // breaks at once, or after one step that follows. Returns { e, v,
  // steps, broken }, or null. rules: { cell(t, k, log), others: [f(t, log)] }.
  function shortTryAt(g, rules, state, e, v) {
    const t = Uint8Array.from(state);
    t[e] = v;
    const broken = whatBreaks(rules, t, g.ends[e]);
    if (broken) return { e, v, steps: [], broken };
    for (const step of [...g.ends[e].map((k) => (s, log) => rules.cell(s, k, log)), ...rules.others]) {
      const s = Uint8Array.from(t), log = [];
      if (failed(step(s, log)) || log.length !== 1) continue;
      const cells = new Set([...g.ends[e], ...log[0].edges.flatMap((x) => g.ends[x])]);
      const after = whatBreaks(rules, s, cells);
      if (after) return { e, v, steps: log, broken: after };
    }
    return null;
  }

  // The rule that breaks on state t: { fail, at }, or null. cells: the
  // cells to look at.
  function whatBreaks(rules, t, cells) {
    for (const step of [...[...cells].map((k) => (s, log) => rules.cell(s, k, log)), ...rules.others]) {
      const log = [];
      if (failed(step(Uint8Array.from(t), log)) && log.at(-1)?.fail) return log.at(-1);
    }
    return null;
  }

  // The best such try (the shortest), or with `first` just the first one.
  function shortTry(g, rules, state, first = false) {
    let best = null;
    for (let e = 0; e < g.E; e++) {
      if (state[e] !== UNKNOWN) continue;
      for (const v of [LINE, CROSS]) {
        const x = shortTryAt(g, rules, state, e, v);
        if (!x) continue;
        if (first || !x.steps.length) return x;
        best ||= x;
      }
    }
    return best;
  }

  // The hint text of a try: what it forces, what breaks, what follows.
  function tryHint(g, { e, v, steps, broken }) {
    const name = (k) => PuzzleShell.cellName(k, g.C);
    const edge = (x) => `${name(g.ends[x][0])}–${name(g.ends[x][1])}`;
    const list = (xs) => (xs.length > 1 ? `${xs.slice(0, -1).map(edge).join(', ')} and ${edge(xs.at(-1))}` : edge(xs[0]));
    const mark = (x) => (x === LINE ? 'a line' : 'a cross');
    // "This cell" means the cell of the step: say its name.
    const told = (text, at) => (at == null ? text : text.replace(/\b([Tt])his (cell|number|circle|pearl|clue|arrow|dot|white circle|black circle|white pearl|black pearl)\b/, `$1he $2 at ${name(at)}`));
    const lower = (text) => text[0].toLowerCase() + text.slice(1);
    const lines = [`Suppose ${edge(e)} gets ${mark(v)}.`];
    for (const st of steps) lines.push(`Then ${list(st.edges)} ${st.edges.length > 1 ? 'get' : 'gets'} ${mark(st.v)}: ${lower(told(st.reason, st.at))}`);
    const other = v === LINE ? CROSS : LINE;
    lines.push(`Now ${told(broken.fail, broken.at)}. So ${edge(e)} gets ${mark(other)}.`);
    return { edges: [e], v: other, reason: lines.join('\n') };
  }

  // --- The long text of a hint ("Detailed explanation") ---

  // Adds details to a hint (made when they are read). x: its try, if the
  // hint is one (see shortTryAt).
  function explained(g, rules, state, hint, x = null) {
    const make = () => {
      const e = hint.edges[0], t = x || shortTryAt(g, rules, state, e, hint.v === LINE ? CROSS : LINE);
      const s = Uint8Array.from(state), lines = [];
      const cells = new Set(hint.at == null ? g.ends[e] : [hint.at]);
      if (!x) lines.push(...[...cells].map((k) => sidesText(g, s, k)), ...pathText(g, s, e));
      if (!t) return [...lines, `The rule: ${hint.reason}`].join('\n');
      // The try, with the sides of the cell where it breaks.
      s[e] = t.v;
      for (const st of t.steps) for (const y of st.edges) s[y] = st.v;
      const told = tryHint(g, t).reason.split('\n');
      const at = new Set(t.broken.at == null ? g.ends[e] : [t.broken.at]);
      return [...lines, ...told.slice(0, -1), ...[...at].map((k) => `With this, ${sidesText(g, s, k)}`), ...(x ? pathText(g, state, e) : []), told.at(-1)].join('\n');
    };
    return Object.defineProperty({ ...hint }, 'details', { get: make, enumerable: true, configurable: true });
  }

  // "C3: line up, cross left, open right, edge of the board down."
  function sidesText(g, s, k) {
    const SIDES = ['up', 'down', 'left', 'right'], what = { [LINE]: 'line', [CROSS]: 'cross', [UNKNOWN]: 'open' };
    const sides = g.cellEdges[k].map((e, d) => `${e < 0 ? 'edge of the board' : what[s[e]]} ${SIDES[d]}`);
    return `${PuzzleShell.cellName(k, g.C)}: ${sides.join(', ')}.`;
  }

  // If lines already join the two cells of edge e: the way between them.
  function pathText(g, s, e) {
    const [a, b] = g.ends[e], from = new Map([[a, -1]]), queue = [a];
    for (const k of queue) for (const x of g.cellEdges[k]) {
      if (x < 0 || x === e || s[x] !== LINE) continue;
      const j = g.ends[x][0] === k ? g.ends[x][1] : g.ends[x][0];
      if (!from.has(j)) { from.set(j, k); queue.push(j); }
    }
    if (!from.has(b)) return [];
    const way = [];
    for (let k = b; k >= 0; k = from.get(k)) way.unshift(PuzzleShell.cellName(k, g.C));
    const text = way.length > 14 ? [...way.slice(0, 6), '…', ...way.slice(-6)] : way;
    return [`Lines already join ${text.join('–')}. A line between ${way[0]} and ${way.at(-1)} would close that ring.`];
  }

  const NS = 'http://www.w3.org/2000/svg';
  function el(name, attrs, parent) {
    const e = document.createElementNS(NS, name);
    for (const a in attrs) e.setAttribute(a, attrs[a]);
    if (parent) parent.appendChild(e);
    return e;
  }

  // Mode "Shade": a click on a cell shades it or clears it. s: cell size.
  function addCells({ g, state, canShade, onChange }, layer, s) {
    for (let k = 0; k < g.R * g.C; k++) {
      if (!canShade(k)) continue;
      const hit = el('rect', { x: (k % g.C) * s, y: Math.floor(k / g.C) * s, width: s, height: s, class: 'lp-cell', 'data-k': k }, layer);
      const toggle = (ev) => {
        ev.preventDefault();
        toggleShade(g, state, k, canShade);
        onChange();
      };
      hit.addEventListener('click', toggle);
      hit.addEventListener('contextmenu', toggle);
    }
  }

  // SVG board. `drawCell(svg, k, x, y, size, state)` adds cell content
  // (pearls...); `state` is the edge state shown (the solution on result).
  // drawOnTop: draw the cell marks above the loop (for numbers in circles).
  function render(m, state, opts = {}, drawCell = null, drawOnTop = false) {
    const { R, C, E, ends } = m.g;
    const { readonly, result, hint, onChange, solution, fixed, canShade, mode } = opts;
    const shading = mode === 'shade';
    const fixedSet = new Set(fixed || []);
    const s = Math.max(26, Math.min(46, Math.floor((Math.min(window.innerWidth, 900) - 40) / C)));
    const svg = el('svg', { width: C * s + 4, height: R * s + 4, class: 'loop-board' + (readonly ? ' readonly' : '') });
    svg.hintGrid = { R, C, s, x: 2, y: 2 };
    const g0 = el('g', { transform: 'translate(2 2)' }, svg);
    el('rect', { x: 0, y: 0, width: C * s, height: R * s, class: 'lp-bg' }, g0);
    for (let r = 1; r < R; r++) el('line', { x1: 0, y1: r * s, x2: C * s, y2: r * s, class: 'lp-grid' }, g0);
    for (let c = 1; c < C; c++) el('line', { x1: c * s, y1: 0, x2: c * s, y2: R * s, class: 'lp-grid' }, g0);
    const center = (k) => [(k % C) * s + s / 2, Math.floor(k / C) * s + s / 2];
    const shownState = result ? solution : state;
    // Layers: marks below, lines, marks above, click targets.
    const gBelow = el('g', {}, g0), gLines = el('g', {}, g0), gAbove = el('g', { 'pointer-events': 'none' }, g0), gHits = el('g', {}, g0);
    const gMarks = drawOnTop ? gAbove : gBelow;
    if (drawCell) for (let k = 0; k < R * C; k++) { const [x, y] = center(k); drawCell(gMarks, k, x, y, s, shownState); }
    const hintSet = new Set(hint ? hint.edges : []);
    // Result view: right, wrong (also a cross on a line), or not drawn yet.
    const resultMark = (e) => {
      if (state[e] === LINE) return solution[e] === LINE ? ' ok' : ' bad';
      if (solution[e] !== LINE) return '';
      return state[e] === CROSS ? ' bad' : ' miss';
    };
    const drawEdge = (e, [x1, y1], [x2, y2]) => {
      let v = state[e], cls = '';
      if (result) {
        cls = resultMark(e);
        v = solution[e] === LINE ? LINE : UNKNOWN;
      }
      if (hintSet.has(e)) cls += ' hint';
      if (fixedSet.has(e)) cls = ' given';
      if (v === LINE) el('line', { x1, y1, x2, y2, class: 'lp-line' + cls }, gLines);
      else if (v === CROSS) {
        const cx = (x1 + x2) / 2, cy = (y1 + y2) / 2, d = s * 0.09;
        el('path', { d: `M${cx - d} ${cy - d}L${cx + d} ${cy + d}M${cx + d} ${cy - d}L${cx - d} ${cy + d}`, class: 'lp-cross' + cls }, gLines);
      } else if (hintSet.has(e) || cls.includes('bad')) {
        el('line', { x1, y1, x2, y2, class: 'lp-ghost' + cls }, gLines);
      }
    };
    // Click target: left click cycles open, line, cross; right click back.
    const addHit = (e, [x1, y1], [x2, y2]) => {
      const hit = el('line', { x1, y1, x2, y2, class: 'lp-hit', 'stroke-width': s * 0.45 }, gHits);
      const cycle = (back) => {
        const order = back ? [UNKNOWN, CROSS, LINE] : [UNKNOWN, LINE, CROSS];
        state[e] = order[(order.indexOf(state[e]) + 1) % 3];
        onChange();
      };
      hit.addEventListener('click', () => cycle(false));
      hit.addEventListener('contextmenu', (ev) => { ev.preventDefault(); cycle(true); });
    };
    for (let e = 0; e < E; e++) {
      const p1 = center(ends[e][0]), p2 = center(ends[e][1]);
      drawEdge(e, p1, p2);
      if (!readonly && !shading && !fixedSet.has(e)) addHit(e, p1, p2);
    }
    if (shading && !readonly) addCells({ g: m.g, state, canShade, onChange }, gHits, s);
    return svg;
  }

  // Full game page. cfg: id, name, rules, size, solvedText,
  //   generate(n) -> p (with R, C, solution), encode, decode (no solution),
  //   model(p) -> { g, must, rule }, drawCell(p) -> fn for render,
  //   fixed(p) -> optional list of edges given as lines.
  //   canShade(p, k) -> optional: the player may shade cell k (adds the
  //     buttons Shade and Loop).
  //   full: the game offers the toggle "the loop visits every cell"
  //   (p.full; its generate(n, opts) reads opts.full).
  //   options, ruleNotes(p): more toggles of the game (see shell.js).
  function startGame(cfg) {
    const fixed = (p) => (cfg.fixed ? cfg.fixed(p) : []);
    const withFixed = (p, s) => { for (const e of fixed(p)) { s[e] = LINE; } return s; };
    PuzzleShell.start({
      id: cfg.id, name: cfg.name, rules: cfg.rules, size: cfg.size, solvedText: cfg.solvedText,
      controls: cfg.canShade
        ? 'Pick Shade or Loop below the board. Shade: click a cell to shade it, click again to clear it. Loop: click between two cells to draw a line, click again for a cross, again to clear. Right click cycles the other way.'
        : 'Click between two cells to draw a line, click again for a cross, again to clear. Right click cycles the other way.',
      modes: cfg.canShade && [{ id: 'shade', label: 'Shade' }, { id: 'line', label: 'Loop' }],
      options: [...(cfg.full ? [FULL_OPTION] : []), ...(cfg.options || [])],
      changeRules: cfg.changeRules,
      ruleNotes: (p) => [...(p.full ? [FULL_NOTE] : []), ...(cfg.ruleNotes ? cfg.ruleNotes(p) : [])],
      generate: cfg.generate,
      encode: (p) => (p.full ? { ...cfg.encode(p), f: 1 } : cfg.encode(p)),
      decode(d) {
        const p = cfg.decode(d);
        if (cfg.full && d.f === 1) p.full = true;
        // Logic alone gives the unique answer when it finishes.
        const byLogic = logicSolve(cfg.model(p));
        if (solvedBy(byLogic)) {
          p.solution = Uint8Array.from(byLogic, (v) => (v === LINE ? LINE : CROSS));
          if (complete(cfg.model(p), p.solution)) return p;
        }
        const res = solve(cfg.model(p), 2, 50000);
        if (res.solutions.length !== 1) throw new Error('Puzzle has no unique solution');
        p.solution = res.solutions[0];
        return p;
      },
      newState: (p) => withFixed(p, new Uint8Array(grid(p.R, p.C).E)),
      saveState: (s) => Array.from(s).join(''),
      loadState(p, v) {
        const s = new Uint8Array(grid(p.R, p.C).E);
        if (typeof v === 'string' && v.length === s.length) for (let i = 0; i < s.length; i++) s[i] = Number(v[i]) % 3;
        return withFixed(p, s);
      },
      render: (p, s, opts) => render(cfg.model(p), s, { ...opts, solution: p.solution, fixed: fixed(p), canShade: cfg.canShade && ((k) => cfg.canShade(p, k)) },
        cfg.drawCell ? cfg.drawCell(p) : null, cfg.drawOnTop),
      check(p, s) {
        const m = cfg.model(p);
        const t = Uint8Array.from(s, (v) => (v === LINE ? LINE : CROSS));
        return complete(m, t) && settle(m, t);
      },
      hints: (p, s) => hints(cfg.model(p), s, p.solution),
      applyHint(p, s, h) { for (const e of h.edges) { s[e] = h.v; } withFixed(p, s); },
    });
  }

  // Straight legs out of cell k: for each side with a line, how far the
  // line runs straight from k, and whether it surely stops there.
  // Returns { dirs, legs: [{ len, final }], turn } (turn: null if unknown).
  function legs(g, s, k) {
    const step = [-g.C, g.C, -1, 1];
    const dirs = [0, 1, 2, 3].filter((d) => g.cellEdges[k][d] >= 0 && s[g.cellEdges[k][d]] === LINE);
    const out = dirs.map((d) => {
      let x = k, len = 0;
      while (true) {
        const e = g.cellEdges[x][d];
        if (e < 0 || s[e] === CROSS) return { len, final: true };
        if (s[e] === UNKNOWN) return { len, final: false };
        x += step[d];
        len++;
      }
    });
    const turn = dirs.length === 2 ? (dirs[0] >> 1) !== (dirs[1] >> 1) : null;
    return { dirs, legs: out, turn };
  }

  // Walk the vertices of a tour solution in visit order, randomly shifted.
  function tourOrder(sol, g, n) {
    const next = Array.from({ length: n * n }, () => []);
    for (let e = 0; e < g.E; e++) {
      if (sol[e] === LINE) {
        const [a, b] = g.ends[e];
        next[a].push(b);
        next[b].push(a);
      }
    }
    const order = [0];
    for (let prev = -1, cur = 0; order.length < n * n;) {
      const nx = next[cur].find((x) => x !== prev);
      prev = cur;
      cur = nx;
      order.push(cur);
    }
    const shift = Math.floor(Math.random() * order.length);
    return order.slice(shift).concat(order.slice(0, shift));
  }

  // For EntryExit and DoubleBack: enforce exact number of region border crossings.
  function stepBorder(edges, limit, s, log, msgCross, msgLine) {
    const lines = edges.filter((e) => s[e] === LINE).length;
    const open = edges.filter((e) => s[e] === UNKNOWN);
    if (lines > limit) return broken(log, 'the loop crosses a region border too often');
    if (lines + open.length < limit) return broken(log, 'the loop can not cross a region border often enough');
    if (!open.length) return 0;
    if (lines === limit) {
      for (const e of open) s[e] = CROSS;
      if (log) log.push({ edges: open, v: CROSS, reason: msgCross });
      return open.length;
    }
    if (lines + open.length === limit) {
      for (const e of open) s[e] = LINE;
      if (log) log.push({ edges: open, v: LINE, reason: msgLine });
      return open.length;
    }
    return 0;
  }

  return { UNKNOWN, LINE, CROSS, broken, gameRule, wrongEdges, shortTry, tryHint, deepTry, explained, sidesText, fullLoop, fullSize, mustOf, grid, randomTour, legs, settle, firstChange, lookahead, tryEdges, solve, logicSolve, solvedBy, randomLoop, paths, complete, hints, render, startGame, tourOrder, stepBorder };
})();
