// Shared engine for "divide the grid into regions" puzzles where regions
// are judged by game rules (Araf, Square Jam, Firumatto, ...). The player
// draws walls on grid lines, like in Galaxies. Exposes the global `Parts`.
//
// A puzzle is { R, C, clues } (clues: Int16Array per cell, 0 = none).
// Game config:
//   maxSize(p)               largest region size
//   grow(p, cells)           optional: false if a growing region can never
//                            become valid (pruning)
//   region(p, cells, id)     true if a finished region is fine; `id` holds
//                            the region number of every cell placed so far
//                            (-1 = open), for rules about neighbours
//   candidates(p, k, id)     optional: list the possible regions whose first
//                            cell is k (instead of growing them)
//   skip(p, k)               optional: cell k may stay outside all regions
//                            (adds the buttons Empty and Wall)
//   shades                   true: such cells are called shaded, not empty
//   outside(p, k, id)        optional: false if k may not stay outside now
//   blocked(p, k)            optional: cell k is always outside (black cell)
//   final(p, id)             optional whole-board check
//   split(R, C)              random answer: list of regions (cell lists);
//                            cells in no region stay outside
//   clues(p, regions)        fill p.clues for the answer
//   thin                     false: keep all clues
//   reroll(p, cells)         optional: new random clues for one region
//   moveClues                true: a clue may sit in any cell of its region
//                            (used to make a board unique)
//   cellText(p, k)           text for a clue cell
//   boardSize(n)             optional: board side for menu size n
//   hoodCap                  optional: search steps when a hint checks all
//                            neighbours of a room at once (default 60;
//                            more for rules that count neighbours)
//   encodeExtra / decodeExtra(p, x), decorate(p, k, g, x, y, s) optional
//   givenWalls(p)            optional: edges given as walls (p.given). The
//                            maker then adds walls until the answer is
//                            unique. region and grow must respect them.
//   options                  optional special rules [{ id, label, note }],
//                            off by default. When on, p[id] is true (also
//                            in the share code); split(R, C, p) sees it.
// Walls: edge e between cells like Loop.grid (horizontal edges first).
// The player's marks per edge: 0 open, 1 wall, 2 link (both cells are in
// one room). Links are notes: the answer needs only the walls.

