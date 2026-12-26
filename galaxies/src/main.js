// Galaxies. Split the grid into regions along cell borders. Each region
// holds exactly one dot and looks the same when turned half a turn
// around that dot.
//
// Dots use half-cell coordinates: (y, x) with y in 1..2R-1, x in 1..2C-1.
// Cell (r, c) has centre (2r+1, 2c+1). Its mirror around dot (y, x) is
// cell (y - r - 1, x - c - 1).

(() => {
  // --- solver ---
  // cand[k] = Set of dot indexes cell k may belong to.
  function coreCells(p, d) {
    const { y, x } = p.dots[d];
    const rows = y % 2 ? [(y - 1) / 2] : [y / 2 - 1, y / 2];
    const cols = x % 2 ? [(x - 1) / 2] : [x / 2 - 1, x / 2];
    const out = [];
    for (const r of rows) for (const c of cols) out.push(r * p.C + c);
    return out;
  }

  function mirror(p, k, d) {
    const r = Math.floor(k / p.C), c = k % p.C;
    const { y, x } = p.dots[d];
    const mr = y - r - 1, mc = x - c - 1;
    return mr >= 0 && mc >= 0 && mr < p.R && mc < p.C ? mr * p.C + mc : -1;
  }

  function startCand(p) {
    const N = p.R * p.C;
    const cand = Array.from({ length: N }, (_, k) => new Set(p.dots.map((_, d) => d).filter((d) => mirror(p, k, d) >= 0)));
    p.dots.forEach((_, d) => { for (const k of coreCells(p, d)) cand[k] = new Set([d]); });
    return cand;
  }

  function neighbours(p, k) {
    const r = Math.floor(k / p.C), c = k % p.C, out = [];
    if (r > 0) out.push(k - p.C);
    if (r < p.R - 1) out.push(k + p.C);
    if (c > 0) out.push(k - 1);
    if (c < p.C - 1) out.push(k + 1);
    return out;
  }

  function pruneMirrors(p, cand, N) {
    let changed = false;
    for (let k = 0; k < N; k++) {
      for (const d of cand[k]) {
        const m = mirror(p, k, d);
        if (m < 0 || !cand[m].has(d)) {
          cand[k].delete(d);
          changed = true;
        }
      }
      if (!cand[k].size) return null;
    }
    return changed;
  }

  function pruneDisconnected(p, cand, N, d) {
    const seen = new Uint8Array(N);
    const stack = coreCells(p, d).filter((k) => cand[k].has(d));
    if (stack.length !== coreCells(p, d).length) return null;
    stack.forEach((k) => { seen[k] = 1; });
    while (stack.length) {
      const k = stack.pop();
      for (const j of neighbours(p, k)) {
        if (!seen[j] && cand[j].has(d)) { seen[j] = 1; stack.push(j); }
      }
    }
    let changed = false;
    for (let k = 0; k < N; k++) {
      if (!seen[k] && cand[k].has(d)) {
        cand[k].delete(d);
        changed = true;
        if (!cand[k].size) return null;
      }
    }
    return changed;
  }

  function propagate(p, cand) {
    const N = p.R * p.C;
    for (let guard = 0; guard < 200; guard++) {
      let changed = pruneMirrors(p, cand, N);
      if (changed === null) return false;
      for (let d = 0; d < p.dots.length; d++) {
        const res = pruneDisconnected(p, cand, N, d);
        if (res === null) return false;
        if (res) changed = true;
      }
      if (!changed) return true;
    }
    return true;
  }

  function solve(p, stopAt = 2, maxNodes = 5000) {
    const solutions = [];
    let nodes = 0;
    (function rec(cand) {
      if (solutions.length >= stopAt || ++nodes > maxNodes) return;
      if (!propagate(p, cand)) return;
      let pick = -1, best = 1e9;
      cand.forEach((s, k) => { if (s.size > 1 && s.size < best) { best = s.size; pick = k; } });
      if (pick < 0) { solutions.push(Int32Array.from(cand, (s) => [...s][0])); return; }
      for (const d of cand[pick]) {
        const copy = cand.map((s) => new Set(s));
        copy[pick] = new Set([d]);
        const m = mirror(p, pick, d);
        copy[m] = new Set([d]);
        rec(copy);
      }
    })(startCand(p));
    return { solutions, capped: nodes > maxNodes };
  }

  function findGalaxyFrontier(p, owner, N, d) {
    const front = [];
    for (let k = 0; k < N; k++) {
      if (owner[k] !== d) continue;
      for (const j of neighbours(p, k)) {
        const m = mirror(p, j, d);
        if (owner[j] < 0 && m >= 0 && owner[m] < 0) front.push(j);
      }
    }
    return front;
  }

  function expandGalaxy(p, owner, N, d, size, initialCells) {
    let cells = initialCells;
    for (let t = 0; t < 40 && cells < size; t++) {
      const front = findGalaxyFrontier(p, owner, N, d);
      if (!front.length) break;
      const j = front[Math.floor(Math.random() * front.length)];
      const m = mirror(p, j, d);
      owner[j] = d;
      owner[m] = d;
      cells += j === m ? 1 : 2;
    }
    return cells;
  }

  // --- generator: grow symmetric regions one by one ---
  function tryOnce(n) {
    const R = n, C = n, N = R * C;
    const owner = new Int32Array(N).fill(-1);
    const dots = [];
    const p = { R, C, dots };
    for (let guard = 0; guard < N * 4; guard++) {
      const free = [];
      for (let k = 0; k < N; k++) if (owner[k] < 0) free.push(k);
      if (!free.length) break;
      const k0 = free[Math.floor(Math.random() * free.length)];
      const r0 = Math.floor(k0 / C), c0 = k0 % C;
      // Dot at the cell centre, or on its right / bottom edge, or corner.
      const [dy, dx] = [[0, 0], [0, 1], [1, 0], [1, 1]][Math.floor(Math.random() * 4)];
      if (2 * r0 + 1 + dy > 2 * R - 1 || 2 * c0 + 1 + dx > 2 * C - 1) continue;
      dots.push({ y: 2 * r0 + 1 + dy, x: 2 * c0 + 1 + dx });
      const d = dots.length - 1;
      const core = coreCells(p, d);
      if (core.some((k) => k < 0 || k >= N || owner[k] >= 0) || core.some((k) => mirror(p, k, d) < 0)) {
        dots.pop();
        continue;
      }
      core.forEach((k) => { owner[k] = d; });
      const size = 2 + Math.floor(Math.random() * Math.max(2, n));
      expandGalaxy(p, owner, N, d, size, core.length);
    }
    if (owner.some((v) => v < 0)) return null;
    const res = solve(p, 2);
    if (res.solutions.length !== 1 || res.capped) return null;
    p.solution = walls(p, res.solutions[0]);
    p.owner = res.solutions[0];
    return byLogic(p) ? p : null;
  }

  // Wall edges (Loop-style edge indexes) between different owners.
  function walls(p, owner) {
    const { R, C } = p;
    const w = new Uint8Array(R * (C - 1) + (R - 1) * C);
    for (let r = 0; r < R; r++) for (let c = 0; c < C - 1; c++) w[r * (C - 1) + c] = owner[r * C + c] !== owner[r * C + c + 1] ? 1 : 0;
    for (let r = 0; r < R - 1; r++) for (let c = 0; c < C; c++) w[R * (C - 1) + r * C + c] = owner[r * C + c] !== owner[(r + 1) * C + c] ? 1 : 0;
    return w;
  }

  // --- board ---
  const NS = 'http://www.w3.org/2000/svg';
  function el(name, attrs, parent) {
    const e = document.createElementNS(NS, name);
    for (const a in attrs) e.setAttribute(a, attrs[a]);
    if (parent) parent.appendChild(e);
    return e;
  }

  // Every edge as [index, x1, y1, x2, y2] for cell size s.
  function edgeLines(R, C, s) {
    const out = [];
    for (let r = 0; r < R; r++) for (let c = 0; c < C - 1; c++) out.push([r * (C - 1) + c, (c + 1) * s, r * s, (c + 1) * s, (r + 1) * s]);
    for (let r = 0; r < R - 1; r++) for (let c = 0; c < C; c++) out.push([R * (C - 1) + r * C + c, c * s, (r + 1) * s, (c + 1) * s, (r + 1) * s]);
    return out;
  }

  // Edge class: a wall or a grid line. On the result view the answer's
  // walls, marked ok, bad (a wall that should not be there) or miss (not
  // entered yet).
  function edgeClass(mine, want, result) {
    if (!result) return mine ? 'gx-wall' : 'gx-grid';
    if (mine) return want ? 'gx-wall ok' : 'gx-wall bad';
    return want ? 'gx-wall miss' : 'gx-grid';
  }

  function render(p, state, opts = {}) {
    const { R, C, dots, solution } = p;
    const { readonly, result, hint, onChange } = opts;
    const s = Math.max(26, Math.min(46, Math.floor((Math.min(window.innerWidth, 900) - 40) / C)));
    // Room for the labels (A, B, … on top; 1, 2, … on the left): the
    // hints name cells like "B2".
    const L = PuzzleShell.SVG_LABEL;
    const svg = el('svg', { width: C * s + 4 + L, height: R * s + 4 + L, class: 'gx-board' + (readonly ? ' readonly' : '') });
    PuzzleShell.svgLabels(svg, R, C, s);
    const g = el('g', { transform: `translate(${L + 2} ${L + 2})` }, svg);
    el('rect', { x: 0, y: 0, width: C * s, height: R * s, class: 'gx-bg' }, g);
    const hintSet = new Set(hint ? hint.edges : []);
    for (const [e, x1, y1, x2, y2] of edgeLines(R, C, s)) {
      let cls = edgeClass(state[e], solution[e], result);
      if (hintSet.has(e)) cls += ' hint';
      el('line', { x1, y1, x2, y2, class: cls }, g);
      if (!readonly) {
        const hit = el('line', { x1, y1, x2, y2, class: 'gx-hit', 'stroke-width': s * 0.35 }, g);
        hit.addEventListener('click', () => { state[e] = state[e] ? 0 : 1; onChange(); });
      }
    }
    el('rect', { x: 0, y: 0, width: C * s, height: R * s, class: 'gx-frame' }, g);
    for (const { y, x } of dots) {
      el('circle', { cx: (x * s) / 2, cy: (y * s) / 2, r: s * 0.16, class: 'gx-dot' }, g);
    }
    return svg;
  }

  // --- Hints: which dots each cell can still belong to ---------------
  const name = (p, k) => PuzzleShell.cellName(k, p.C);
  function dotName(p, d) {
    const core = coreCells(p, d).map((k) => name(p, k));
    if (core.length === 1) return `the dot in ${core[0]}`;
    if (core.length === 2) return `the dot between ${core[0]} and ${core[1]}`;
    return `the dot between ${core[0]} and ${core[3]}`;
  }

  // The cells beside wall edge e.
  function sides(p, e) {
    const { R, C } = p;
    if (e < R * (C - 1)) { const r = Math.floor(e / (C - 1)), c = e % (C - 1); return [r * C + c, r * C + c + 1]; }
    const i = e - R * (C - 1);
    return [i, i + C];
  }

  // Drawn walls: a cell fixed to dot d takes d from the cell beyond.
  function pruneWalls(p, cand, state) {
    let changed = false;
    for (let e = 0; e < state.length; e++) {
      if (!state[e]) continue;
      const [a, b] = sides(p, e);
      for (const [x, y] of [[a, b], [b, a]]) {
        if (cand[x].size !== 1) continue;
        const [d] = cand[x];
        if (cand[y].delete(d)) changed = true;
        if (!cand[y].size) return null;
      }
    }
    return changed;
  }

  // Rules until stuck; false when the board breaks.
  function settleCand(p, cand, state) {
    for (let i = 0; i < 200; i++) {
      if (!propagate(p, cand)) return false;
      const w = pruneWalls(p, cand, state);
      if (w === null) return false;
      if (!w) return true;
    }
    return true;
  }

  // A wall the player still has to draw: no dot can take both sides.
  function sureWall(p, cand, state) {
    for (let e = 0; e < state.length; e++) {
      if (state[e]) continue;
      const [a, b] = sides(p, e);
      if (![...cand[a]].some((d) => cand[b].has(d))) return e;
    }
    return -1;
  }

  // Why cell b can not belong to dot d (one look at the board).
  function whyNotDot(p, cand, b, d) {
    const m = mirror(p, b, d);
    if (m < 0) return `its mirror cell around ${dotName(p, d)} is off the board`;
    if (!cand[m].has(d)) return `its mirror cell ${name(p, m)} can not belong to ${dotName(p, d)}`;
    return `it can not join up with ${dotName(p, d)}`;
  }

  // The text for wall e between a and b.
  function wallText(p, cand, e) {
    const [a, b] = sides(p, e);
    const A = name(p, a), B = name(p, b);
    for (const [x, y, X, Y] of [[a, b, A, B], [b, a, B, A]]) {
      if (cand[x].size !== 1) continue;
      const [d] = cand[x];
      if (cand[y].size === 1) return `${X} belongs to ${dotName(p, d)} and ${Y} to ${dotName(p, [...cand[y]][0])}, so a wall goes between them.`;
      return `${X} belongs to ${dotName(p, d)}, but ${Y} can not: ${whyNotDot(p, cand, y, d)}. So a wall goes between them.`;
    }
    return `No galaxy can hold both ${A} and ${B}, so a wall goes between them.`;
  }

  // Suppose a cell belongs to one of its 2 or 3 dots: if the board
  // breaks, that dot goes. Returns the line, or null.
  function tryDot(p, cand, state) {
    const N = p.R * p.C;
    const order = [2, 3].flatMap((n) => [...new Array(N).keys()].filter((k) => cand[k].size === n));
    for (const k of order) {
      for (const d of cand[k]) {
        const copy = cand.map((x) => new Set(x));
        copy[k] = new Set([d]);
        if (settleCand(p, copy, state)) continue;
        cand[k].delete(d);
        return `Suppose ${name(p, k)} belongs to ${dotName(p, d)}. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.`;
      }
    }
    return null;
  }

  function logicStep(p, state) {
    const cand = startCand(p);
    const tries = [];
    if (!settleCand(p, cand, state)) return null;
    for (let round = 0; round < 100; round++) {
      const e = sureWall(p, cand, state);
      if (e >= 0) return { edges: [e], v: 1, reason: [...tries.slice(-3), wallText(p, cand, e)].join('\n') };
      const t = tryDot(p, cand, state);
      if (!t || !settleCand(p, cand, state)) return null;
      tries.push(t);
    }
    return null;
  }

  function hints(p, state) {
    const out = [];
    state.forEach((v, e) => { if (v && !p.solution[e]) out.push({ edges: [e], v: 0, reason: 'This wall is wrong.' }); });
    if (out.length) return out.slice(0, 1);
    const step = logicStep(p, state);
    if (step) return [step];
    const e = p.solution.findIndex((v, i) => v && !state[i]);
    if (e >= 0) out.push({ edges: [e], v: 1, reason: 'No simple step is shown here. A wall of the answer goes here.' });
    return out;
  }

  // True if the hints alone draw every wall.
  function byLogic(p) {
    const state = new Uint8Array(p.R * (p.C - 1) + (p.R - 1) * p.C);
    for (let left = state.length; left > 0; left--) {
      const step = logicStep(p, state);
      if (!step) break;
      state[step.edges[0]] = 1;
    }
    return state.every((v, e) => v === p.solution[e]);
  }

  PuzzleShell.start({
    id: 'galaxies',
    name: 'Galaxies',
    rules: 'Draw walls along the grid lines to split the grid into galaxies. Each galaxy holds exactly one dot, ' +
      'and looks the same when turned half a turn around its dot.',
    controls: 'Click a grid line between two cells to draw a wall, click again to remove it.',
    size: { min: 5, max: 10, def: 7 },
    solvedText: 'Every galaxy is in balance — nicely done.',
    generate(n) {
      const deadline = PuzzleShell.makeUntil(8000);
      while (Date.now() < deadline) { const p = tryOnce(n); if (p) return p; }
      return null;
    },
    encode: (p) => ({ r: p.R, c: p.C, d: p.dots.map(({ y, x }) => `${y}.${x}`).join(',') }),
    decode(d) {
      const R = d?.r, C = d?.c;
      if (![R, C].every((x) => Number.isInteger(x) && x >= 2 && x <= 20)) throw new Error('Invalid board size');
      const dots = String(d.d).split(',').map((s) => { const [y, x] = s.split('.').map(Number); return { y, x }; });
      if (dots.some(({ y, x }) => !(y >= 1 && y <= 2 * R - 1 && x >= 1 && x <= 2 * C - 1))) throw new Error('Invalid dots');
      const p = { R, C, dots };
      const res = solve(p, 2, 20000);
      if (res.solutions.length !== 1) throw new Error('Puzzle has no unique solution');
      p.owner = res.solutions[0];
      p.solution = walls(p, p.owner);
      return p;
    },
    newState: (p) => new Uint8Array(p.R * (p.C - 1) + (p.R - 1) * p.C),
    saveState: (s) => Array.from(s).join(''),
    loadState(p, v) {
      const s = new Uint8Array(p.R * (p.C - 1) + (p.R - 1) * p.C);
      if (typeof v === 'string' && v.length === s.length) for (let i = 0; i < s.length; i++) s[i] = Number(v[i]) ? 1 : 0;
      return s;
    },
    render,
    check: (p, s) => s.every((v, e) => v === p.solution[e]),
    hints,
    applyHint(p, s, h) { for (const e of h.edges) s[e] = h.v; },
  });
})();
