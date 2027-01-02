// Double Choco. Half of the cells are grey. Draw walls to divide the
// grid into regions. Each region holds one white area and one grey area
// of the same shape and size (they may be turned or mirrored). A number
// tells how many cells of its own colour its region holds.
// The Binary solver runs on inner borders (YES = wall).

(() => {
  const { UNKNOWN, YES, NO } = Binary;

  function prepare(p) {
    const { n } = p;
    p.edges = [];
    for (let k = 0; k < n * n; k++) {
      if (k % n < n - 1) p.edges.push([k, k + 1, false]);
      if (k + n < n * n) p.edges.push([k, k + n, true]);
    }
    return p;
  }

  function shapeKey(n, cells) {
    const pts = cells.map((k) => [Math.floor(k / n), k % n]);
    const keys = [];
    for (let t = 0; t < 8; t++) {
      const q = pts.map(([r, c]) => {
        let a = r, b = c;
        if (t & 1) [a, b] = [b, -a];
        if (t & 2) [a, b] = [-a, -b];
        if (t & 4) b = -b;
        return [a, b];
      });
      const r0 = Math.min(...q.map((x) => x[0])), c0 = Math.min(...q.map((x) => x[1]));
      keys.push(q.map(([a, b]) => `${a - r0},${b - c0}`).sort().join(' '));
    }
    let best = keys[0];
    for (let i = 1; i < keys.length; i++) if (keys[i] < best) best = keys[i];
    return best;
  }
  const connected = (n, cells) => {
    if (!cells.length) return false;
    const set = new Set(cells), seen = new Set([cells[0]]), st = [cells[0]];
    while (st.length) {
      const k = st.pop();
      for (const j of [k - n, k + n, k % n ? k - 1 : -1, (k + 1) % n ? k + 1 : -1]) if (set.has(j) && !seen.has(j)) { seen.add(j); st.push(j); }
    }
    return seen.size === cells.length;
  };

  // Cells of colour `isGrey` reachable from `from` through that colour,
  // across borders that are not walls.
  function colourReach(ctx, from, isGrey) {
    const { grey, at, s } = ctx;
    const seen = new Set(from);
    for (const cur of seen) for (const [e, o] of at[cur]) if (s[e] !== YES && Boolean(grey[o]) === Boolean(isGrey)) seen.add(o);
    return seen;
  }

  // The 8 turned and mirrored copies of `cells`, as offsets from their
  // top-left corner.
  function orientations(n, cells) {
    const pts = cells.map((k) => [Math.floor(k / n), k % n]);
    const out = new Map();
    for (let t = 0; t < 8; t++) {
      const q = pts.map(([r, c]) => {
        let x = r, y = c;
        if (t & 1) [x, y] = [y, -x];
        if (t & 2) [x, y] = [-x, -y];
        if (t & 4) y = -y;
        return [x, y];
      });
      const r0 = Math.min(...q.map((v) => v[0])), c0 = Math.min(...q.map((v) => v[1]));
      const shape = q.map(([x, y]) => [x - r0, y - c0]);
      out.set(shape.map((v) => v.join(',')).sort().join(' '), shape);
    }
    return [...out.values()];
  }

  // A finished half (colour `doneGrey`) fixes the shape of the other half:
  // some copy of it must fit on reachable cells of the other colour, hold
  // the cells it already has, and touch the finished half.
  function otherHalfFits(ctx, done, have, room, m) {
    const { n, num } = ctx;
    const doneSet = new Set(done);
    const fits = (cells) => cells.every((k) => room.has(k) && (!num[k] || !m || num[k] === m)) && have.every((k) => cells.includes(k));
    const touches = (cells) => cells.some((k) => [k - n, k + n, k % n ? k - 1 : -1, (k + 1) % n ? k + 1 : -1].some((j) => doneSet.has(j)));
    for (const shape of orientations(n, done)) {
      const h = Math.max(...shape.map((v) => v[0])), w = Math.max(...shape.map((v) => v[1]));
      for (let r = 0; r + h < n; r++) {
        for (let c = 0; c + w < n; c++) {
          const cells = shape.map(([x, y]) => (r + x) * n + c + y);
          if (fits(cells) && touches(cells)) return true;
        }
      }
    }
    return false;
  }

  // Checks one region (cells, id g). On a broken rule it sets ctx.why
  // and returns false.
  function checkRegion(ctx, cells, g) {
    const { n, grey, num } = ctx;
    const r = { cells, g, white: cells.filter((x) => !grey[x]), dark: cells.filter((x) => grey[x]) };
    // A region with number m holds m white and m grey cells.
    r.m = Math.max(0, ...cells.map((x) => num[x]));
    const why = countWhy(ctx, r) || halvesWhy(ctx, r) || closedWhy(ctx, r);
    if (!why) return true;
    const at0 = cells.find((x) => num[x]) ?? cells[0];
    ctx.why = why.replace('#', PuzzleShell.cellName(at0, n));
    return false;
  }

  const many = (k) => (k > 1 ? 'cells' : 'cell');

  function countWhy(ctx, { cells, white, dark, m }) {
    if (m && (dark.length > m || white.length > m)) return `Now the region with # holds more than ${m} white or grey ${many(m)}.`;
    if (cells.some((x) => ctx.num[x] && ctx.num[x] !== m)) return 'Now the region with # holds two different numbers.';
    return '';
  }

  // Each half must be able to grow, through its own colour, to its size.
  // A finished half needs a same-shaped other half next to it.
  function halvesWhy(ctx, { cells, g, white, dark, m }) {
    const { grey, at, id, s } = ctx;
    const need = Math.max(1, m, white.length, dark.length);
    const reachAll = new Set(cells);
    for (const cur of reachAll) for (const [e, o] of at[cur]) if (s[e] !== YES) reachAll.add(o);
    const whiteRoom = white.length ? colourReach(ctx, white, false) : new Set([...reachAll].filter((x) => !grey[x]));
    const greyRoom = dark.length ? colourReach(ctx, dark, true) : new Set([...reachAll].filter((x) => grey[x]));
    if (whiteRoom.size < need || greyRoom.size < need) return `Now the region with # can not reach ${need} white and ${need} grey ${many(need)}.`;
    // A half is finished when it has m cells, or no border lets it grow.
    const shut = (half) => half.every((x) => at[x].every(([e, o]) => grey[o] !== grey[x] || id[o] === g || s[e] === YES));
    const finished = (half) => half.length && (half.length === m || shut(half));
    if (finished(white) && !otherHalfFits(ctx, white, dark, greyRoom, m)) return 'Now the white half of the region with # is complete, but no grey half of the same shape fits next to it.';
    if (finished(dark) && !otherHalfFits(ctx, dark, white, whiteRoom, m)) return 'Now the grey half of the region with # is complete, but no white half of the same shape fits next to it.';
    return '';
  }

  function closedWhy(ctx, { cells, g, white, dark, m }) {
    const { n, at, id, s, done } = ctx;
    const closed = done || cells.every((x) => at[x].every(([e, o]) => id[o] === g || s[e] === YES));
    if (!closed) return '';
    if (white.length !== dark.length) return 'Now the region with # is closed, with more cells of one colour.';
    if (!connected(n, white) || !connected(n, dark)) return 'Now the region with # is closed, but one colour is split in two.';
    if (shapeKey(n, white) !== shapeKey(n, dark)) return 'Now the region with # is closed, but its white and grey halves have different shapes.';
    if (m && m !== white.length) return 'Now the region with # is closed with the wrong size.';
    return '';
  }

  function model(p) {
    const { n, num, grey, edges } = p;
    const cons = [];
    // Two cells with different numbers are apart: a region holds as many
    // white as grey cells, so all its numbers are the same.
    edges.forEach(([a, b], i) => {
      if (num[a] && num[b] && num[a] !== num[b]) cons.push({ cells: [i], min: 1, max: 1, why: () => 'These numbers differ, so the cells are in different regions.' });
    });
    const at = Array.from({ length: n * n }, () => []);
    edges.forEach(([a, b], i) => { at[a].push([i, b]); at[b].push([i, a]); });
    let why = '';
    // The region of cell k (cells joined by open walls), marked as g.
    function regionAt(s, id, k, g) {
      const cells = [k];
      id[k] = g;
      for (const cur of cells) for (const [e, o] of at[cur]) if (id[o] < 0 && s[e] === NO) { id[o] = g; cells.push(o); }
      return cells;
    }
    function check(s, done) {
      const id = new Int32Array(n * n).fill(-1);
      const ctx = { n, grey, num, at, id, s, done, why: '' };
      let g = 0;
      for (let k = 0; k < n * n; k++) {
        if (id[k] >= 0) continue;
        if (!checkRegion(ctx, regionAt(s, id, k, g), g)) { why = ctx.why; return false; }
        g++;
      }
      for (let i = 0; i < edges.length; i++) {
        if (s[i] === YES && id[edges[i][0]] === id[edges[i][1]]) { why = 'Now a wall sits inside one region.'; return false; }
      }
      return true;
    }
    // A group of touching cells with the same number m, closed off from
    // all other cells, is m-sized regions only. With 2m cells it is one
    // region: no wall inside.
    function propagate(s, log) {
      const seen = new Uint8Array(n * n);
      for (let k = 0; k < n * n; k++) {
        const m = num[k];
        if (!m || seen[k]) continue;
        const { group, open } = sameNumberGroup(s, k, seen);
        if (open) continue;
        if (group.length % (2 * m)) return Binary.failStep('the area at @ can not be split into two equal parts', group[0]);
        const walls = group.length === 2 * m ? innerWalls(s, group) : [];
        if (!walls.length) continue;
        for (const e of walls) s[e] = NO;
        if (log) {
          log.push({ cells: walls, v: NO, reason: `The ${m}s with ${PuzzleShell.cellName(k, n)} are ${2 * m} cells that no other cell can join, so they are one region. No wall goes inside it.` });
        }
        return walls.length;
      }
      return 0;
    }
    // Touching cells with the number of k (not across walls). `open`: an
    // unnumbered cell could join them.
    function sameNumberGroup(s, k, seen) {
      const group = [k];
      seen[k] = 1;
      let open = false;
      for (const cur of group) {
        for (const [e, o] of at[cur]) {
          if (s[e] === YES) continue;
          if (!num[o]) open = true;
          else if (num[o] === num[k] && !seen[o]) {
            seen[o] = 1;
            group.push(o);
          }
        }
      }
      return { group, open };
    }
    // Open borders between cells of the group.
    function innerWalls(s, group) {
      const inside = new Set(group);
      const walls = new Set();
      for (const cur of group) for (const [e, o] of at[cur]) if (inside.has(o) && s[e] === UNKNOWN) walls.add(e);
      return [...walls];
    }
    // The broken rule, for the hint text.
    const whyBroken = (s) => (check(s, !s.includes(UNKNOWN)) === false ? why : '');
    return { N: edges.length, cons, check, propagate, whyBroken };
  }

  // Tile the grid with regions: a small shape plus a turned or mirrored
  // copy next to it. Returns { region per cell, grey } or null.
  function randomTiling(n, deadline) {
    const N = n * n;
    const reg = new Int32Array(N).fill(-1);
    const grey = new Uint8Array(N);
    let count = 0;
    const shapes = [[[0, 0]], [[0, 0], [0, 1]], [[0, 0], [1, 0]], [[0, 0], [0, 1], [0, 2]], [[0, 0], [1, 0], [2, 0]],
      [[0, 0], [0, 1], [1, 0]], [[0, 0], [0, 1], [1, 1]], [[0, 0], [1, 0], [1, 1]], [[0, 0], [1, -1], [1, 0]]];
    const tf = (pts, t) => pts.map(([r, c]) => {
      let a = r, b = c;
      if (t & 1) [a, b] = [b, -a];
      if (t & 2) [a, b] = [-a, -b];
      if (t & 4) b = -b;
      return [a, b];
    });

    const tryOrientation = (q, r0, c0, Ak, rec) => {
      for (const [qa, qb] of q) {
        const B = q.map(([a, b]) => [r0 + a - qa, c0 + b - qb]);
        if (B.some(([a, b]) => a < 0 || b < 0 || a >= n || b >= n || reg[a * n + b] >= 0)) continue;
        const Bk = B.map(([a, b]) => a * n + b);
        if (Bk.some((x) => Ak.includes(x))) continue;
        const g = Math.random() < 0.5;
        Ak.forEach((x) => { reg[x] = count; grey[x] = g ? 1 : 0; });
        Bk.forEach((x) => { reg[x] = count; grey[x] = g ? 0 : 1; });
        count++;
        if (rec()) return true;
        count--;
        Ak.concat(Bk).forEach((x) => { reg[x] = -1; grey[x] = 0; });
      }
      return false;
    };

    const placePair = (sh, A, Ak, rec) => {
      const tries = [];
      for (let t = 0; t < 8; t++) for (const [ar, ac] of A) for (const [dr, dc] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) tries.push([t, ar + dr, ac + dc]);
      for (const [t, r0, c0] of PuzzleShell.shuffle(tries).slice(0, 24)) {
        if (tryOrientation(tf(sh, t), r0, c0, Ak, rec)) return true;
      }
      return false;
    };

    const rec = () => {
      if (Date.now() > deadline) return false;
      const k = reg.indexOf(-1);
      if (k < 0) return true;
      const r = Math.floor(k / n), c = k % n;
      for (const sh of PuzzleShell.shuffle(shapes.slice())) {
        const A = sh.map(([a, b]) => [r + a, c + b]);
        if (A.some(([a, b]) => a < 0 || b < 0 || a >= n || b >= n || reg[a * n + b] >= 0)) continue;
        const Ak = A.map(([a, b]) => a * n + b);
        if (placePair(sh, A, Ak, rec)) return true;
      }
      return false;
    };
    return rec() ? { reg, grey } : null;
  }

  function thinGivens(p, stop, unique) {
    const N = p.n * p.n;
    const shown = p.num.slice();
    for (const k of PuzzleShell.shuffle([...new Array(N).keys()])) {
      if (!p.num[k]) continue;
      const keep = p.num[k];
      p.num[k] = 0;
      if (!unique()) p.num[k] = keep;
      if (Date.now() > stop) break;
    }
    PuzzleShell.addClues(p.num, shown);
  }

  function generate(half) {
    const n = 2 * half;
    const deadline = PuzzleShell.makeUntil(15000);
    while (Date.now() < deadline) {
      const N = n * n;
      const til = randomTiling(n, Math.min(deadline, Date.now() + 200));
      if (!til) continue;
      const { reg, grey } = til;
      const p = prepare({ n, grey, num: new Uint8Array(N) });
      const sol = Uint8Array.from(p.edges, ([a, b]) => (reg[a] !== reg[b] ? YES : NO));
      // A number in every cell to start. If the rules can not solve that,
      // the tiling has regions that can swap cells: take a new one.
      const rooms = [];
      reg.forEach((g, k) => { rooms[g] ??= []; rooms[g].push(k); });
      for (const cells of rooms) for (const k of cells) p.num[k] = cells.length / 2;
      const unique = () => Binary.isUnique(model(p));
      if (!unique()) continue;
      thinGivens(p, Math.min(deadline, Date.now() + 3000), unique);
      p.solution = sol;
      return p;
    }
    return null;
  }

  const NS = 'http://www.w3.org/2000/svg';
  const el = (name, attrs, parent) => {
    const e = document.createElementNS(NS, name);
    for (const a in attrs) e.setAttribute(a, attrs[a]);
    if (parent) parent.appendChild(e);
    return e;
  };

  function render(p, state, opts = {}) {
    const { n, num, edges, solution } = p;
    const { readonly, result, hint, onChange } = opts;
    const s = Math.max(28, Math.min(48, Math.floor((Math.min(window.innerWidth, 900) - 40) / n)));
    const W = n * s;
    // Labels on top and left: the hints name cells like "B2".
    const L = PuzzleShell.SVG_LABEL;
    const svg = el('svg', { width: W + 8 + L, height: W + 8 + L, class: 'gx-board pt-board' + (readonly ? ' readonly' : '') });
    PuzzleShell.svgLabels(svg, n, n, s, 4);
    const g = el('g', { transform: `translate(${L + 4} ${L + 4})` }, svg);
    el('rect', { x: 0, y: 0, width: W, height: W, class: 'gx-bg' }, g);
    for (let k = 0; k < n * n; k++) if (p.grey[k]) el('rect', { x: (k % n) * s, y: Math.floor(k / n) * s, width: s, height: s, class: 'dc-grey' }, g);
    const seg = ([a, b, across]) => {
      const r = Math.floor(b / n), c = b % n;
      return across ? [c * s, r * s, (c + 1) * s, r * s] : [c * s, r * s, c * s, (r + 1) * s];
    };
    const hintSet = new Set(hint ? hint.cells : []);
    const show = result ? solution : state;
    edges.forEach((e, i) => {
      const [x1, y1, x2, y2] = seg(e);
      let cls = '';
      if (result && state[i] === YES) cls = solution[i] === YES ? ' ok' : ' bad';
      else if (result && solution[i] === YES) cls = state[i] ? ' bad' : ' miss'; // marked "no", or not entered yet
      if (hintSet.has(i)) cls += ' hint';
      // The answer's lines; on the result view also wrong lines (red).
      // A hinted line shows in the hint colour, also before it is drawn.
      if (show[i] === YES || cls.includes('bad') || hintSet.has(i)) el('line', { x1, y1, x2, y2, class: 'bb-wall' + cls }, g);
      else {
        el('line', { x1, y1, x2, y2, class: 'gx-grid' }, g);
        if (state[i] === NO && !result) {
          const cx = (x1 + x2) / 2, cy = (y1 + y2) / 2, d = s * 0.08;
          el('path', { d: `M${cx - d} ${cy - d}L${cx + d} ${cy + d}M${cx + d} ${cy - d}L${cx - d} ${cy + d}`, class: 'lp-cross' }, g);
        }
      }
    });
    el('rect', { x: 0, y: 0, width: W, height: W, class: 'gx-frame', fill: 'none' }, g);
    for (let k = 0; k < n * n; k++) {
      if (!num[k]) continue;
      el('text', { x: (k % n) * s + s / 2, y: Math.floor(k / n) * s + s / 2, 'font-size': s * 0.42, class: 'pt-clue' }, g).textContent = num[k];
    }
    if (!readonly) edges.forEach((e, i) => {
      const [x1, y1, x2, y2] = seg(e);
      const hit = el('line', { x1, y1, x2, y2, class: 'gx-hit', 'stroke-width': s * 0.35 }, g);
      const cycle = (back) => { const order = back ? [UNKNOWN, NO, YES] : [UNKNOWN, YES, NO]; state[i] = order[(order.indexOf(state[i]) + 1) % 3]; onChange(); };
      hit.addEventListener('click', () => cycle(false));
      hit.addEventListener('contextmenu', (ev) => { ev.preventDefault(); cycle(true); });
    });
    return svg;
  }

  // Hints: rule steps, then tries ("Suppose ... then a rule breaks").
  // A step names the two cells beside the border, like "B2–B3".
  function hints(p, state) {
    const name = (i) => p.edges[i].slice(0, 2).map((k) => PuzzleShell.cellName(k, p.n)).join('–');
    return Binary.hints(model(p), state, p.solution, 'wall', 'cross', name);
  }

  PuzzleShell.start({
    id: 'double-choco',
    name: 'Double Choco',
    rules: 'Half of the cells are grey. Draw walls on cell borders to divide the grid into regions. Each region holds ' +
      'one white area and one grey area with the same shape and size (they may be turned or mirrored). A number tells ' +
      'how many cells of its own colour its region holds.',
    controls: 'Click a cell border to draw a wall, again for a cross, again to clear. Right click cycles back.',
    size: { min: 2, max: 3, def: 2, text: (h) => `${2 * h}×${2 * h}` },
    solvedText: 'Perfectly split chocolate — nicely done.',
    generate,
    encode: (p) => ({ n: p.n, m: Array.from(p.num).join(','), y: Array.from(p.grey).join('') }),
    decode(d) {
      const n = d?.n;
      if (!Number.isInteger(n) || n < 3 || n > 12) throw new Error('Invalid board size');
      const num = Uint8Array.from(String(d.m).split(','), Number);
      if (num.length !== n * n || typeof d.y !== 'string' || d.y.length !== n * n) throw new Error('Invalid puzzle');
      const p = prepare({ n, num, grey: Uint8Array.from(d.y, Number) });
      const m = model(p);
      const t = Binary.logicSolve(m);
      if (t && !t.includes(UNKNOWN) && m.check(t, true) !== false) { p.solution = t; return p; }
      const res = Binary.solve(m, 2, 50000, t || undefined);
      if (res.solutions.length !== 1) throw new Error('Puzzle has no unique solution');
      p.solution = res.solutions[0];
      return p;
    },
    newState: (p) => new Uint8Array(p.edges.length),
    saveState: (s) => Array.from(s).join(''),
    loadState(p, v) {
      const s = new Uint8Array(p.edges.length);
      if (typeof v === 'string' && v.length === s.length) for (let i = 0; i < s.length; i++) s[i] = Number(v[i]) % 3;
      return s;
    },
    render,
    check: (p, s) => s.every((v, i) => (v === YES) === (p.solution[i] === YES)),
    hints,
    applyHint(p, s, h) { for (const i of h.cells) s[i] = h.v; },
  });
})();