const Parts = (() => {
  const WALL = 1, LINK = 2;

  function nbs(R, C, k) {
    const r = Math.floor(k / C), c = k % C, out = [];
    if (r > 0) out.push(k - C);
    if (r < R - 1) out.push(k + C);
    if (c > 0) out.push(k - 1);
    if (c < C - 1) out.push(k + 1);
    return out;
  }

  // Region number per cell -> wall per edge (1 = wall).
  function wallsOf(R, C, id) {
    const E = R * (C - 1) + (R - 1) * C;
    const w = new Uint8Array(E);
    for (let r = 0; r < R; r++) for (let c = 0; c < C - 1; c++) {
      const a = id[r * C + c], b = id[r * C + c + 1];
      w[r * (C - 1) + c] = a !== b || a < 0 ? 1 : 0;
    }
    for (let r = 0; r < R - 1; r++) for (let c = 0; c < C; c++) {
      const a = id[r * C + c], b = id[(r + 1) * C + c];
      w[R * (C - 1) + r * C + c] = a !== b || a < 0 ? 1 : 0;
    }
    return w;
  }

  // Counts solutions (region number per cell, -2 = outside).
  function solve(cfg, p, stopAt = 2, maxNodes = 30000) {
    const N = p.R * p.C;
    const st = { cfg, p, N, id: new Int32Array(N).fill(-1), max: cfg.maxSize(p), out: [], nodes: 0, count: 0, stopAt, maxNodes };
    searchNext(st);
    return { solutions: st.out, capped: st.nodes > maxNodes };
  }

  const enough = (st) => st.out.length >= st.stopAt;

  // Fills the first free cell in every possible way (depth first).
  function searchNext(st) {
    if (enough(st) || ++st.nodes > st.maxNodes) return;
    const { cfg, p, id } = st;
    let k = 0;
    while (k < st.N && id[k] !== -1) k++;
    if (k === st.N) {
      if (!cfg.final || cfg.final(p, id)) st.out.push(Int32Array.from(id));
      return;
    }
    if (cfg.blocked?.(p, k)) { leaveOut(st, k); return; }
    if (cfg.skip?.(p, k) && (!cfg.outside || cfg.outside(p, k, id))) {
      leaveOut(st, k);
      if (enough(st)) return;
    }
    const me = st.count++;
    // A game may list whole regions with k as their first cell.
    if (cfg.candidates) tryCandidates(st, k, me);
    else growFrom(st, k, me);
    st.count--;
  }

  // Cell k belongs to no region (-2); search on.
  function leaveOut(st, k) {
    st.id[k] = -2;
    searchNext(st);
    st.id[k] = -1;
  }

  function tryCandidates(st, k, me) {
    const { cfg, p, id } = st;
    for (const cells of cfg.candidates(p, k, id)) {
      if (cells.some((x) => id[x] !== -1 || (cfg.blocked?.(p, x)))) continue;
      cells.forEach((x) => { id[x] = me; });
      if (cfg.region(p, cells, id)) searchNext(st);
      cells.forEach((x) => { id[x] = -1; });
      if (enough(st)) break;
    }
  }

  // Grow connected regions that contain k (k is their first cell).
  function growFrom(st, k, me) {
    st.id[k] = me;
    grow(st, k, me, [k], new Set());
    st.id[k] = -1;
  }

  function grow(st, k, me, cells, seen) {
    if (enough(st) || st.nodes > st.maxNodes) return;
    const { cfg, p, id } = st;
    const key = cells.slice().sort((a, b) => a - b).join(',');
    if (seen.has(key)) return;
    seen.add(key);
    if (cfg.grow && !cfg.grow(p, cells)) return;
    if (cfg.region(p, cells, id)) searchNext(st);
    if (cells.length >= st.max) return;
    for (const j of frontier(st, cells, k)) {
      cells.push(j); id[j] = me;
      grow(st, k, me, cells, seen);
      cells.pop(); id[j] = -1;
      if (enough(st)) return;
    }
  }

  // Free cells next to the region (after k, not blocked).
  function frontier(st, cells, k) {
    const { cfg, p, id } = st;
    const front = new Set();
    for (const x of cells) for (const j of nbs(p.R, p.C, x)) if (id[j] === -1 && j > k && !(cfg.blocked?.(p, j))) front.add(j);
    return front;
  }

  // Edges next to a blocked cell are walls from the start.
  function fixedEdges(cfg, p) {
    const out = cfg.givenWalls ? [...cfg.givenWalls(p)] : [];
    if (!cfg.blocked) return out;
    const { R, C } = p;
    const either = (a, b) => cfg.blocked(p, a) || cfg.blocked(p, b);
    for (let r = 0; r < R; r++) for (let c = 0; c < C - 1; c++) if (either(r * C + c, r * C + c + 1)) out.push(r * (C - 1) + c);
    for (let r = 0; r < R - 1; r++) for (let c = 0; c < C; c++) if (either(r * C + c, (r + 1) * C + c)) out.push(R * (C - 1) + r * C + c);
    return out;
  }

  function unique(cfg, p, maxNodes = 30000) {
    const r = solve(cfg, p, 2, maxNodes);
    return r.solutions.length === 1 && !r.capped ? r.solutions[0] : null;
  }

  function generate(cfg, n, opts = {}) {
    const deadline = Date.now() + 8000;
    const flags = (cfg.options || []).filter((o) => opts[o.id]).map((o) => o.id);
    while (Date.now() < deadline) {
      const p = generateOnce(cfg, n, deadline, flags);
      if (p) return p;
    }
    return null;
  }

  // One try: regions, clues, a unique answer. Returns the puzzle or null.
  function generateOnce(cfg, n, deadline, flags = []) {
    const R = n, C = n;
    const p = { R, C, clues: new Int16Array(R * C) };
    for (const id of flags) p[id] = true;
    const regions = cfg.split(R, C, p);
    if (!regions) return null;
    if (cfg.clues(p, regions) === false) return null;
    let r = solve(cfg, p, 2, 30000);
    if (cfg.moveClues) r = fixByMovingClues(cfg, p, regions, r, deadline);
    if (cfg.reroll) r = fixByReroll(cfg, p, regions, r, deadline);
    if (cfg.givenWalls) r = fixByWalls(cfg, p, regions, r, deadline);
    let sol = r.solutions.length === 1 && !r.capped ? r.solutions[0] : null;
    if (!sol) return null;
    if (cfg.thin !== false) sol = thinClues(cfg, p, sol);
    p.solution = sol;
    p.walls = wallsOf(R, C, sol);
    if (cfg.givenWalls) thinWalls(cfg, p);
    return p;
  }

  // Region number of each cell in the generated answer (-2: none).
  function answerIds(p, regions) {
    const ans = new Int32Array(p.R * p.C).fill(-2);
    regions.forEach((cells, i) => cells.forEach((x) => { ans[x] = i; }));
    return ans;
  }

  const twoAnswers = (r) => !r.capped && r.solutions.length === 2;

  // A second answer: move a clue inside its region to a cell where the
  // other answer differs (only for games whose clue value does not
  // depend on its cell). Repeat while that helps.
  function fixByMovingClues(cfg, p, regions, r, deadline) {
    const ans = answerIds(p, regions);
    for (let fix = 0; fix < 40 && twoAnswers(r) && Date.now() < deadline; fix++) {
      const other = r.solutions.find((x) => x.some((v, k) => (v === -2) !== (ans[k] === -2) || (v >= 0 && ans[k] >= 0 && x[k] !== x[regions[ans[k]][0]])));
      if (!other || !moveOneClue(p, regions, other)) break;
      r = solve(cfg, p, 2, 30000);
    }
    return r;
  }

  // Moves one clue to a cell of its region where `other` differs.
  function moveOneClue(p, regions, other) {
    for (const cells of PuzzleShell.shuffle(regions.slice())) {
      const at = cells.find((x) => p.clues[x]);
      const to = cells.filter((x) => x !== at && other[x] !== other[at]);
      if (!to.length) continue;
      const x = to[Math.floor(Math.random() * to.length)];
      p.clues[x] = p.clues[at];
      p.clues[at] = 0;
      return true;
    }
    return false;
  }

  // Or re-roll the clues of one region that the other answer splits.
  function fixByReroll(cfg, p, regions, r, deadline) {
    const ans = answerIds(p, regions);
    for (let fix = 0; fix < 40 && twoAnswers(r) && Date.now() < deadline; fix++) {
      const other = r.solutions.find((x) => x.some((v, k) => ans[k] >= 0 && x[k] !== x[regions[ans[k]][0]]));
      if (!other) break;
      const bad = regions.filter((cells) => cells.some((x) => other[x] !== other[cells[0]]));
      cfg.reroll(p, bad[Math.floor(Math.random() * bad.length)]);
      r = solve(cfg, p, 2, 30000);
    }
    return r;
  }

  // Or give a wall of the answer that the other answer lacks. Such a wall
  // always exists: both answers have one region per clue.
  function fixByWalls(cfg, p, regions, r, deadline) {
    const walls = wallsOf(p.R, p.C, answerIds(p, regions));
    for (let fix = 0; fix < 60 && twoAnswers(r) && Date.now() < deadline; fix++) {
      const alt = wallsOf(p.R, p.C, r.solutions.find((x) => wallsOf(p.R, p.C, x).some((v, e) => v !== walls[e])));
      const spots = [...walls.keys()].filter((e) => walls[e] && !alt[e]);
      p.given.push(spots[Math.floor(Math.random() * spots.length)]);
      r = solve(cfg, p, 2, 30000);
    }
    return r;
  }

  // Fewer given walls while the answer stays unique (within a time budget).
  function thinWalls(cfg, p) {
    const stop = Date.now() + 1500;
    for (const e of PuzzleShell.shuffle(p.given.slice())) {
      if (Date.now() > stop) break;
      const keep = p.given;
      p.given = keep.filter((x) => x !== e);
      if (!unique(cfg, p)) p.given = keep;
    }
    p.given.sort((a, b) => a - b);
  }

  // Thin clues within a time budget; extra clues are fine. Returns the answer.
  function thinClues(cfg, p, sol) {
    const stop = Date.now() + 1500;
    for (const k of PuzzleShell.shuffle([...new Array(p.R * p.C).keys()])) {
      if (!p.clues[k]) continue;
      const keep = p.clues[k];
      p.clues[k] = 0;
      const s2 = unique(cfg, p);
      if (s2) sol = s2; else p.clues[k] = keep;
      if (Date.now() > stop) break;
    }
    return sol;
  }

  const NS = 'http://www.w3.org/2000/svg';
  function el(name, attrs, parent) {
    const e = document.createElementNS(NS, name);
    for (const a in attrs) e.setAttribute(a, attrs[a]);
    if (parent) parent.appendChild(e);
    return e;
  }

  // Result marks of a wall edge: right, wrong, or not drawn yet.
  function resultEdgeClass(cls, wall, mine, isFixed) {
    if (!wall && mine) return 'gx-wall bad';
    if (isFixed) return cls;
    if (mine) return cls + ' ok';
    return wall ? cls + ' miss' : cls;
  }

  function render(cfg, p, state, opts = {}) {
    const { R, C, walls } = p;
    const { readonly, result, hint, onChange, mode } = opts;
    const shading = mode === 'shade';
    const s = Math.max(26, Math.min(46, Math.floor((Math.min(window.innerWidth, 900) - 40) / C)));
    // Room for the labels (A, B, … on top; 1, 2, … on the left): the
    // hints name cells like "B2".
    const L = PuzzleShell.SVG_LABEL;
    const svg = el('svg', { width: C * s + 4 + L, height: R * s + 4 + L, class: 'gx-board pt-board' + (readonly ? ' readonly' : '') });
    PuzzleShell.svgLabels(svg, R, C, s);
    const g = el('g', { transform: `translate(${L + 2} ${L + 2})` }, svg);
    el('rect', { x: 0, y: 0, width: C * s, height: R * s, class: 'gx-bg' }, g);
    // Cells outside all regions (in the solution view) are shaded.
    // While playing, so are cells walled in on their own.
    drawOutside(p, g, s, result ? (k) => p.solution[k] === -2 : (k) => walledIn(cfg, p, state, k));
    const hintSet = new Set(hint ? hint.edges : []);
    const fixed = new Set(fixedEdges(cfg, p)), given = new Set(cfg.givenWalls ? cfg.givenWalls(p) : []);
    // Class of edge e: wall or grid, with the result marks.
    const edgeClass = (e) => {
      const wall = result ? walls[e] : state[e] === WALL;
      let cls = wall ? 'gx-wall' : 'gx-grid';
      if (given.has(e)) cls += ' given';
      if (result) cls = resultEdgeClass(cls, walls[e], state[e] === WALL, fixed.has(e));
      return hintSet.has(e) ? cls + ' hint' : cls;
    };
    for (const [e, x1, y1, x2, y2] of edgeLines(R, C, s)) {
      el('line', { x1, y1, x2, y2, class: edgeClass(e) }, g);
      if (!result && state[e] === LINK) drawLink(g, s, (x1 + x2) / 2, (y1 + y2) / 2, x1 === x2, hintSet.has(e));
      if (!readonly && !shading && !fixed.has(e)) {
        const hit = el('line', { x1, y1, x2, y2, class: 'gx-hit', 'stroke-width': s * 0.35 }, g);
        hit.addEventListener('click', () => { state[e] = (state[e] + 1) % 3; onChange(); });
      }
    }
    if (shading && !readonly) addCells(cfg, p, state, g, s, onChange);
    el('rect', { x: 0, y: 0, width: C * s, height: R * s, class: 'gx-frame', 'pointer-events': 'none' }, g);
    drawClues(cfg, p, g, s);
    return svg;
  }

  // A link: a short line across the grid line at (x, y), from cell to cell.
  function drawLink(g, s, x, y, upright, hinted) {
    const d = s * 0.16;
    const line = upright ? { x1: x - d, y1: y, x2: x + d, y2: y } : { x1: x, y1: y - d, x2: x, y2: y + d };
    el('line', { ...line, class: hinted ? 'pt-link hint' : 'pt-link', 'pointer-events': 'none' }, g);
  }

  // Every edge with its line: [e, x1, y1, x2, y2] for cell size s.
  function edgeLines(R, C, s) {
    const edges = [];
    for (let r = 0; r < R; r++) for (let c = 0; c < C - 1; c++) edges.push([r * (C - 1) + c, (c + 1) * s, r * s, (c + 1) * s, (r + 1) * s]);
    for (let r = 0; r < R - 1; r++) for (let c = 0; c < C; c++) edges.push([R * (C - 1) + r * C + c, c * s, (r + 1) * s, (c + 1) * s, (r + 1) * s]);
    return edges;
  }

  // May the player leave cell k outside all regions?
  const canSkip = (cfg, p, k) => Boolean(cfg.skip?.(p, k)) && !cfg.blocked?.(p, k);
  const sidesOf = (p, k) => nbs(p.R, p.C, k).map((j) => edgeOf(p.C, p.R, Math.min(j, k), Math.max(j, k)));
  // Is cell k walled in on its own, so outside all regions?
  const walledIn = (cfg, p, state, k) => canSkip(cfg, p, k) && sidesOf(p, k).every((e) => state[e] === WALL);

  // Walls cell k in, or clears its walls again. Clearing keeps the walls
  // of black cells and of other cells walled in on their own.
  function toggleCell(cfg, p, state, k) {
    if (!walledIn(cfg, p, state, k)) {
      for (const e of sidesOf(p, k)) state[e] = 1;
      return;
    }
    const free = nbs(p.R, p.C, k).filter((j) => !cfg.blocked?.(p, j) && !walledIn(cfg, p, state, j));
    for (const j of free) state[edgeOf(p.C, p.R, Math.min(j, k), Math.max(j, k))] = 0;
  }

  // Click targets: the cells that may stay outside.
  function addCells(cfg, p, state, g, s, onChange) {
    for (let k = 0; k < p.R * p.C; k++) {
      if (!canSkip(cfg, p, k)) continue;
      const x = (k % p.C) * s, y = Math.floor(k / p.C) * s;
      const hit = el('rect', { x, y, width: s, height: s, class: 'gx-tap', 'data-k': k }, g);
      hit.addEventListener('click', () => { toggleCell(cfg, p, state, k); onChange(); });
    }
  }

  // Shades every cell k with isOut(k).
  function drawOutside(p, g, s, isOut) {
    for (let k = 0; k < p.R * p.C; k++) {
      if (isOut(k)) el('rect', { x: (k % p.C) * s, y: Math.floor(k / p.C) * s, width: s, height: s, class: 'pt-out' }, g);
    }
  }

  // Clue texts and the game's own marks in the cells.
  function drawClues(cfg, p, g, s) {
    for (let k = 0; k < p.R * p.C; k++) {
      const x = (k % p.C) * s + s / 2, y = Math.floor(k / p.C) * s + s / 2;
      if (cfg.decorate) cfg.decorate(p, k, g, x, y, s);
      const text = p.clues[k] ? cfg.cellText(p, k) : '';
      if (text !== '') el('text', { x, y, 'font-size': s * 0.42, class: 'pt-clue' }, g).textContent = text;
    }
  }

  // Edge number between two side neighbours a < b (layout of wallsOf).
  function edgeOf(C, R, a, b) {
    return b === a + 1 ? Math.floor(a / C) * (C - 1) + (a % C) : R * (C - 1) + a;
  }

  // Every room that fits the rules on its own and crosses no drawn wall.
  // A room is a sorted cell list; `out` marks a cell left outside all
  // rooms. Returns null when there are too many to list.
  function allRooms(cfg, p, state, limit = 150000) {
    const { R, C } = p, N = R * C;
    const id = new Int32Array(N).fill(-1);
    const wall = (a, b) => state[edgeOf(C, R, Math.min(a, b), Math.max(a, b))] === 1;
    const fits = (cells) => {
      cells.forEach((x) => { id[x] = 0; });
      const ok = cfg.region(p, cells, id);
      cells.forEach((x) => { id[x] = -1; });
      return ok;
    };
    const ctx = { cfg, p, R, C, id, wall, fits, rooms: [], nodes: 0, limit };
    for (let k = 0; k < N; k++) {
      if (cfg.blocked?.(p, k)) continue;
      if (cfg.skip?.(p, k)) ctx.rooms.push({ cells: [k], out: true });
      const ok = cfg.candidates ? listedRooms(ctx, k) : grownRooms(ctx, k);
      if (!ok) return null;
    }
    return ctx.rooms;
  }

  // Rooms of cell k from the game's own list. False when over the limit.
  function listedRooms(ctx, k) {
    const { cfg, p, R, C, wall } = ctx;
    const crosses = (cells) => {
      const set = new Set(cells);
      return cells.some((x) => nbs(R, C, x).some((j) => set.has(j) && wall(x, j)));
    };
    for (const cells of cfg.candidates(p, k, ctx.id)) {
      if (++ctx.nodes > ctx.limit) return false;
      if (cells.some((x) => cfg.blocked?.(p, x)) || crosses(cells)) continue;
      if (ctx.fits(cells)) ctx.rooms.push({ cells: cells.slice().sort((a, b) => a - b) });
    }
    return true;
  }

  // Rooms whose first cell is k, grown along sides without a wall.
  // False when over the limit.
  function grownRooms(ctx, k) {
    const { cfg, p, R, C, wall } = ctx;
    const seen = new Set(), max = cfg.maxSize(p);
    const open = (x, j, cells) => j > k && !cells.includes(j) && !cfg.blocked?.(p, j) && !wall(x, j);
    const growRoom = (cells) => {
      const key = cells.slice().sort((a, b) => a - b).join(',');
      if (seen.has(key)) return true;
      seen.add(key);
      if (++ctx.nodes > ctx.limit) return false;
      if (cfg.grow && !cfg.grow(p, cells)) return true;
      if (ctx.fits(cells)) ctx.rooms.push({ cells: key.split(',').map(Number) });
      if (cells.length >= max) return true;
      const front = new Set();
      for (const x of cells) for (const j of nbs(R, C, x)) if (open(x, j, cells)) front.add(j);
      return [...front].every((j) => {
        cells.push(j);
        const ok = growRoom(cells);
        cells.pop();
        return ok;
      });
    };
    return growRoom([k]);
  }

  // Room logic from the drawn walls only (boards up to 64 cells). Each
  // room is a bit mask (lo: cells 0-31, hi: 32-63). Edge facts: 1 wall,
  // 2 same room (the board can not show this, the hint text says it).
  function roomModel(cfg, p, state) {
    const { R, C } = p, N = R * C;
    if (N > 64) return null;
    const rooms = allRooms(cfg, p, state);
    if (!rooms) return null;
    const n = rooms.length;
    const lo = new Uint32Array(n), hi = new Uint32Array(n);
    rooms.forEach((rm, i) => {
      for (const x of rm.cells) { if (x < 32) lo[i] |= 1 << x; else hi[i] |= 1 << (x - 32); }
    });
    const { inner, rim } = roomEdges(R, C, rooms);
    const byCell = Array.from({ length: N }, () => []);
    rooms.forEach((rm, i) => { for (const x of rm.cells) byCell[x].push(i); });
    const ends = [];
    for (let a = 0; a < N; a++) for (const b of nbs(R, C, a)) if (b > a) ends[edgeOf(C, R, a, b)] = [a, b];
    const live = (k) => !cfg.blocked?.(p, k);
    // Live cells next to each room.
    const side = rooms.map((rm) => {
      const set = new Set(rm.cells), out = new Set();
      for (const x of rm.cells) for (const j of nbs(R, C, x)) if (!set.has(j) && live(j)) out.add(j);
      return [...out];
    });
    return { cfg, p, R, C, N, rooms, lo, hi, inner, rim, byCell, ends, live, side, pairs: new Map(), base: new Int32Array(N).fill(-1), baseRoom: new Int32Array(N).fill(-1), baseKey: '' };
  }

  // Per room: its edges inside (inner) and on its border (rim). A cell
  // left outside has walls all round: no edge may join it.
  function roomEdges(R, C, rooms) {
    const inner = [], rim = [];
    for (const rm of rooms) {
      const set = new Set(rm.cells), inE = [], rimE = [];
      for (const x of rm.cells) for (const j of nbs(R, C, x)) {
        const e = edgeOf(C, R, Math.min(x, j), Math.max(x, j));
        if (!set.has(j)) rimE.push(e);
        else if (x < j) inE.push(e);
      }
      inner.push(inE);
      rim.push(rimE);
    }
    return { inner, rim };
  }

  // Places every fixed room (the only room left for one of its cells)
  // in m.base; the pair results are kept only while the base stays.
  function setBase(m, alive) {
    const base = new Int32Array(m.N).fill(-1), baseRoom = new Int32Array(m.N).fill(-1);
    for (let x = 0; x < m.N; x++) {
      if (baseRoom[x] !== -1) continue;
      const left = m.byCell[x].filter((i) => alive[i]);
      if (left.length !== 1) continue;
      for (const y of m.rooms[left[0]].cells) { base[y] = m.rooms[left[0]].out ? -2 : left[0]; baseRoom[y] = left[0]; }
    }
    const key = baseRoom.join(',');
    if (key !== m.baseKey) { m.base = base; m.baseRoom = baseRoom; m.baseKey = key; m.pairs = new Map(); }
  }

  // Can every side cell of room i get a room at once, so that room i and
  // these rooms all follow the rules? A small search; when it runs too
  // long the answer is yes (no step is made from it).
  function hoodOk(m, i, alive, cap = m.cfg.hoodCap || 60) {
    const { rooms, cfg, p } = m;
    const id = Int32Array.from(m.base);
    const put = (r, g) => { for (const x of rooms[r].cells) id[x] = rooms[r].out ? -2 : g; };
    const take = (r) => { for (const x of rooms[r].cells) id[x] = m.base[x]; };
    const fits = (r) => (rooms[r].out ? !cfg.outside || cfg.outside(p, rooms[r].cells[0], id) : cfg.region(p, rooms[r].cells, id));
    const clash = (r) => rooms[r].cells.some((x) => id[x] !== -1 && m.baseRoom[x] !== r);
    if (clash(i)) return false;
    put(i, rooms.length);
    const ys = m.side[i], chosen = [];
    let nodes = 0;
    const go = (n) => {
      if (++nodes > cap) return true;
      while (n < ys.length && id[ys[n]] !== -1) n++;
      if (n === ys.length) return fits(i) && chosen.every(fits);
      for (const j of m.byCell[ys[n]]) {
        if (!alive[j] || clash(j)) continue;
        put(j, rooms.length + 1 + chosen.length);
        chosen.push(j);
        const ok = go(n + 1);
        chosen.pop();
        take(j);
        if (ok) return true;
      }
      return false;
    };
    // Side cells already in a fixed room need nothing.
    return go(0);
  }

  // Two rooms without a shared cell.
  const apart = (m, i, j) => !(m.lo[i] & m.lo[j]) && !(m.hi[i] & m.hi[j]);

  // Do rooms i and j fit side by side (the game's region rule, with
  // only these two rooms placed)? Kept per pair.
  function pairOk(m, i, j) {
    const key = i < j ? i * m.rooms.length + j : j * m.rooms.length + i;
    let v = m.pairs.get(key);
    if (v === undefined) {
      // Fixed rooms are placed too (m.base), so rules that count
      // neighbours see them.
      // A room that overlaps another fixed room can not be.
      const clash = (r) => m.rooms[r].cells.some((x) => m.baseRoom[x] >= 0 && m.baseRoom[x] !== r);
      if (clash(i) || clash(j)) { m.pairs.set(key, false); return false; }
      const id = Int32Array.from(m.base);
      const put = (rm, g) => { for (const x of rm.cells) id[x] = rm.out ? -2 : g; };
      // Ids above all room numbers (fixed rooms use their own number).
      put(m.rooms[i], m.rooms.length);
      if (j !== i) put(m.rooms[j], m.rooms.length + 1);
      // A cell left outside follows the game's outside rule (if any).
      const ok = (rm) => (rm.out ? !m.cfg.outside || m.cfg.outside(m.p, rm.cells[0], id) : m.cfg.region(m.p, rm.cells, id));
      v = ok(m.rooms[i]) && ok(m.rooms[j]);
      m.pairs.set(key, v);
    }
    return v;
  }

  // Applies the facts and stops at the first round with new facts.
  // Returns { log, bad, round }: log lists the new facts ([edge, fact]);
  // bad names a cell with no room left (or -1 for a broken whole-board
  // rule). alive: rooms still possible, changed in place. Round 0 looks
  // only at the marks on the board. Later rounds also drop rooms that
  // leave a cell next to them without a room.
  function settleRooms(m, facts, alive, maxRounds) {
    const log = [];
    for (let round = 0; round < maxRounds; round++) {
      let changed = dropByFacts(m, facts, alive);
      const masks = cellMasks(m, alive);
      if (masks.bad !== null) return { log, bad: masks.bad, round };
      edgeFacts(m, facts, masks, log);
      if (log.length) return { log, bad: null, round };
      if (round + 1 === maxRounds) break;
      changed = dropByOwners(m, alive, masks) || changed;
      // Rooms that are the only one left for a cell are fixed.
      setBase(m, alive);
      changed = dropByNeighbours(m, alive) || changed;
      if (!changed) break;
    }
    return { log, bad: finalBroken(m, facts) ? -1 : null, round: 0 };
  }

  // Kill rooms that cross a wall fact or leave out a same-room fact.
  function dropByFacts(m, facts, alive) {
    let changed = false;
    for (let i = 0; i < m.rooms.length; i++) {
      if (!alive[i]) continue;
      if (m.inner[i].some((e) => facts[e] === 1) || m.rim[i].some((e) => facts[e] === 2)) { alive[i] = 0; changed = true; }
    }
    return changed;
  }

  // Per cell x: cells surely in its room (core) and cells it may reach
  // (reach), as bit masks. bad: a cell with no room left, else null.
  function cellMasks(m, alive) {
    const { N, lo, hi, byCell, live } = m;
    const coreLo = new Uint32Array(N).fill(0xffffffff), coreHi = new Uint32Array(N).fill(0xffffffff);
    const reachLo = new Uint32Array(N), reachHi = new Uint32Array(N);
    for (let x = 0; x < N; x++) {
      if (!live(x)) continue;
      const left = byCell[x].filter((i) => alive[i]);
      if (!left.length) return { bad: x };
      for (const i of left) {
        coreLo[x] &= lo[i]; coreHi[x] &= hi[i];
        reachLo[x] |= lo[i]; reachHi[x] |= hi[i];
      }
    }
    const bit = (L, H, x, y) => (y < 32 ? (L[x] >>> y) & 1 : (H[x] >>> (y - 32)) & 1) === 1;
    return { bad: null, core: (x, y) => bit(coreLo, coreHi, x, y), reach: (x, y) => bit(reachLo, reachHi, x, y) };
  }

  // New edge facts: a wall where no room joins the two cells, same room
  // where every room does.
  function edgeFacts(m, facts, masks, log) {
    for (let e = 0; e < facts.length; e++) {
      if (facts[e] || !m.ends[e]) continue;
      const [a, b] = m.ends[e];
      if (!m.live(a) || !m.live(b)) continue;
      let f = 0;
      if (!masks.reach(a, b)) f = 1;
      else if (masks.core(a, b)) f = 2;
      if (!f) continue;
      facts[e] = f;
      log.push([e, f]);
    }
  }

  // Owners of each cell c (bit masks): the cells y whose room surely
  // holds c.
  function ownersOf(m, masks) {
    const ownLo = new Uint32Array(m.N), ownHi = new Uint32Array(m.N);
    const add = (c, y) => { if (y < 32) ownLo[c] |= 1 << y; else ownHi[c] |= 1 << (y - 32); };
    for (let y = 0; y < m.N; y++) {
      if (!m.live(y)) continue;
      for (let c = 0; c < m.N; c++) if (masks.core(y, c)) add(c, y);
    }
    return { ownLo, ownHi };
  }

  // Kill a room that takes a cell surely in the room of y, without y.
  function dropByOwners(m, alive, masks) {
    const { lo, hi, rooms } = m;
    const { ownLo, ownHi } = ownersOf(m, masks);
    let changed = false;
    for (let i = 0; i < rooms.length; i++) {
      if (!alive[i]) continue;
      if (rooms[i].cells.some((c) => (ownLo[c] & ~lo[i]) || (ownHi[c] & ~hi[i]))) { alive[i] = 0; changed = true; }
    }
    return changed;
  }

  // Kill a room when a side cell has no room left beside it (rules
  // between neighbour rooms), or when all side cells can not get rooms
  // at once (rules that count neighbours).
  function dropByNeighbours(m, alive) {
    let changed = false;
    const besideOk = (i, y) => m.byCell[y].some((j) => alive[j] && apart(m, i, j) && pairOk(m, i, j));
    for (let i = 0; i < m.rooms.length; i++) {
      if (alive[i] && (!pairOk(m, i, i) || !m.side[i].every((y) => besideOk(i, y)))) { alive[i] = 0; changed = true; }
    }
    for (let i = 0; i < m.rooms.length; i++) {
      if (alive[i] && !hoodOk(m, i, alive)) { alive[i] = 0; changed = true; }
    }
    return changed;
  }

  // True when every edge is decided and the whole board breaks the
  // game's final rule.
  function finalBroken(m, facts) {
    if (!m.cfg.final) return false;
    const open = (f, e) => !f && m.ends[e] && m.live(m.ends[e][0]) && m.live(m.ends[e][1]);
    if (facts.some(open)) return false;
    return !m.cfg.final(m.p, idFromFacts(m, facts));
  }

  // Region number per cell from decided edge facts (-2 = outside).
  function idFromFacts(m, facts) {
    const { R, C, N, p, cfg } = m;
    const id = new Int32Array(N).fill(-1);
    const fact = (x, j) => facts[edgeOf(C, R, Math.min(x, j), Math.max(x, j))];
    // A lone cell walled in all round that can not be a room stays outside.
    const outside = (k) => cfg.skip?.(p, k) && nbs(R, C, k).every((j) => fact(k, j) === 1) && !rooms1(m, k);
    // The cells joined to k by same-room facts get number g.
    const fill = (k, g) => {
      const group = [k];
      id[k] = g;
      for (const x of group) {
        for (const j of nbs(R, C, x)) {
          if (id[j] === -1 && fact(x, j) === 2) { id[j] = g; group.push(j); }
        }
      }
      return group.length;
    };
    let next = 0;
    for (let k = 0; k < N; k++) {
      if (id[k] !== -1) continue;
      if (cfg.blocked?.(p, k)) id[k] = -2;
      else if (fill(k, next) === 1 && outside(k)) id[k] = -2;
      else next++;
    }
    return id;
  }
  // Can cell k be a room of one cell (else, alone, it stays outside)?
  const rooms1 = (m, k) => m.byCell[k].some((i) => !m.rooms[i].out && m.rooms[i].cells.length === 1);

  const cellNames = (m, cells) => cells.map((k) => PuzzleShell.cellName(k, m.C));

  // Why fact f holds at edge e. If one of the two cells has few rooms
  // left, the rooms are named. swept: rooms were dropped because of their
  // neighbours; the hint says so.
  const FEW = 3;
  const SWEPT = 'Leave out rooms that leave no room for a cell next to them.';
  function factText(m, alive, [e, f], swept) {
    const [a, b] = cellNames(m, m.ends[e]);
    const what = f === WALL ? `No room that follows the rules can hold both ${a} and ${b}: a wall goes between them.`
      : `Every room that can hold ${a} also holds ${b}: they share a room.`;
    const lists = m.ends[e].slice(0, f === WALL ? 2 : 1).map((k) => ({ k, left: m.byCell[k].filter((i) => alive[i]) }));
    const { k, left } = lists.sort((x, y) => x.left.length - y.left.length)[0];
    const lines = [swept ? SWEPT : '', left.length > FEW ? '' : roomsText(m, k, left), what];
    return { few: left.length <= FEW, text: lines.filter(Boolean).join('\n') };
  }

  // "A1 has only these rooms left: A1–A2, or A1–B1–B2."
  function roomsText(m, k, left) {
    const name = PuzzleShell.cellName(k, m.C);
    const rooms = left.map((i) => (m.rooms[i].out ? 'none (it stays outside)' : cellNames(m, m.rooms[i].cells).join(' ')));
    return rooms.length === 1 ? `${name} has only this room left: ${rooms[0]}.` : `${name} has only these rooms left: ${rooms.join(', or ')}.`;
  }

  // One step from the marks on the board: a wall or a link that follows
  // from the rooms still possible. Else: suppose a link or a wall, and a
  // cell has no room left at once.
  function roomStep(cfg, p, state) {
    const m = roomModel(cfg, p, state);
    if (!m) return null;
    const facts = Uint8Array.from(state);
    const alive = new Uint8Array(m.rooms.length).fill(1);
    const start = settleRooms(m, facts, alive, 1);
    if (start.bad !== null) return null;
    if (start.log.length) return factStep(m, alive, start);
    // A copy: the tries start from the marks on the board.
    const swept = Uint8Array.from(alive);
    const known = settleRooms(m, facts, swept, 2);
    return known.log.length ? factStep(m, swept, known) : tryStep(m, Uint8Array.from(state), alive);
  }

  // The easiest new fact: with named rooms first, then walls before links.
  function factStep(m, alive, { log, round }) {
    const steps = log.map(([e, v]) => ({ e, v, ...factText(m, alive, [e, v], round > 0) }));
    const { e, v, text } = steps.sort((x, y) => (y.few - x.few) || (x.v - y.v))[0];
    return { edges: [e], v, reason: text };
  }

  // Supposes a link or a wall on each open edge, until a cell has no room
  // left at once. Null when no such try fails.
  function tryStep(m, facts, alive) {
    for (const f of [LINK, WALL]) {
      for (let e = 0; e < facts.length; e++) {
        if (facts[e] || !m.ends[e] || !m.ends[e].every(m.live)) continue;
        const t = Uint8Array.from(facts);
        t[e] = f;
        const { bad } = settleRooms(m, t, Uint8Array.from(alive), 1);
        if (bad !== null) return tryText(m, e, f, bad);
      }
    }
    return null;
  }

  function tryText(m, e, f, bad) {
    const [a, b] = cellNames(m, m.ends[e]);
    const link = `${a} and ${b} share a room`, wall = `a wall goes between ${a} and ${b}`;
    const now = bad >= 0 ? `${PuzzleShell.cellName(bad, m.C)} has no room left that follows the rules` : 'the rooms are all fixed, but they break the rules';
    return { edges: [e], v: f === LINK ? WALL : LINK, reason: `Suppose ${f === LINK ? link : wall}.\nNow ${now}. So ${f === LINK ? wall : link}.` };
  }

  function hints(cfg, p, state) {
    for (let e = 0; e < state.length; e++) {
      if (state[e] === WALL && !p.walls[e]) return [{ edges: [e], v: 0, reason: 'This wall is wrong: the cells on both sides belong to the same region.' }];
      if (state[e] === LINK && p.walls[e]) return [{ edges: [e], v: 0, reason: 'This link is wrong: the cells on both sides belong to different regions.' }];
    }
    // A deduction from the marks; the answer is read only for an open
    // reveal when none is found.
    const step = roomStep(cfg, p, state);
    if (step) return [step];
    const e = p.walls.findIndex((v, i) => v && state[i] !== WALL);
    return e < 0 ? [] : [{ edges: [e], v: WALL, reason: 'No simple step is shown here. A wall of the answer goes here.' }];
  }

  // Help text: with cells that may stay outside, there are two modes.
  function controlsOf(cfg) {
    if (cfg.shades) return 'Pick Shade or Wall below the board. Shade: click a cell to shade it, click again to clear it. Wall: click a grid line between two cells to draw a wall, click again for a link (both cells are in one room), and again to clear it.';
    if (cfg.skip) return 'Pick Empty or Wall below the board. Empty: click a cell to wall it in on its own, click again to clear it. Wall: click a grid line between two cells to draw a wall, click again for a link (both cells are in one room), and again to clear it.';
    return 'Click a grid line between two cells to draw a wall, click again for a link (both cells are in one room), and again to clear it.';
  }

  function startGame(cfg) {
    PuzzleShell.start({
      id: cfg.id, name: cfg.name, rules: cfg.rules, info: cfg.info, size: cfg.size, solvedText: cfg.solvedText,
      controls: controlsOf(cfg),
      modes: cfg.skip && [{ id: 'shade', label: cfg.shades ? 'Shade' : 'Empty' }, { id: 'line', label: 'Wall' }],
      options: (cfg.options || []).map((o) => ({ id: o.id, label: o.label, def: false })),
      ruleNotes: (p) => (cfg.options || []).filter((o) => p[o.id]).map((o) => o.note),
      generate: (n, opts) => generate(cfg, cfg.boardSize ? cfg.boardSize(n) : n, opts),
      encode: (p) => {
        const on = (cfg.options || []).filter((o) => p[o.id]).map((o) => o.id);
        return { r: p.R, c: p.C, g: Array.from(p.clues).join(','), x: cfg.encodeExtra ? cfg.encodeExtra(p) : undefined, ...(on.length ? { o: on.join(',') } : {}) };
      },
      decode(d) {
        const R = d?.r, C = d?.c;
        if (![R, C].every((x) => Number.isInteger(x) && x >= 2 && x <= 20)) throw new Error('Invalid board size');
        const clues = Int16Array.from(String(d.g).split(','), Number);
        if (clues.length !== R * C) throw new Error('Invalid clues');
        const p = { R, C, clues };
        for (const o of cfg.options || []) if (String(d.o || '').split(',').includes(o.id)) p[o.id] = true;
        if (cfg.decodeExtra) cfg.decodeExtra(p, d.x);
        const res = solve(cfg, p, 2, 80000);
        if (res.solutions.length !== 1) throw new Error('Puzzle has no unique solution');
        p.solution = res.solutions[0];
        p.walls = wallsOf(R, C, p.solution);
        return p;
      },
      newState(p) {
        const s = new Uint8Array(p.walls.length);
        for (const e of fixedEdges(cfg, p)) s[e] = 1;
        return s;
      },
      saveState: (s) => Array.from(s).join(''),
      loadState(p, v) {
        const s = new Uint8Array(p.walls.length);
        if (typeof v === 'string' && v.length === s.length) for (let i = 0; i < s.length; i++) s[i] = Number(v[i]) % 3;
        for (const e of fixedEdges(cfg, p)) s[e] = 1;
        return s;
      },
      render: (p, s, opts) => render(cfg, p, s, opts),
      // Fixed walls (around black cells) can not be clicked: not checked.
      check: (p, s) => { const f = new Set(fixedEdges(cfg, p)); return s.every((v, e) => f.has(e) || (v === WALL) === Boolean(p.walls[e])); },
      hints: (p, s) => hints(cfg, p, s),
      applyHint(p, s, h) { for (const e of h.edges) s[e] = h.v; },
    });
  }

  // Helpers for games: random partition by growing regions to target sizes.
  function randomSplit(R, C, sizeFn) {
    const N = R * C;
    const id = new Int32Array(N).fill(-1);
    const regions = [];
    for (let k = 0; k < N; k++) {
      if (id[k] >= 0) continue;
      const want = sizeFn();
      const cells = [k];
      id[k] = regions.length;
      for (let g = 0; g < 40 && cells.length < want; g++) {
        const x = cells[Math.floor(Math.random() * cells.length)];
        const opts = nbs(R, C, x).filter((j) => id[j] < 0);
        if (!opts.length) continue;
        const j = opts[Math.floor(Math.random() * opts.length)];
        id[j] = regions.length;
        cells.push(j);
      }
      regions.push(cells);
    }
    return regions;
  }

  // --- L shapes (Sashigane, Sashikazune) ---
  const L_STEP = [[-1, 0], [1, 0], [0, -1], [0, 1]];

  // Cells of the set in a straight line from k in direction d.
  function legFrom(C, set, k, d) {
    const r = Math.floor(k / C), c = k % C;
    const leg = [];
    for (let i = 1; ; i++) {
      const a = r + L_STEP[d][0] * i, b = c + L_STEP[d][1] * i;
      if (a < 0 || b < 0 || b >= C || !set.has(a * C + b)) return leg;
      leg.push(a * C + b);
    }
  }

  // The L with its bend at k: a cells up or down (v), b cells left or
  // right (h). Sorted.
  function ellCells(C, k, [v, a], [h, b]) {
    const cells = [k];
    for (let i = 1; i <= a; i++) cells.push(k + v * i * C);
    for (let j = 1; j <= b; j++) cells.push(k + h * j);
    return cells.sort((x, y) => x - y);
  }

  // Every L with its bend at k: legs of 1..4 cells.
  function ellsAt(R, C, k) {
    const r = Math.floor(k / C), c = k % C, out = [];
    for (const [v, h] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) {
      for (let a = 1; a <= 4; a++) for (let b = 1; b <= 4; b++) {
        if (r + v * a < 0 || r + v * a >= R || c + h * b < 0 || c + h * b >= C) continue;
        out.push(ellCells(C, k, [v, a], [h, b]));
      }
    }
    return out;
  }

  // L shape info: bend cell and the two legs (cell lists from the bend
  // outward), or null if the cells are not an L.
  function ellShape(C, cells) {
    const set = new Set(cells);
    for (const k of cells) {
      const legs = [0, 1, 2, 3].map((d) => ({ d, leg: legFrom(C, set, k, d) })).filter((x) => x.leg.length);
      if (legs.length === 2 && (legs[0].d >> 1) !== (legs[1].d >> 1) && 1 + legs[0].leg.length + legs[1].leg.length === cells.length) {
        return { bend: k, legs };
      }
    }
    return null;
  }

  return { solve, unique, wallsOf, nbs, randomSplit, ellShape, ellsAt, startGame };
})();
