// Yagit (Goats and Wolves). Draw lines on cell borders that start and end
// at the outer frame. Lines run straight and may cross, but they turn
// only at dots, and at a dot they never cross. Every region the lines make
// holds goats or wolves, never both, and no region is empty. Not every dot
// must be used.
// The Binary solver runs on inner borders (YES = line).
// p.num: 1 goat (circle), 2 wolf (square).

(() => {
  const { UNKNOWN, YES, NO } = Binary;

  // Border between cells a and b as an edge index, or -1 if there is none.
  function borderAt(idx, a, b, ok) {
    return ok ? idx.get(a + ',' + b) : -1;
  }

  // Point (i, j) with the inner borders that meet there; null at a corner.
  function pointAt(idx, n, i, j) {
    const fi = i === 0 || i === n, fj = j === 0 || j === n;
    if (fi && fj) return null;
    const innerI = i > 0 && i < n, innerJ = j > 0 && j < n;
    const up = borderAt(idx, (i - 1) * n + j - 1, (i - 1) * n + j, i > 0 && innerJ);
    const down = borderAt(idx, i * n + j - 1, i * n + j, i < n && innerJ);
    const left = borderAt(idx, (i - 1) * n + j - 1, i * n + j - 1, j > 0 && innerI);
    const right = borderAt(idx, (i - 1) * n + j, i * n + j, j < n && innerI);
    const dirs = [up, down, left, right];
    return { k: i * (n + 1) + j, es: dirs.filter((e) => e >= 0), frame: fi || fj ? 2 : 0, dirs };
  }

  function prepare(p) {
    const { n } = p;
    p.edges = []; // [cellA, cellB, across?]
    for (let k = 0; k < n * n; k++) {
      if (k % n < n - 1) p.edges.push([k, k + 1, false]); // vertical border
      if (k + n < n * n) p.edges.push([k, k + n, true]); // horizontal border
    }
    const idx = new Map(p.edges.map(([a, b], i) => [a + ',' + b, i]));
    // Points (i, j), 0..n, without frame corners: inner borders meeting there.
    p.points = [];
    for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) {
      const pt = pointAt(idx, n, i, j);
      if (pt) p.points.push(pt);
    }
    return p;
  }

  function model(p) {
    const { n, num, edges, points, dot } = p;
    const cons = [];
    for (const { k, es, frame, dirs } of points) {
      if (frame) continue;
      const [up, down, left, right] = dirs;
      if (!dot[k]) {
        // Lines go straight here: up = down and left = right.
        cons.push({ cells: [up, down], w: [1, -1], min: 0, max: 0, why: () => 'Lines turn only at dots, so this line goes straight on.' }, { cells: [left, right], w: [1, -1], min: 0, max: 0, why: () => 'Lines turn only at dots, so this line goes straight on.' });
      } else cons.push({ cells: es, min: 0, max: 2, why: () => 'Lines never cross at a dot.' });
    }
    const at = Array.from({ length: n * n }, () => []);
    edges.forEach(([a, b], i) => { at[a].push([i, b]); at[b].push([i, a]); });
    // A dot holds no line or exactly one line (two pieces).
    const dotsOk = (s) => points.every(({ k, es, frame }) =>
      frame || !dot[k] || es.some((e) => s[e] === UNKNOWN) || es.filter((e) => s[e] === YES).length !== 1 || Binary.fail('a line ends at a dot'));
    // Region from cell k as group g: false if it mixes animals, or is
    // closed (or done) and empty.
    function regionOk(s, done, id, k, g) {
      const cells = [k];
      id[k] = g;
      for (const cur of cells) for (const [e, o] of at[cur]) if (id[o] < 0 && s[e] === NO) { id[o] = g; cells.push(o); }
      const kinds = new Set(cells.map((x) => num[x]).filter(Boolean));
      if (kinds.size > 1) return Binary.fail('the region at @ has two kinds of animals', k);
      const closed = done || cells.every((x) => at[x].every(([e, o]) => id[o] === g || s[e] === YES));
      return !closed || kinds.size > 0 || Binary.fail('the region at @ is closed without an animal', k);
    }
    function check(s, done) {
      if (!dotsOk(s)) return false;
      const id = new Int32Array(n * n).fill(-1);
      let g = 0;
      for (let k = 0; k < n * n; k++) {
        if (id[k] >= 0) continue;
        if (!regionOk(s, done, id, k, g)) return false;
        g++;
      }
      return true;
    }
    return { N: edges.length, cons, check };
  }

  // Edge index per "i,j,d" (d: 0 up 1 down 2 left 3 right from point (i, j)).
  function segments(p) {
    const segAt = new Map();
    for (const pt of p.points) {
      const i = Math.floor(pt.k / (p.n + 1)), j = pt.k % (p.n + 1);
      pt.dirs.forEach((e, d) => { if (e >= 0) segAt.set(`${i},${j},${d}`, e); });
    }
    return segAt;
  }

  // One line from a random frame point inward, straight, turning only at
  // dots. Returns its edges and dots, or null if it hits a used part.
  // At a dot a line may turn left or right.
  function turnAtDot(d) {
    if (Math.random() >= 0.6) return d;
    return (d < 2 ? 2 : 0) + (Math.random() < 0.5 ? 0 : 1);
  }

  function walkLine(p, segAt, wall, usedDot) {
    const { n } = p;
    const side = Math.floor(Math.random() * 4), x = 1 + Math.floor(Math.random() * (n - 1));
    let [i, j, d] = [[0, x, 1], [n, x, 0], [x, 0, 3], [x, n, 2]][side];
    const segs = [];
    const dotsHere = [];
    for (let guard = 0; guard < 4 * n; guard++) {
      const e = segAt.get(`${i},${j},${d}`);
      if (e === undefined) break;
      if (wall[e] || segs.includes(e)) return null;
      segs.push(e);
      [i, j] = [i + [-1, 1, 0, 0][d], j + [0, 0, -1, 1][d]];
      if (i === 0 || j === 0 || i === n || j === n) break;
      const k = i * (n + 1) + j;
      if (!p.dot[k]) continue;
      if (usedDot.has(k) || dotsHere.includes(k)) return null;
      dotsHere.push(k);
      d = turnAtDot(d);
    }
    return segs.length ? { segs, dotsHere } : null;
  }

  function drawLines(p) {
    const N = p.n * p.n;
    const wall = new Uint8Array(p.edges.length);
    const segAt = segments(p);
    const usedDot = new Set();
    const lines = 2 + Math.floor(Math.random() * p.n);
    for (let t = 0; t < lines * 4 && wall.reduce((a, b) => a + b, 0) < N; t++) {
      const line = walkLine(p, segAt, wall, usedDot);
      if (!line) continue;
      line.segs.forEach((e) => { wall[e] = 1; });
      line.dotsHere.forEach((k) => usedDot.add(k));
    }
    return wall;
  }

  // Regions of cells split by the walls: region id per cell and cell lists.
  function regionsOf(N, at, wall) {
    const reg = new Int32Array(N).fill(-1);
    const regs = [];
    for (let k = 0; k < N; k++) {
      if (reg[k] >= 0) continue;
      const cells = [k];
      reg[k] = regs.length;
      for (const cur of cells) for (const [e, o] of at[cur]) if (reg[o] < 0 && !wall[e]) { reg[o] = regs.length; cells.push(o); }
      regs.push(cells);
    }
    return { reg, regs };
  }

  // Add animals until the rules alone solve the board. A new animal goes
  // next to a border the rules can not decide yet. True if it is unique.
  function addAnimals(p, at, kind, reg, deadline) {
    const N = p.n * p.n;
    for (let add = 0; add < N && Date.now() < deadline; add++) {
      const m = model(p);
      const t = Binary.logicSolve(m);
      if (!t) return false;
      if (!t.includes(UNKNOWN)) return m.check(t, true) !== false;
      if (Binary.isUnique(m, Binary.lastResort(deadline))) return true;
      const free = [...new Array(N).keys()].filter((k) => !p.num[k]);
      const near = free.filter((k) => at[k].some(([e]) => t[e] === UNKNOWN));
      const pick = near.length ? near : free;
      if (!pick.length) return false;
      const k = pick[Math.floor(Math.random() * pick.length)];
      p.num[k] = kind[reg[k]];
    }
    return false;
  }

  function randomDots(n) {
    const dot = new Uint8Array((n + 1) * (n + 1));
    for (let i = 1; i < n; i++) for (let j = 1; j < n; j++) if (Math.random() < 0.18) dot[i * (n + 1) + j] = 1;
    return dot;
  }

  function generate(n) {
    const deadline = PuzzleShell.makeUntil(8000);
    while (Date.now() < deadline) {
      const N = n * n;
      const p = prepare({ n, num: new Uint8Array(N), dot: randomDots(n) });
      const wall = drawLines(p);
      const sol = Uint8Array.from(wall, (v) => (v ? YES : NO));
      // Regions and animals.
      const at = Array.from({ length: N }, () => []);
      p.edges.forEach(([a, b], e) => { at[a].push([e, b]); at[b].push([e, a]); });
      const { reg, regs } = regionsOf(N, at, wall);
      if (regs.length < 3) continue;
      const kind = regs.map(() => 1 + Math.floor(Math.random() * 2));
      regs.forEach((cells, g) => { p.num[cells[Math.floor(Math.random() * cells.length)]] = kind[g]; });
      if (model(p).check(sol, true) === false) continue;
      if (!addAnimals(p, at, kind, reg, deadline)) continue;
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
    const { n, num, edges, dot, solution } = p;
    const { readonly, result, hint, onChange } = opts;
    const s = Math.max(28, Math.min(48, Math.floor((Math.min(window.innerWidth, 900) - 40) / n)));
    const W = n * s;
    // Labels on top and left: the hints name cells like "B2".
    const L = PuzzleShell.SVG_LABEL;
    const svg = el('svg', { width: W + 8 + L, height: W + 8 + L, class: 'gx-board pt-board' + (readonly ? ' readonly' : '') });
    PuzzleShell.svgLabels(svg, n, n, s, 4);
    const g = el('g', { transform: `translate(${L + 4} ${L + 4})` }, svg);
    el('rect', { x: 0, y: 0, width: W, height: W, class: 'gx-bg' }, g);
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
    for (let k = 0; k < (n + 1) * (n + 1); k++) {
      if (!dot[k]) continue;
      el('circle', { cx: (k % (n + 1)) * s, cy: Math.floor(k / (n + 1)) * s, r: s * 0.1, class: 'bb-dot' }, g);
    }
    for (let k = 0; k < n * n; k++) {
      if (!num[k]) continue;
      const cx = (k % n) * s + s / 2, cy = Math.floor(k / n) * s + s / 2;
      if (num[k] === 1) el('circle', { cx, cy, r: s * 0.25, class: 'yg-goat' }, g);
      else el('rect', { x: cx - s * 0.22, y: cy - s * 0.22, width: s * 0.44, height: s * 0.44, class: 'yg-wolf' }, g);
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
    return Binary.hints(model(p), state, p.solution, 'line', 'cross', name);
  }

  PuzzleShell.start({
    id: 'yagit',
    name: 'Yagit',
    rules: 'Draw lines on cell borders that start and end at the outer frame. Lines run straight and may cross, but they ' +
      'turn only at dots, and they never cross at a dot. Every region holds goats (circles) or wolves (squares), never ' +
      'both, and no region is empty. Not every dot must be used.',
    controls: 'Click a cell border to draw a line, again for a cross, again to clear. Right click cycles back.',
    size: { min: 4, max: 6, def: 5 },
    solvedText: 'Goats safe from wolves — nicely done.',
    generate,
    encode: (p) => ({ n: p.n, m: Array.from(p.num).join(','), d: Array.from(p.dot).join('') }),
    decode(d) {
      const n = d?.n;
      if (!Number.isInteger(n) || n < 3 || n > 12) throw new Error('Invalid board size');
      const num = Uint8Array.from(String(d.m).split(','), Number);
      if (num.length !== n * n || typeof d.d !== 'string' || d.d.length !== (n + 1) * (n + 1)) throw new Error('Invalid puzzle');
      const p = prepare({ n, num, dot: Uint8Array.from(d.d, Number) });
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
