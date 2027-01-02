// Kanjo. Draw loops through every cell. Loops may cross themselves and
// each other (straight across), but never branch. Cells with the same
// number are on the same loop, cells with different numbers on
// different loops, and each loop has a number. A numbered cell is never
// a crossing. Given pieces of line belong to the loops.
// State: edges as in the Loop engine (0 open, 1 line, 2 no line).
// Inside the code a cell has a shape: bits U 1, D 2, L 4, R 8 (15 is a
// crossing).

(() => {
  const { LINE, CROSS } = Loop;
  const U = 1, D = 2, L = 4, R = 8, X = 15;
  const SHAPES = [L | R, U | D, D | R, D | L, U | R, U | L, X];
  const SHAPE_NAME = {
    [L | R]: 'a line from left to right', [U | D]: 'a line from top to bottom', [D | R]: 'a turn down and right',
    [D | L]: 'a turn down and left', [U | R]: 'a turn up and right', [U | L]: 'a turn up and left', [X]: 'a crossing',
  };
  const DIRS = [U, D, L, R];

  // Shapes that fit cell k after the cells left of it and above it.
  function shapesAt(n, t, k) {
    const r = Math.floor(k / n), c = k % n;
    const left = c > 0 && (t[k - 1] & R), up = r > 0 && (t[k - n] & D);
    let opts;
    if (left && up) opts = [U | L, X];
    else if (left) opts = [L | R, L | D];
    else if (up) opts = [U | D, U | R];
    else opts = [D | R];
    return opts.filter((o) => !((o & R) && c === n - 1) && !((o & D) && r === n - 1));
  }

  // --- Loops as groups of half cells ---------------------------------

  // Union-find over half cells (2k: the across part, 2k+1: the up-down
  // part of a crossing) with an undo log. Each group knows its number,
  // how many numbered cells it has and its open ends.
  function strands(n, num) {
    const N = n * n;
    const par = Int32Array.from({ length: 2 * N }, (_, i) => i);
    const lab = new Int16Array(2 * N), cnt = new Int16Array(2 * N), open = new Int16Array(2 * N);
    const log = [];
    const set = (arr, i, v) => { log.push([arr, i, arr[i]]); arr[i] = v; };
    const find = (x) => {
      while (par[x] !== x) x = par[x];
      return x;
    };
    const total = {};
    for (const v of num) if (v) total[v] = (total[v] || 0) + 1;
    // Joins the groups of a and b (one end of each meets). The new group,
    // or -1 if two numbers meet.
    const unite = (a, b) => {
      a = find(a); b = find(b);
      if (a === b) { set(open, a, open[a] - 1); return a; }
      if (lab[a] && lab[b] && lab[a] !== lab[b]) return -1;
      set(par, b, a); set(open, a, open[a] + open[b] - 1); set(lab, a, lab[a] || lab[b]); set(cnt, a, cnt[a] + cnt[b]);
      return a;
    };
    // A closed group needs its number, with every cell of that number.
    const closedOk = (x) => x >= 0 && (open[x] > 0 || (lab[x] > 0 && cnt[x] === total[lab[x]]));
    // The half cells of a new cell k with its own open ends.
    const start = (k, o, join) => {
      const h = 2 * k, v = o === X ? 2 * k + 1 : h;
      set(lab, h, num[k] || 0); set(cnt, h, num[k] ? 1 : 0); set(open, h, 0);
      if (v !== h) { set(lab, v, 0); set(cnt, v, 0); set(open, v, 0); }
      const ends = (bitA, bitB, joined) => ((o & bitA) ? 1 : 0) + ((o & bitB) && !joined ? 1 : 0);
      set(open, h, open[h] + ends(R, L, join.left));
      set(open, v, open[v] + ends(D, U, join.up));
      return [h, v];
    };
    return {
      log, find, open,
      undo(mark) { while (log.length > mark) { const [arr, i, v] = log.pop(); arr[i] = v; } },
      // A new cell k with shape o: false if two numbers meet or a loop
      // closes without its number or without all cells of its number.
      // left, up: whether to join the cells left and above (else those
      // ends stay open, for cells not known yet).
      add(t, k, o, left = true, up = true) {
        const join = { left, up };
        const [h, v] = start(k, o, join);
        if ((o & L) && join.left && !closedOk(unite(h, 2 * (k - 1)))) return false;
        if (!(o & U) || !join.up) return true;
        return closedOk(unite(v, t[k - n] === X ? 2 * (k - n) + 1 : 2 * (k - n)));
      },
    };
  }

  // --- Solver --------------------------------------------------------

  function solve(p, stopAt = 2, maxNodes = 1000000) {
    const { n, num, fixed } = p, N = n * n, t = new Uint8Array(N), solutions = [];
    const st = strands(n, num);
    let nodes = 0;
    const rec = (k) => {
      if (solutions.length >= stopAt || ++nodes > maxNodes) return;
      if (k === N) { solutions.push(Uint8Array.from(t)); return; }
      for (const o of shapesAt(n, t, k)) {
        if ((num[k] && o === X) || (o & fixed[k]) !== fixed[k]) continue;
        const mark = st.log.length;
        t[k] = o;
        if (st.add(t, k, o)) rec(k + 1);
        st.undo(mark);
      }
      t[k] = 0;
    };
    rec(0);
    return { solutions, capped: nodes > maxNodes };
  }

  // --- Making a board ------------------------------------------------

  // Shapes for every cell, at random.
  function randomCover(n) {
    const N = n * n, t = new Uint8Array(N);
    const rec = (k) => {
      if (k === N) return true;
      for (const o of PuzzleShell.shuffle(shapesAt(n, t, k))) { t[k] = o; if (rec(k + 1)) return true; }
      t[k] = 0;
      return false;
    };
    rec(0);
    return t;
  }

  // The loop of every half cell (2k, 2k+1 as in strands).
  function loopIds(n, t) {
    const st = strands(n, new Uint8Array(n * n));
    for (let k = 0; k < n * n; k++) st.add(t, k, t[k]);
    return Int32Array.from({ length: 2 * n * n }, (_, i) => st.find(i));
  }

  // One number on each loop, on a cell that is not a crossing.
  function numberLoops(n, t) {
    const ids = loopIds(n, t), num = new Uint8Array(n * n), seen = new Map();
    for (const k of PuzzleShell.shuffle([...t.keys()])) {
      if (t[k] === X || seen.has(ids[2 * k])) continue;
      seen.set(ids[2 * k], seen.size + 1);
      num[k] = seen.get(ids[2 * k]);
    }
    const all = new Set([...t.keys()].flatMap((k) => (t[k] === X ? [ids[2 * k], ids[2 * k + 1]] : [ids[2 * k]])));
    return all.size === seen.size ? num : null;
  }

  // Line bits of the answer at cell k as given pieces (both ends).
  function giveEdge(p, k, d) {
    const n = p.n, j = { [U]: k - n, [D]: k + n, [L]: k - 1, [R]: k + 1 }[d];
    p.fixed[k] |= d;
    p.fixed[j] |= { [U]: D, [D]: U, [L]: R, [R]: L }[d];
  }

  // Given pieces where a second answer has no line, until the answer is
  // the only one. False if that fails.
  function makeUnique(p) {
    // Each round gives one more piece, so it ends.
    for (;;) {
      const r = solve(p, 2, 200000);
      if (r.capped) return false;
      if (r.solutions.length === 1) return true;
      const alt = r.solutions.find((x) => x.some((v, k) => v !== p.shapes[k]));
      const spots = [...alt.keys()].flatMap((k) => DIRS.filter((d) => (p.shapes[k] & d) && !(alt[k] & d)).map((d) => [k, d]));
      if (!spots.length) return false;
      const [k, d] = spots[Math.floor(Math.random() * spots.length)];
      giveEdge(p, k, d);
    }
  }

  // Null when it takes too long.
  function generate(n) {
    for (const stop = Date.now() + 30000; Date.now() < stop;) {
      // At least two loops, so the numbers matter.
      const shapes = randomCover(n), num = numberLoops(n, shapes);
      if (!num || Math.max(...num) < 2) continue;
      const p = { n, R: n, C: n, num, fixed: new Uint8Array(n * n), shapes, g: Loop.grid(n, n) };
      p.solution = edgesOf(p, shapes);
      if (!makeUnique(p) || !logicSolve(p)) continue;
      thin(p);
      return p;
    }
    return null;
  }

  // Fewer given pieces while the hints still solve the board.
  function thin(p) {
    const { n } = p, gone = [];
    for (const k of PuzzleShell.shuffle([...p.fixed.keys()])) {
      for (const d of [D, R]) {
        if (!(p.fixed[k] & d)) continue;
        const j = d === R ? k + 1 : k + n, back = d === R ? L : U;
        p.fixed[k] &= ~d; p.fixed[j] &= ~back;
        const put = () => { p.fixed[k] |= d; p.fixed[j] |= back; };
        if (!logicSolve(p) || !PuzzleShell.staysEasy(p)) put(); else gone.push(put);
      }
    }
    PuzzleShell.giveBack(gone);
  }

  function edgesOf(p, t) {
    const s = new Int8Array(p.g.E).fill(CROSS);
    for (let k = 0; k < p.n * p.n; k++) {
      const [, down, , right] = p.g.cellEdges[k];
      if (right >= 0 && (t[k] & R)) s[right] = LINE;
      if (down >= 0 && (t[k] & D)) s[down] = LINE;
    }
    return s;
  }

  // Edges given as lines.
  function fixedEdges(p) {
    const out = [];
    for (let k = 0; k < p.n * p.n; k++) {
      const [, down, , right] = p.g.cellEdges[k];
      if (p.fixed[k] & R) out.push(right);
      if (p.fixed[k] & D) out.push(down);
    }
    return out;
  }

  // --- Hints ---------------------------------------------------------

  // Shapes cell k can still have by the edges drawn and given.
  function candidates(p, s, k) {
    const es = p.g.cellEdges[k];
    return SHAPES.filter((v) => !(p.num[k] && v === X) && (v & p.fixed[k]) === p.fixed[k] && es.every((e, i) => {
      const has = !!(v & DIRS[i]);
      if (e < 0) return !has;
      return s[e] === LINE ? has : s[e] !== CROSS || !has;
    }));
  }

  // Cell k by the loops: with the cells known so far, a shape must not
  // join two numbers or close a loop too early.
  function loopUnit(p, k, name) {
    const { n, num } = p;
    return {
      name: `the loop through ${name(k)}`,
      cells: [k],
      ways(cand) {
        const ok = cand[k].filter((v) => {
          const st = strands(n, num), t = new Uint8Array(n * n);
          for (let j = 0; j < n * n; j++) t[j] = cand[j].length === 1 ? cand[j][0] : 0;
          t[k] = v;
          return known(st, t, n);
        });
        return { any: ok.length > 0, seen: [new Set(ok)] };
      },
    };
  }

  // Adds the known cells (t[j] > 0) in reading order; ends towards
  // unknown cells stay open. False if a rule breaks.
  function known(st, t, n) {
    for (let j = 0; j < n * n; j++) {
      if (t[j] && !st.add(t, j, t[j], j % n > 0 && t[j - 1] > 0, j >= n && t[j - n] > 0)) return false;
    }
    return true;
  }

  function hintSetup(p, s) {
    const { n } = p;
    const name = (k) => PuzzleShell.cellName(k, n);
    const cand = Array.from({ length: n * n }, (_, k) => candidates(p, s, k));
    const units = [];
    for (let k = 0; k < n * n; k++) {
      const c = k % n, r = Math.floor(k / n);
      if (c < n - 1) units.push({ name: `the line between ${name(k)} and ${name(k + 1)}`, cells: [k, k + 1], ok: (get) => !get(k) || !get(k + 1) || Boolean(get(k) & R) === Boolean(get(k + 1) & L) });
      if (r < n - 1) units.push({ name: `the line between ${name(k)} and ${name(k + n)}`, cells: [k, k + n], ok: (get) => !get(k) || !get(k + n) || Boolean(get(k) & D) === Boolean(get(k + n) & U) });
      units.push(loopUnit(p, k, name));
    }
    return { cand, units, name, say: (v) => SHAPE_NAME[v], maxWays: 20000 };
  }

  // The answer by the hint deductions alone, or null.
  function logicSolve(p) {
    const N = p.n * p.n, seen = new Uint8Array(N);
    let found = 0;
    const want = (k, c) => {
      if (k === 0) found = 0;
      if (c.length === 1) { found++; seen[k] = c[0]; }
      return k === N - 1 && found === N;
    };
    return PuzzleShell.unitHint({ ...hintSetup(p, new Int8Array(p.g.E)), want, ms: 4000 }) ? seen : null;
  }

  function cellEdges(p, k, v) {
    return p.g.cellEdges[k].map((e, i) => [e, v & DIRS[i] ? LINE : CROSS]).filter(([e]) => e >= 0);
  }

  // The long text: which sides of cell k must or can not have a line.
  function shapeText(p, s, k, v) {
    const word = ['up', 'down', 'left', 'right'], name = PuzzleShell.cellName(k, p.n);
    const at = (f) => p.g.cellEdges[k].map((e, i) => (f(e, i) ? word[i] : '')).filter(Boolean);
    const must = at((e, i) => (e >= 0 && s[e] === LINE) || p.fixed[k] & DIRS[i]), not = at((e) => e < 0 || s[e] === CROSS);
    const number = p.num[k] ? ` ${name} has a number, so it is not a crossing.` : '';
    return [
      Loop.sidesText(p.g, s, k),
      ...(must.length ? [`A line runs ${PuzzleShell.joinList(must)} from ${name}.`] : []),
      ...(not.length ? [`No line can run ${PuzzleShell.joinList(not, 'or')}.`] : []),
      `Every cell has lines on two sides, or on all four at a crossing.${number}`,
      `So ${name} is ${SHAPE_NAME[v]}.`,
    ].join('\n');
  }

  function hints(p, s) {
    const wrong = [...s.keys()].find((e) => s[e] && (s[e] === LINE) !== (p.solution[e] === LINE));
    if (wrong !== undefined) return [{ edges: [wrong], set: [[wrong, 0]], reason: s[wrong] === LINE ? 'This line is wrong.' : 'This cross is wrong. A line goes here.' }];
    const o = hintSetup(p, s);
    const open = (k, v) => cellEdges(p, k, v).some(([e, x]) => s[e] !== x);
    // A cell where the lines and edges around it leave one shape.
    const only = o.cand.findIndex((c, k) => c.length === 1 && open(k, c[0]));
    if (only >= 0) {
      const set = cellEdges(p, only, o.cand[only][0]).filter(([e, x]) => s[e] !== x);
      return [{ edges: set.map(([e]) => e), set, reason: `Every cell is on a loop. Only ${o.say(o.cand[only][0])} fits at ${o.name(only)}.`,
        get details() { return shapeText(p, s, only, o.cand[only][0]); } }];
    }
    const step = PuzzleShell.unitHint({ ...o, want: (k, c) => c.length === 1 && open(k, c[0]) });
    if (step) {
      const set = cellEdges(p, step.k, step.v).filter(([e, x]) => s[e] !== x);
      return [{ edges: set.map(([e]) => e), set, reason: step.reason, details: step.details }];
    }
    const e = [...s.keys()].find((x) => !s[x]);
    return e === undefined ? [] : [{ edges: [e], set: [[e, p.solution[e]]], reason: `No simple step is left. This edge ${p.solution[e] === LINE ? 'has a line' : 'has no line'}.` }];
  }

  // --- Page ----------------------------------------------------------

  const check = (p, s) => s.every((v, e) => (v === LINE) === (p.solution[e] === LINE));

  function render(p, s, opts = {}) {
    const drawCell = (g, k, x, y, size) => {
      if (!p.num[k]) return;
      const ns = 'http://www.w3.org/2000/svg';
      const c = document.createElementNS(ns, 'circle');
      for (const [a, v] of Object.entries({ cx: x, cy: y, r: size * 0.3, class: 'kj-circle' })) c.setAttribute(a, v);
      const t = document.createElementNS(ns, 'text');
      for (const [a, v] of Object.entries({ x, y: y + size * 0.12, 'text-anchor': 'middle', class: 'kj-num', 'font-size': size * 0.34 })) t.setAttribute(a, v);
      t.textContent = p.num[k];
      g.append(c, t);
    };
    const svg = Loop.render({ g: p.g }, s, { ...opts, solution: p.solution, fixed: fixedEdges(p) }, drawCell, true);
    // Labels A, B, ... and 1, 2, ... so hints can name cells.
    const size = (Number(svg.getAttribute('width')) - 4) / p.n;
    const L0 = PuzzleShell.SVG_LABEL;
    svg.setAttribute('width', Number(svg.getAttribute('width')) + L0);
    svg.setAttribute('height', Number(svg.getAttribute('height')) + L0);
    svg.firstChild.setAttribute('transform', `translate(${L0 + 2} ${L0 + 2})`);
    PuzzleShell.svgLabels(svg, p.n, p.n, size);
    return svg;
  }

  // Per cell: '.', or its number (base 36). Pieces: per cell a hex
  // digit of the given line bits.
  PuzzleShell.start({
    id: 'kanjo',
    name: 'Kanjo',
    rules: 'Draw loops through the centres of all cells. Loops may cross themselves and each other straight across, but never branch. ' +
      'Cells with the same number are on the same loop; cells with different numbers are on different loops; every loop has a number. ' +
      'A numbered cell is never a crossing. Given pieces of line are part of the loops.',
    controls: 'Click between two cells to draw a line, click again for a cross, again to clear. Right click cycles the other way.',
    size: { min: 4, max: 6, def: 5 },
    solvedText: 'Every loop closed — nicely done.',
    generate,
    encode: (p) => ({ n: p.n, g: Array.from(p.num, (v) => (v ? v.toString(36) : '.')).join(''), f: Array.from(p.fixed, (v) => v.toString(16)).join('') }),
    decode(d) {
      const n = d?.n;
      if (!Number.isInteger(n) || n < 2 || n > 12) throw new Error('Invalid size');
      const g = String(d.g), f = String(d.f);
      if (g.length !== n * n || f.length !== n * n || !/^[.0-9a-z]*$/.test(g) || !/^[0-9a-f]*$/.test(f)) throw new Error('Invalid board');
      const p = { n, R: n, C: n, num: Uint8Array.from(g, (x) => (x === '.' ? 0 : Number.parseInt(x, 36))), fixed: Uint8Array.from(f, (x) => Number.parseInt(x, 16)), g: Loop.grid(n, n) };
      const t = logicSolve(p) || onlyAnswer(p);
      p.solution = edgesOf(p, t);
      return p;
    },
    newState(p) {
      const s = new Int8Array(p.g.E);
      for (const e of fixedEdges(p)) s[e] = LINE;
      return s;
    },
    saveState: (s) => Array.from(s).join(''),
    loadState(p, v) {
      const s = this.newState(p);
      const t = String(v);
      if (t.length === s.length) [...t].forEach((x, e) => { const y = Number(x); if (y >= 0 && y <= 2 && !s[e]) s[e] = y; });
      return s;
    },
    render,
    check,
    hints,
    applyHint(p, s, h) { for (const [e, v] of h.set) s[e] = v; },
  });

  function onlyAnswer(p) {
    const res = solve(p, 2);
    if (res.solutions.length !== 1) throw new Error('Puzzle has no unique solution');
    return res.solutions[0];
  }
})();
