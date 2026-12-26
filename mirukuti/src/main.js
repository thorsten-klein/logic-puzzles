// Mirukuti (Milk Tea). Join each black circle with two white circles by
// a T-shaped line: the two whites are joined by a straight bar, and the
// black's straight stem meets the bar between them. Lines never cross or
// touch other circles. p = { R, C, col } (0 empty, 1 white, 2 black).
// The player draws the lines. State: 0 open, 1 line, 2 cross per grid
// edge, as in the loop engine (Loop.grid).

(() => {
  const { LINE, CROSS } = Loop;
  // All T shapes for each black circle.
  // From joint j, the cells of the bar arm in direction (br, bc) up to a
  // white circle; null if it runs into the edge or another circle.
  function arm(p, at, j, br, bc) {
    const { C, col } = p;
    const cells = [];
    for (let t = 1; ; t++) {
      const x = at(Math.floor(j / C) + br * t, (j % C) + bc * t);
      if (x < 0) return null;
      if (col[x] === 1) return { cells, end: x };
      if (col[x]) return null;
      cells.push(x);
    }
  }

  // Every way for black circle k to go out by a stem in direction
  // (dr, dc) and meet a bar with a white circle at each end.
  function stemOptions(p, at, k, dr, dc) {
    const { C, col } = p;
    const r0 = Math.floor(k / C), c0 = k % C;
    const out = [];
    const stem = [];
    for (let i = 1; ; i++) {
      const j = at(r0 + dr * i, c0 + dc * i);
      if (j < 0 || col[j]) return out;
      stem.push(j);
      // Bar through j, perpendicular to the stem.
      const a = arm(p, at, j, dc, dr), b = arm(p, at, j, -dc, -dr);
      if (a && b) out.push({ black: k, whites: [a.end, b.end], cells: [...stem, ...a.cells, ...b.cells], joint: j });
    }
  }

  function prepare(p) {
    const { R, C, col } = p;
    const at = (r, c) => (r >= 0 && c >= 0 && r < R && c < C ? r * C + c : -1);
    p.opts = [];
    for (let k = 0; k < R * C; k++) {
      if (col[k] !== 2) continue;
      for (const [dr, dc] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) p.opts.push(...stemOptions(p, at, k, dr, dc));
    }
    p.by = new Map();
    p.opts.forEach((o, i) => {
      for (const x of [o.black, ...o.whites]) { if (!p.by.has(x)) { p.by.set(x, []); } p.by.get(x).push(i); }
    });
    p.g = Loop.grid(R, C);
    p.opts.forEach((o) => addEdges(p.g, o));
    return p;
  }

  // The cells of the straight line from a to b.
  function between(C, a, b) {
    const step = Math.sign(b - a) * (Math.floor(a / C) === Math.floor(b / C) ? 1 : C);
    const cells = [a];
    while (cells.at(-1) !== b) cells.push(cells.at(-1) + step);
    return cells;
  }

  // The grid edges of the straight line from a to b.
  function edgesOn(g, a, b) {
    const cells = between(g.C, a, b);
    return cells.slice(1).map((x, i) => g.cellEdges[x].find((e) => e >= 0 && g.ends[e].includes(cells[i])));
  }

  // Notes the edges of T shape o, and the other edges at its cells:
  // they must stay without a line.
  function addEdges(g, o) {
    o.bar = edgesOn(g, ...o.whites);
    o.stem = edgesOn(g, o.black, o.joint);
    o.edges = [...o.bar, ...o.stem];
    const own = new Set(o.edges);
    const near = [o.black, ...o.whites, ...o.cells].flatMap((k) => g.cellEdges[k]);
    o.around = near.filter((e) => e >= 0 && !own.has(e));
  }

  // The answer as edges, from the picked T shapes.
  function answerOf(p, picked) {
    const s = new Uint8Array(p.g.E);
    p.opts.forEach((o, i) => { if (picked[i]) for (const e of o.edges) s[e] = LINE; });
    return s;
  }

  const clash = (a, b) => a.black === b.black || a.whites.some((w) => b.whites.includes(w)) || a.cells.some((x) => b.cells.includes(x));

  // Each circle is used once; clashing shapes rule each other out.
  // Returns false if broken.
  function settle(p, st, log) {
    for (let k = 0; k < p.R * p.C; k++) if (p.col[k] && !p.by.has(k)) return false;
    return PuzzleShell.settleOptions([...p.by.values()], st, (i, j) => clash(p.opts[i], p.opts[j]), log,
      (open) => ({ opts: open, v: 1, reason: 'This circle can only be joined in one way.' }));
  }


  function solve(p, stopAt = 2) {
    const out = [];
    let nodes = 0;
    (function rec(st) {
      if (out.length >= stopAt || ++nodes > 50000) return;
      if (!settle(p, st)) return;
      const i = st.indexOf(0);
      if (i < 0) { out.push(Uint8Array.from(st, (v) => (v === 1 ? 1 : 0))); return; }
      for (const v of [1, 2]) { const t = Uint8Array.from(st); t[i] = v; rec(t); }
    })(new Uint8Array(p.opts.length));
    return out;
  }

  // A random T shape: a bar with white ends and a stem with a black tip.
  // Null if it leaves the board or hits a used cell.
  function randomShape(R, C, used) {
    const horiz = Math.random() < 0.5;
    const len = 2 + Math.floor(Math.random() * 4);
    const stemLen = 1 + Math.floor(Math.random() * 3);
    const r = Math.floor(Math.random() * R), c = Math.floor(Math.random() * C);
    const bar = [];
    for (let i = 0; i <= len; i++) bar.push(horiz ? [r, c + i] : [r + i, c]);
    const mid = 1 + Math.floor(Math.random() * (len - 1));
    const side = Math.random() < 0.5 ? -1 : 1;
    const stem = [];
    for (let i = 1; i <= stemLen; i++) stem.push(horiz ? [r + side * i, c + mid] : [r + mid, c + side * i]);
    const all = [...bar, ...stem];
    if (all.some(([a, b]) => a < 0 || b < 0 || a >= R || b >= C || used[a * C + b])) return null;
    return { all, ends: [bar[0], bar[len]], tip: stem.at(-1) };
  }

  function randomCircles(R, C) {
    const N = R * C;
    const col = new Int8Array(N), used = new Uint8Array(N);
    for (let t = 0; t < N * 4; t++) {
      const shape = randomShape(R, C, used);
      if (!shape) continue;
      shape.all.forEach(([a, b]) => { used[a * C + b] = 1; });
      for (const [a, b] of shape.ends) col[a * C + b] = 1;
      col[shape.tip[0] * C + shape.tip[1]] = 2;
    }
    return col;
  }

  // A board is more fun with many T shapes, and with many circles that
  // have more than one way at the start.
  function funOf(p) {
    const empty = new Uint8Array(p.g.E);
    const circles = [...p.by.keys()];
    return circles.length / 3 + 2 * circles.filter((k) => !sureLines(p, empty, k)).length;
  }

  // Makes boards for a short time and keeps the one that is most fun.
  function generate(n) {
    const deadline = PuzzleShell.makeUntil(6000), soon = Date.now() + 700;
    let best = null, most = -1;
    while (Date.now() < (best ? soon : deadline)) {
      const p = prepare({ R: n, C: n, col: randomCircles(n, n) });
      if (!p.opts.length) continue;
      const fun = funOf(p);
      if (fun <= most) continue;
      const sols = solve(p);
      if (sols.length !== 1) continue;
      p.solution = answerOf(p, sols[0]);
      if (!PuzzleShell.staysEasy(p)) continue;
      best = p;
      most = fun;
    }
    return best;
  }

  const NS = 'http://www.w3.org/2000/svg';
  function el(name, attrs, parent) {
    const e = document.createElementNS(NS, name);
    for (const a in attrs) e.setAttribute(a, attrs[a]);
    if (parent) parent.appendChild(e);
    return e;
  }

  // Is T shape o drawn in full, with no other line at its cells?
  const isDone = (o, s) => o.edges.every((e) => s[e] === LINE) && o.around.every((e) => s[e] !== LINE);

  function render(p, state, opts = {}) {
    // The circles of a finished T are filled with tea.
    const done = new Set(opts.result ? [] : p.opts.filter((o) => isDone(o, state)).flatMap((o) => [o.black, ...o.whites]));
    const drawCell = (layer, k, x, y, s) => {
      if (!p.col[k]) return;
      const cls = p.col[k] === 1 ? 'mk-white' : 'mk-black';
      el('circle', { cx: x, cy: y, r: s * 0.3, class: done.has(k) ? cls + ' done' : cls }, layer);
    };
    const svg = Loop.render({ g: p.g }, state, { ...opts, solution: p.solution }, drawCell, true);
    svg.classList.add('mk-board');
    if (!opts.readonly) addDrag(p, state, svg, opts.onChange);
    return svg;
  }

  // The cell where a drag from cell a to cell b ends: straight along the
  // longer way, and not past the next circle.
  function dragEnd(p, a, b) {
    const { C, col } = p;
    const dr = Math.floor(b / C) - Math.floor(a / C), dc = (b % C) - (a % C);
    const goal = Math.abs(dc) >= Math.abs(dr) ? a + dc : a + dr * C;
    if (goal === a) return a;
    return between(C, a, goal).slice(1).find((k) => col[k]) ?? goal;
  }

  // Drag: draws a straight line. Over a line that is there, it erases.
  // A click without a move goes to the edges (see Loop.render).
  function addDrag(p, state, svg, onChange) {
    const { R, C } = p;
    let from = -1, to = -1, ghost = null;
    const cellAt = (ev) => {
      const b = svg.getBoundingClientRect();
      const part = (v, n) => Math.max(0, Math.min(n - 1, Math.floor(v * n)));
      return part((ev.clientY - b.top) / b.height, R) * C + part((ev.clientX - b.left) / b.width, C);
    };
    const showGhost = () => {
      ghost?.remove();
      ghost = null;
      if (to === from) return;
      const s = (svg.getAttribute('width') - 4) / C;
      const at = (k) => [(k % C + 0.5) * s + 2, (Math.floor(k / C) + 0.5) * s + 2];
      const [x1, y1] = at(from), [x2, y2] = at(to);
      ghost = el('line', { x1, y1, x2, y2, class: 'mk-drag' }, svg);
    };
    const stop = () => {
      from = -1;
      to = -1;
      ghost?.remove();
    };
    svg.addEventListener('pointerdown', (ev) => {
      if (ev.button !== 0) return;
      from = cellAt(ev);
      to = from;
    });
    svg.addEventListener('pointermove', (ev) => {
      if (from < 0) return;
      const end = dragEnd(p, from, cellAt(ev));
      if (end === to) return;
      // From here on it is a drag: no click at its end.
      svg.setPointerCapture(ev.pointerId);
      to = end;
      showGhost();
    });
    svg.addEventListener('pointerup', () => {
      const line = from >= 0 && from !== to ? edgesOn(p.g, from, to) : [];
      stop();
      if (!line.length) return;
      const v = line.every((e) => state[e] === LINE) ? 0 : LINE;
      for (const e of line) state[e] = v;
      onChange();
    });
    svg.addEventListener('pointercancel', stop);
  }

  // The T shapes of circle k that still fit the marks on the board.
  const fits = (o, s) => o.edges.every((e) => s[e] !== CROSS) && o.around.every((e) => s[e] !== LINE);
  const leftFor = (p, s, k) => p.by.get(k).map((i) => p.opts[i]).filter((o) => fits(o, s));

  // Which way the line from circle k starts in shape o.
  function wayOf(p, o, k) {
    const to = k === o.black ? o.joint : o.whites.find((w) => w !== k);
    if (Math.floor(k / p.C) === Math.floor(to / p.C)) return to > k ? 'to the right' : 'to the left';
    return to > k ? 'down' : 'up';
  }

  // The lines that circle k surely has: { edges, reason }, or null.
  function sureLines(p, s, k) {
    const left = leftFor(p, s, k);
    if (!left.length || new Set(left.map((o) => wayOf(p, o, k))).size > 1) return null;
    const open = (list) => list.filter((e) => s[e] !== LINE);
    const name = (x) => PuzzleShell.cellName(x, p.C), way = wayOf(p, left[0], k);
    if (p.col[k] === 1) {
      const mate = left[0].whites.find((w) => w !== k), edges = open(left[0].bar);
      if (edges.length) return { edges, reason: `The white circle at ${name(k)} can only be joined with the one at ${name(mate)}. No T fits any other way.` };
    } else {
      const edges = open(left[0].stem.filter((e) => left.every((o) => o.stem.includes(e))));
      if (edges.length) return { edges, reason: `The stem of the black circle at ${name(k)} can only go ${way}. No T fits any other way.` };
    }
    const edges = left.length === 1 ? open(left[0].edges) : [];
    return edges.length ? { edges, reason: `Only one T fits the ${p.col[k] === 1 ? 'white' : 'black'} circle at ${name(k)}.` } : null;
  }

  // The first sure lines of any circle.
  function sureStep(p, s) {
    for (const k of p.by.keys()) {
      const x = sureLines(p, s, k);
      if (x) return x;
    }
    return null;
  }

  // Supposes a line on each open edge: if a circle then fits in no T, the
  // edge gets a cross. A cross that leads on at once is taken first.
  function crossStep(p, s) {
    let first = null;
    const edges = new Set(p.opts.filter((o) => fits(o, s)).flatMap((o) => o.edges).filter((e) => !s[e]));
    for (const e of edges) {
      const t = Uint8Array.from(s);
      t[e] = LINE;
      const k = [...p.by.keys()].find((x) => !leftFor(p, t, x).length);
      if (k === undefined) continue;
      const [a, b, c] = [...p.g.ends[e], k].map((x) => PuzzleShell.cellName(x, p.C));
      const step = { edges: [e], v: CROSS, reason: `Suppose a line goes from ${a} to ${b}.\nThen no T fits the circle at ${c} any more. So no line goes there.` };
      t[e] = CROSS;
      if (sureStep(p, t)) return step;
      first ??= step;
    }
    return first;
  }

  function hints(p, state) {
    const wrong = Loop.wrongEdges(p.g, state, p.solution);
    if (wrong.length) return wrong;
    const sure = sureStep(p, state);
    if (sure) return [{ ...sure, v: LINE }];
    const cross = crossStep(p, state);
    if (cross) return [cross];
    const e = p.solution.findIndex((v, i) => v === LINE && state[i] !== LINE);
    return e < 0 ? [] : [{ edges: [e], v: LINE, reason: 'No simple step is left. Here is one line.' }];
  }

  PuzzleShell.start({
    id: 'mirukuti',
    name: 'Mirukuti',
    rules: 'Join each black circle with two white circles by a T-shaped line. The two white circles are joined by the ' +
      'straight bar of the T; the black circle\'s straight stem meets the bar between them. Lines never cross, ' +
      'and every circle belongs to exactly one T.',
    controls: 'Drag to draw a straight line, drag over it again to remove it. Click between two cells for a line, again for a cross, again to clear.',
    size: { min: 5, max: 10, def: 7 },
    solvedText: 'Milk tea served — nicely done.',
    generate,
    encode: (p) => ({ r: p.R, c: p.C, g: Array.from(p.col).join('') }),
    decode(d) {
      const R = d?.r, C = d?.c;
      if (![R, C].every((x) => Number.isInteger(x) && x >= 3 && x <= 20)) throw new Error('Invalid board size');
      if (typeof d.g !== 'string' || d.g.length !== R * C || !/^[012]+$/.test(d.g)) throw new Error('Invalid circles');
      const p = prepare({ R, C, col: Int8Array.from(d.g, Number) });
      const sols = solve(p);
      if (sols.length !== 1) throw new Error('Puzzle has no unique solution');
      p.solution = answerOf(p, sols[0]);
      return p;
    },
    newState: (p) => new Uint8Array(p.g.E),
    saveState: (s) => Array.from(s).join(''),
    loadState(p, v) {
      const s = new Uint8Array(p.g.E);
      if (typeof v === 'string' && v.length === s.length) for (let i = 0; i < s.length; i++) s[i] = Number(v[i]) % 3;
      return s;
    },
    render,
    check: (p, s) => s.every((v, e) => (v === LINE) === (p.solution[e] === LINE)),
    hints,
    applyHint(p, s, h) { for (const e of h.edges) s[e] = h.v; },
  });
})();
