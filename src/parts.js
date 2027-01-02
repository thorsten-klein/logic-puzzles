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
//   climb                    optional: repair the board region by region
//                            (each region is right or wrong on its own,
//                            and clues(p, [cells]) works for one region)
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
    return solveByRooms(cfg, p, stopAt, maxNodes) || solveByCells(cfg, p, stopAt, maxNodes);
  }

  // Lists every room first, then covers the board with them. Always goes
  // on at the cell with the fewest rooms left, so big boards work too.
  // Null when there are too many rooms to list.
  function solveByRooms(cfg, p, stopAt, maxNodes) {
    const N = p.R * p.C;
    const rooms = cfg.manyRooms === N ? null : allRooms(cfg, p, [], 60000);
    if (!rooms) { cfg.manyRooms = N; return null; }
    const byCell = Array.from({ length: N }, () => []);
    rooms.forEach((rm, i) => { for (const x of rm.cells) byCell[x].push(i); });
    const id = Int32Array.from({ length: N }, (_, k) => (cfg.blocked?.(p, k) ? -2 : -1));
    const st = { cfg, p, N, rooms, byCell, id, left: Int32Array.from(byCell, (a) => a.length), hits: new Uint8Array(rooms.length), picked: [], out: [], nodes: 0, stopAt, maxNodes };
    coverNext(st);
    return { solutions: st.out, capped: st.nodes > maxNodes };
  }

  function coverNext(st) {
    if (enough(st) || ++st.nodes > st.maxNodes) return;
    const k = tightest(st);
    if (k < 0) {
      if (allFits(st)) st.out.push(inOrder(st.id));
      return;
    }
    for (const i of st.byCell[k]) {
      if (st.hits[i]) continue;
      tryRoom(st, i);
      if (enough(st)) return;
    }
  }

  // The free cell with the fewest rooms left, or -1.
  function tightest({ N, id, left }) {
    let k = -1;
    for (let x = 0; x < N; x++) if (id[x] === -1 && (k < 0 || left[x] < left[k])) k = x;
    return k;
  }

  const allFits = (st) => st.picked.every((i) => roomFits(st, i)) && (!st.cfg.final || st.cfg.final(st.p, st.id));

  // Places room i, searches on, and takes it away again.
  function tryRoom(st, i) {
    const { cells, out } = st.rooms[i];
    for (const x of cells) st.id[x] = out ? -2 : i;
    st.picked.push(i);
    if (roomFits(st, i)) {
      countHits(st, cells, 1);
      coverNext(st);
      countHits(st, cells, -1);
    }
    st.picked.pop();
    for (const x of cells) st.id[x] = -1;
  }

  // Does room i follow the rules beside the rooms placed so far?
  function roomFits({ cfg, p, rooms, id }, i) {
    const { cells, out } = rooms[i];
    return out ? !cfg.outside || cfg.outside(p, cells[0], id) : cfg.region(p, cells, id);
  }

  // hits: how many cells of each room are taken; left: rooms without a
  // taken cell, per cell. Takes (by = 1) or frees (by = -1) the cells.
  function countHits({ byCell, rooms, hits, left }, cells, by) {
    for (const i of cells.flatMap((x) => byCell[x])) {
      const before = hits[i];
      hits[i] += by;
      // Only the change from or to 0 matters.
      if (before && hits[i]) continue;
      for (const y of rooms[i].cells) left[y] -= by;
    }
  }

  // Region numbers in the order of their first cells.
  function inOrder(id) {
    const nr = new Map();
    return id.map((v) => {
      if (v < 0) return v;
      if (!nr.has(v)) nr.set(v, nr.size);
      return nr.get(v);
    });
  }

  function solveByCells(cfg, p, stopAt, maxNodes) {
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
    // Boards made by `climb` need logic only: the easy try gets the time.
    const deadline = cfg.climb ? PuzzleShell.makeUntil(3000, 9000) : PuzzleShell.makeUntil(8000);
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
    if (cfg.climb && !climb(cfg, p, regions, deadline)) return null;
    let r = solve(cfg, p, 2, 30000);
    if (cfg.moveClues) r = fixByMovingClues(cfg, p, regions, r, deadline);
    if (cfg.reroll) r = fixByReroll(cfg, p, regions, r, deadline);
    if (cfg.givenWalls) r = fixByWalls(cfg, p, regions, r, deadline);
    let sol = r.solutions.length === 1 && !r.capped ? r.solutions[0] : null;
    if (!sol) return null;
    const clues = p.clues.slice();
    if (cfg.thin !== false) sol = thinClues(cfg, p, sol);
    p.solution = sol;
    p.walls = wallsOf(R, C, sol);
    if (cfg.givenWalls) thinWalls(cfg, p);
    if (cfg.givenWalls) {
      PuzzleShell.addItems(p.given, [...p.walls.keys()].filter((e) => p.walls[e]));
      p.given.sort((a, b) => a - b);
    } else PuzzleShell.addClues(p.clues, clues);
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

  // Every connected group of up to maxSize cells, as a model for
  // openCells. The clues do not matter here, so one list serves for many
  // changes of the clues. Null when there are too many.
  function shapeModel(cfg, p) {
    const N = p.R * p.C, max = cfg.maxSize(p);
    const shapes = shapeList(p.R, p.C, max);
    return shapes && { N, max, ...shapes, live: () => true, fits: Uint8Array.from(shapes.rooms, (rm) => (cfg.region(p, rm.cells) ? 1 : 0)) };
  }

  // The list for a board size and room size. The last one is kept: the
  // next board mostly needs the same.
  let lastList = { key: '', shapes: null };
  function shapeList(R, C, max) {
    const key = [R, C, max].join();
    if (lastList.key !== key) lastList = { key, shapes: listShapes(R, C, max) };
    return lastList.shapes;
  }
  function listShapes(R, C, max) {
    const N = R * C;
    const rooms = allRooms({ maxSize: () => max, region: () => true }, { R, C }, [], 200000);
    if (!rooms) return null;
    const W = Math.ceil(N / 32), bits = new Uint32Array(rooms.length * W);
    const byCell = Array.from({ length: N }, () => []);
    rooms.forEach((rm, i) => { for (const x of rm.cells) { setBit(bits, W, i, x); byCell[x].push(i); } });
    return { W, bits, byCell, rooms };
  }

  // The cells that simple logic leaves open: more than one room fits.
  function openCells(m) {
    const alive = m.fits.slice();
    let masks = cellMasks(m, alive);
    while (masks.bad === null && dropByOwners(m, alive, masks)) masks = cellMasks(m, alive);
    return m.byCell.flatMap((list, k) => (list.filter((i) => alive[i]).length > 1 ? [k] : []));
  }

  // Changes regions at or next to open cells. A change stays only if it
  // leaves no more open cells than before. So the board gets easier step
  // by step, until logic alone solves it. False when it gets stuck.
  function climb(cfg, p, regions, deadline) {
    const m = shapeModel(cfg, p);
    if (!m) return false;
    let open = openCells(m), stuck = 0;
    while (open.length && stuck < 250 && Date.now() < deadline) {
      const now = changeRegion(cfg, m, p, regions, open) || open;
      stuck = now.length < open.length ? 0 : stuck + 1;
      open = now;
    }
    return !open.length;
  }

  // One change: new clues for a region, or a cell goes to the region next
  // to it. Returns the open cells after it, or null if it was undone.
  function changeRegion(cfg, m, p, regions, open) {
    const near = new Set(open.flatMap((k) => [k, ...nbs(p.R, p.C, k)]));
    const bad = [...regions.keys()].filter((i) => regions[i].some((x) => near.has(x)));
    const i = bad[Math.floor(Math.random() * bad.length)];
    const changed = (Math.random() < 0.4 && moveCell(m, p, regions, i)) || [[i, regions[i]]];
    const before = changed.map(([a]) => [a, regions[a]]);
    const cells = before.flatMap(([, list]) => list), old = cells.map((x) => p.clues[x]);
    const check = () => {
      for (const x of cells) for (const j of m.byCell[x]) m.fits[j] = cfg.region(p, m.rooms[j].cells) ? 1 : 0;
    };
    for (const x of cells) p.clues[x] = 0;
    for (const [a, list] of changed) { regions[a] = list; cfg.clues(p, [list]); }
    check();
    // The new regions must follow the rules, and be in the list of shapes.
    const ok = cfg.maxSize(p) <= m.max && changed.every(([, list]) => cfg.region(p, list));
    const now = ok ? openCells(m) : null;
    if (now && now.length <= open.length) return now;
    for (const [a, list] of before) regions[a] = list;
    cells.forEach((x, j) => { p.clues[x] = old[j]; });
    check();
    return null;
  }

  // Region i gives one cell to a region next to it. Returns the two new
  // regions as [number, cells], or null if this cell can not go.
  function moveCell(m, p, regions, i) {
    const from = regions[i], x = from[Math.floor(Math.random() * from.length)];
    const rest = from.filter((y) => y !== x);
    const to = regions.findIndex((cells, j) => j !== i && nbs(p.R, p.C, x).some((y) => cells.includes(y)));
    if (rest.length < 2 || to < 0 || regions[to].length >= m.max || !joined(p, rest)) return null;
    return [[i, rest], [to, [...regions[to], x]]];
  }

  // Do these cells hang together by their sides?
  function joined(p, cells) {
    const seen = [cells[0]];
    for (const x of seen) for (const y of nbs(p.R, p.C, x)) if (cells.includes(y) && !seen.includes(y)) seen.push(y);
    return seen.length === cells.length;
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

  // Result marks of an edge with the player's mark: right, wrong (a wall
  // or a link in the wrong place), or not drawn yet.
  function resultEdgeClass(cls, wall, mark, isFixed) {
    if (mark === (wall ? LINK : WALL)) return 'gx-wall bad';
    if (isFixed) return cls;
    if (mark === WALL) return cls + ' ok';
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
      if (result) cls = resultEdgeClass(cls, walls[e], state[e], fixed.has(e));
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

  // Bit masks over the cells: one row of W words (32 cells each) per room
  // or cell.
  const setBit = (a, W, row, x) => { a[row * W + (x >> 5)] |= 1 << (x & 31); };
  const hasBit = (a, W, row, x) => ((a[row * W + (x >> 5)] >>> (x & 31)) & 1) === 1;

  // Room logic from the marks on the board only. Each room is a bit mask.
  // Edge facts: 1 wall, 2 same room.
  function roomModel(cfg, p, state) {
    const { R, C } = p, N = R * C;
    const rooms = allRooms(cfg, p, state);
    if (!rooms) return null;
    const W = Math.ceil(N / 32), bits = new Uint32Array(rooms.length * W);
    rooms.forEach((rm, i) => { for (const x of rm.cells) setBit(bits, W, i, x); });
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
    return { cfg, p, R, C, N, rooms, W, bits, inner, rim, byCell, ends, live, side, pairs: new Map(), base: new Int32Array(N).fill(-1), baseRoom: new Int32Array(N).fill(-1), baseKey: '' };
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
  function apart({ W, bits }, i, j) {
    for (let w = 0; w < W; w++) if (bits[i * W + w] & bits[j * W + w]) return false;
    return true;
  }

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
    const { N, W, bits, byCell, live } = m;
    const core = new Uint32Array(N * W).fill(0xffffffff), reach = new Uint32Array(N * W);
    for (let x = 0; x < N; x++) {
      if (!live(x)) continue;
      const left = byCell[x].filter((i) => alive[i]);
      if (!left.length) return { bad: x };
      for (const i of left) for (let w = 0; w < W; w++) {
        core[x * W + w] &= bits[i * W + w];
        reach[x * W + w] |= bits[i * W + w];
      }
    }
    return { bad: null, bits: core, core: (x, y) => hasBit(core, W, x, y), reach: (x, y) => hasBit(reach, W, x, y) };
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
    const { N, W } = m, own = new Uint32Array(N * W);
    for (let y = 0; y < N; y++) {
      if (!m.live(y)) continue;
      for (let w = 0; w < W; w++) {
        for (let left = masks.bits[y * W + w]; left; left &= left - 1) setBit(own, W, w * 32 + 31 - Math.clz32(left & -left), y);
      }
    }
    return own;
  }

  // Kill a room that takes a cell surely in the room of y, without y.
  function dropByOwners(m, alive, masks) {
    const { W, bits, rooms } = m, own = ownersOf(m, masks);
    const misses = (i, c) => {
      for (let w = 0; w < W; w++) if (own[c * W + w] & ~bits[i * W + w]) return true;
      return false;
    };
    let changed = false;
    for (let i = 0; i < rooms.length; i++) {
      if (alive[i] && rooms[i].cells.some((c) => misses(i, c))) { alive[i] = 0; changed = true; }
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
    const rooms = left.map((i) => roomName(m, i));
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
    if (start.log.length) return factStep(m, alive, start, alive);
    // A copy: the tries start from the marks on the board.
    const swept = Uint8Array.from(alive);
    const known = settleRooms(m, facts, swept, 2);
    return known.log.length ? factStep(m, swept, known, alive) : tryStep(m, Uint8Array.from(state), alive);
  }

  // The easiest new fact: with named rooms first, then walls before links.
  // before: the rooms before some were left out.
  function factStep(m, alive, { log, round }, before) {
    const steps = log.map(([e, v]) => ({ e, v, ...factText(m, alive, [e, v], round > 0) }));
    const { e, v, text } = steps.sort((x, y) => (y.few - x.few) || (x.v - y.v))[0];
    return { edges: [e], v, reason: text, get details() { return factDetails(m, alive, before, [e, v]); } };
  }

  // The long text: why rooms were left out, and the rooms that are left
  // if the short text does not list them. Undefined if there are too many.
  const MANY = 10;
  function factDetails(m, alive, before, [e, f]) {
    const ends = f === WALL ? m.ends[e] : m.ends[e].slice(0, 1);
    const lists = ends.map((k) => ({ k, left: m.byCell[k].filter((i) => alive[i]) }));
    const { k, left } = lists.sort((x, y) => x.left.length - y.left.length)[0];
    const out = m.byCell[k].filter((i) => before[i] && !alive[i]);
    const why = out.map((i) => outText(m, before, i) || `${roomName(m, i)}: it leaves no good rooms around it.`);
    const name = PuzzleShell.cellName(k, m.C);
    const some = (list) => (list.length > MANY ? [...list.slice(0, MANY), `• and ${list.length - MANY} more`] : list);
    const lines = why.length ? [`These rooms for ${name} are left out:`, ...some(why.map((t) => `• ${t}`))] : [`These are all rooms for ${name} that go with the clues and with the walls and links on the board now.`];
    lines.push(`${name} has only ${left.length > 1 ? 'these rooms' : 'this room'} left:`, ...some(left.map((i) => `• ${roomName(m, i)}`)));
    const other = PuzzleShell.cellName(m.ends[e].find((x) => x !== k), m.C);
    const all = f === WALL ? `None of the rooms left holds ${other}, so a wall goes between ${name} and ${other}.` : `Every room left also holds ${other}, so they share a room.`;
    return [...lines, all].join('\n');
  }

  // Why room i was left out: a cell next to it would get no room, or the
  // room takes a cell away from another one. '' if it is not that simple.
  function outText(m, before, i) {
    const name = (k) => PuzzleShell.cellName(k, m.C);
    const y = m.side[i].find((c) => !m.byCell[c].some((j) => before[j] && apart(m, i, j) && pairOk(m, i, j)));
    if (y !== undefined) return `${roomName(m, i)}: then ${name(y)} has no room left.`;
    const { cells } = m.rooms[i], masks = cellMasks(m, before);
    for (const c of cells) {
      const owner = m.side[i].find((x) => masks.core(x, c));
      if (owner !== undefined) return `${roomName(m, i)}: every room for ${name(owner)} needs ${name(c)} too.`;
    }
    return '';
  }

  const roomName = (m, i) => (m.rooms[i].out ? 'none (it stays outside)' : cellNames(m, m.rooms[i].cells).join(' '));

  // Supposes a link or a wall on each open edge, until a cell has no room
  // left at once. Null when no such try fails.
  function tryStep(m, facts, alive) {
    for (const f of [LINK, WALL]) {
      for (let e = 0; e < facts.length; e++) {
        if (facts[e] || !m.ends[e]?.every(m.live)) continue;
        const t = Uint8Array.from(facts);
        t[e] = f;
        const { bad } = settleRooms(m, t, Uint8Array.from(alive), 1);
        if (bad !== null) return tryText(m, alive, [e, f], bad);
      }
    }
    return null;
  }

  // The long text of a try: the rooms each cell still has, and what the
  // supposed wall or link takes away.
  function tryDetails(m, alive, [e, f], bad) {
    const [a, b] = m.ends[e], has = (i, k) => m.rooms[i].cells.includes(k);
    const fits = (i) => (f === LINK ? has(i, a) === has(i, b) : !(has(i, a) && has(i, b)));
    const lines = [];
    for (const k of new Set(bad >= 0 ? [a, b, bad] : [a, b])) {
      const rooms = m.byCell[k].filter((i) => alive[i]), left = rooms.filter(fits), name = PuzzleShell.cellName(k, m.C);
      const list = left.length <= 5 ? `: ${left.map((i) => roomName(m, i)).join(', or ')}` : '';
      const rest = `${left.length} ${left.length > 1 ? 'are' : 'is'} left${list}`;
      lines.push(left.length ? `${name} has ${PuzzleShell.plural(rooms.length, 'room')} on the board now. With this, ${rest}.` : `${name} has no room at all with this.`);
    }
    const [x, y] = cellNames(m, [a, b]);
    if (bad >= 0) lines.push(`These rooms take cells from each other, so nothing is left for ${PuzzleShell.cellName(bad, m.C)}.`);
    const link = `${x} and ${y} share a room`, wall = `a wall goes between ${x} and ${y}`;
    return [`Suppose ${f === LINK ? link : wall}.`, ...lines, `So ${f === LINK ? wall : link}.`].join('\n');
  }

  function tryText(m, alive, [e, f], bad) {
    const [a, b] = cellNames(m, m.ends[e]);
    const link = `${a} and ${b} share a room`, wall = `a wall goes between ${a} and ${b}`;
    const now = bad >= 0 ? `${PuzzleShell.cellName(bad, m.C)} has no room left that follows the rules` : 'the rooms are all fixed, but they break the rules';
    return { edges: [e], v: f === LINK ? WALL : LINK, get details() { return tryDetails(m, alive, [e, f], bad); }, reason: `Suppose ${f === LINK ? link : wall}.\nNow ${now}. So ${f === LINK ? wall : link}.` };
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
    if (cfg.shades) return 'Pick Shade or Wall below the board. Shade: click a cell to shade it, click again to clear it. Wall: click a grid line for a wall, again for a link (same room), again to clear.';
    if (cfg.skip) return 'Pick Empty or Wall below the board. Empty: click a cell to wall it in on its own, click again to clear it. Wall: click a grid line for a wall, again for a link (same room), again to clear.';
    return 'Click a grid line for a wall, again for a link (same room), again to clear.';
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
      // Fixed walls (around black cells) can not be clicked: they may be
      // missing, but not be links.
      check: (p, s) => { const f = new Set(fixedEdges(cfg, p)); return s.every((v, e) => (f.has(e) ? v !== LINK : (v === WALL) === Boolean(p.walls[e]))); },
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

  return { solve, solveByCells, unique, wallsOf, nbs, randomSplit, ellShape, ellsAt, startGame };
})();
