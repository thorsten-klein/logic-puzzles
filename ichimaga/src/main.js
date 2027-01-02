// Ichimaga. Join all circles with lines across and down. A line runs
// from circle to circle and turns at most once. Lines never cross or
// touch each other, and all circles end up connected. A number tells how
// many lines touch its circle; a circle without a number needs at least
// one. Adapted from Korekutokonekuto: each pair of circles has up to
// three line options (straight, or an L through one of two corners).
// Special rule (p.magnet, "Magnetic Ichimaga"): two circles with the
// same number are never joined.

(() => {
  // --- puzzle model ---
  // p = { R, C, isl: [{ k, n }] }. Pairs are islands that see each
  // other along a row or column: { a, b, cells } (cells between them).
  function findCircleOptions(a, b, C, line, at) {
    const ra = Math.floor(a / C), ca = a % C, rb = Math.floor(b / C), cb = b % C;
    const options = [];
    if (ra === rb || ca === cb) options.push({ cells: line(a, b), corner: -1 });
    else for (const corner of [ra * C + cb, rb * C + ca]) options.push({ cells: [...line(a, corner), corner, ...line(corner, b)], corner });
    return options.filter((o) => !o.cells.some((k) => at.has(k)));
  }

  function prepare(p) {
    const { C, isl } = p;
    const at = new Map(isl.map((x, i) => [x.k, i]));
    const line = (a, b) => {
      const ra = Math.floor(a / C), ca = a % C, rb = Math.floor(b / C), cb = b % C;
      const dr = Math.sign(rb - ra), dc = Math.sign(cb - ca), out = [];
      for (let r = ra + dr, c = ca + dc; r !== rb || c !== cb; r += dr, c += dc) out.push(r * C + c);
      return out;
    };
    p.pairs = [];
    for (let i = 0; i < isl.length; i++) {
      for (let j = i + 1; j < isl.length; j++) {
        for (const o of findCircleOptions(isl[i].k, isl[j].k, C, line, at)) {
          p.pairs.push({ a: i, b: j, cells: o.cells, corner: o.corner });
        }
      }
    }
    p.of = isl.map(() => []);
    p.pairs.forEach((q, j) => { p.of[q.a].push(j); p.of[q.b].push(j); });
    p.cross = p.pairs.map(() => []);
    p.pairs.forEach((q, i) => p.pairs.forEach((o, j) => {
      if (i < j && ((q.a === o.a && q.b === o.b) || q.cells.some((k) => o.cells.includes(k)))) {
        p.cross[i].push(j); p.cross[j].push(i);
      }
    }));
    return p;
  }

  function checkClosedPairs(p, lo, hi, log) {
    if (p.isl.length <= 2) return 0;
    for (let j = 0; j < p.pairs.length; j++) {
      const { a, b } = p.pairs[j];
      const na = p.isl[a].n, nb = p.isl[b].n;
      if (na === 1 && nb === 1 && hi[j] >= 1) {
        hi[j] = 0;
        if (lo[j] > hi[j]) return -1;
        if (log) log.push({ pairs: [j], reason: 'Two 1s joined by a line would form a closed group. So they are not joined.' });
        return 1;
      }
    }
    return 0;
  }

  // Magnetic rule: no line between two circles with the same number.
  function checkMagnets(p, lo, hi, log) {
    if (!p.magnet) return 0;
    for (let j = 0; j < p.pairs.length; j++) {
      const na = p.isl[p.pairs[j].a].n;
      if (na < 0 || na !== p.isl[p.pairs[j].b].n || !hi[j]) continue;
      hi[j] = 0;
      if (lo[j]) return -1;
      if (log) log.push({ pairs: [j], reason: 'Two circles with the same number are never joined.' });
      return 1;
    }
    return 0;
  }

  function checkCrossings(p, lo, hi, log) {
    const res = PuzzleShell.checkCrossingPairs(p, lo, hi, log, 'Lines');
    if (res !== 0) return res;
    const res2 = checkMagnets(p, lo, hi, log);
    return res2 !== 0 ? res2 : checkClosedPairs(p, lo, hi, log);
  }

  const formatIslandReason = (n, sumLo, sumHi) => {
    const need = n < 0 ? 1 : n;
    if (n < 0) return 'This circle needs at least one line, and only this one is left.';
    if (sumHi === need) return `This ${need} needs every line it can still get.`;
    if (sumLo === need) return `This ${need} already has all its lines.`;
    return `This ${need} can only reach its number with these lines.`;
  };

  // One round of forced moves. Returns false on contradiction, else the
  // number of changes.
  function step(p, lo, hi) {
    const r = PuzzleShell.islandDegreeStep(p, lo, hi, null, null);
    if (r !== 0) return r;
    const crossRes = checkCrossings(p, lo, hi);
    if (crossRes !== 0) return crossRes;
    if (!PuzzleShell.graphConnected(p, hi)) return -1;
    return 0;
  }

  function settle(p, lo, hi) {
    for (;;) {
      const r = step(p, lo, hi);
      if (r < 0) return false;
      if (r === 0) return true;
    }
  }

  const solve = (p, stopAt = 2, maxNodes = 20000) => PuzzleShell.solveIslandGraph(p, settle, 1, stopAt, maxNodes);

  // True if the hint steps alone decide every line option. Each step is
  // sure, so the answer is then also the only one.
  function byLogic(p) {
    const lo = new Int8Array(p.pairs.length), hi = new Int8Array(p.pairs.length).fill(1);
    for (;;) {
      if (!settle(p, lo, hi)) return false;
      const t = tryPair(p, lo, hi);
      if (!t) break;
      if (t.v) lo[t.j] = 1; else hi[t.j] = 0;
    }
    return lo.every((v, j) => v === hi[j]);
  }

  // A try on an open line option j: if using it (or not) breaks the
  // rules, the other is true. Returns { j, v } (v 1: used) or null.
  function tryPair(p, lo, hi) {
    for (let j = 0; j < lo.length; j++) {
      if (lo[j] === hi[j]) continue;
      for (const v of [1, 0]) {
        const l = Int8Array.from(lo), h = Int8Array.from(hi);
        if (v) l[j] = 1; else h[j] = 0;
        if (!settle(p, l, h)) return { j, v: 1 - v };
      }
    }
    return null;
  }

  // --- generator ---
  function buildCircleLegs(fromK, R, C) {
    const STEP = [[0, 1], [1, 0], [0, -1], [-1, 0]];
    const d1 = Math.floor(Math.random() * 4), len1 = 1 + Math.floor(Math.random() * 4);
    const turn = Math.random() < 0.5;
    const d2 = (d1 + (Math.random() < 0.5 ? 1 : 3)) % 4, len2 = 1 + Math.floor(Math.random() * 3);
    const cells = [];
    let r = Math.floor(fromK / C), c = fromK % C;
    for (const [dir, len] of (turn ? [[d1, len1], [d2, len2]] : [[d1, len1]])) {
      for (let i = 0; i < len; i++) {
        r += STEP[dir][0]; c += STEP[dir][1];
        if (r < 0 || c < 0 || r >= R || c >= C) return null;
        cells.push(r * C + c);
      }
    }
    return cells;
  }

  function tryAddCirclePath(R, C, isl, grid, joined, add) {
    const from = isl[Math.floor(Math.random() * isl.length)];
    const cells = buildCircleLegs(from.k, R, C);
    if (!cells || cells.length < 2) return;
    const end = cells.pop();
    if (grid[end] === -2 || cells.some((k) => grid[k] !== -1)) return;
    const a = grid[from.k];
    if (grid[end] === -1) {
      const touchesAny = [[-1, 0], [1, 0], [0, -1], [0, 1]].some(([dr, dc]) => {
        const rr = Math.floor(end / C) + dr, cc = (end % C) + dc;
        return rr >= 0 && cc >= 0 && rr < R && cc < C && grid[rr * C + cc] >= 0;
      });
      if (touchesAny) return;
      add(end);
    } else if (Math.random() < 0.7) return;
    const b = grid[end];
    const key = `${Math.min(a, b)}:${Math.max(a, b)}`;
    if (a === b || joined.has(key)) return;
    joined.add(key);
    for (const k of cells) grid[k] = -2;
    isl[a].n++;
    isl[b].n++;
  }

  function thinIchimagaGivens(p, unique, deadline) {
    const shown = p.isl.map((x) => x.n);
    for (const x of PuzzleShell.shuffle(p.isl.slice())) {
      const keep = x.n;
      x.n = -1;
      if (!unique()) x.n = keep;
      if (Date.now() > deadline + 3000) break;
    }
    PuzzleShell.giveBack(p.isl.flatMap((x, i) => (x.n === shown[i] ? [] : [() => { x.n = shown[i]; }])));
  }

  // Random circles joined by lines. Returns { isl, joined } or null.
  function randomCircles(R, C) {
    const grid = new Int32Array(R * C).fill(-1);
    const isl = [];
    const add = (k) => { grid[k] = isl.length; isl.push({ k, n: 0 }); };
    add(Math.floor(Math.random() * R * C));
    const target = Math.round(R * C * 0.15);
    const joined = new Set();
    for (let tries = 0; tries < 3000 && isl.length < target; tries++) {
      tryAddCirclePath(R, C, isl, grid, joined, add);
    }
    return isl.length < Math.max(4, target * 0.7) ? null : { isl, joined };
  }

  // Magnetic rule: one circle of each joined pair with the same number
  // loses its number.
  function unmagnet(isl, joined) {
    for (const key of joined) {
      const [a, b] = key.split(':').map(Number);
      if (isl[a].n > 0 && isl[a].n === isl[b].n) isl[Math.random() < 0.5 ? a : b].n = -1;
    }
  }

  function generate(n, opts = {}) {
    const deadline = PuzzleShell.makeUntil(8000);
    while (Date.now() < deadline) {
      const made = randomCircles(n, n);
      if (!made) continue;
      if (opts.magnet) unmagnet(made.isl, made.joined);
      const p = prepare({ R: n, C: n, isl: made.isl });
      if (opts.magnet) p.magnet = true;
      const unique = () => byLogic(p);
      if (!unique()) continue;
      thinIchimagaGivens(p, unique, deadline);
      // Magnetic rule: prefer boards that need it (small boards seldom do).
      if (p.magnet && n >= 6 && Date.now() < deadline - 2000 && byLogic({ ...p, magnet: false })) continue;
      p.solution = solve(p, 1).solutions[0];
      p.edges = edgesOf(p, p.solution);
      return p;
    }
    return null;
  }

  // --- board: the player draws on cell edges like in the loop games ---
  // Edges used by the chosen line options.
  function edgesOf(p, sol) {
    const g = Loop.grid(p.R, p.C);
    const edge = new Map();
    for (let e = 0; e < g.E; e++) edge.set(g.ends[e].join(','), e);
    const out = new Uint8Array(g.E).fill(Loop.CROSS);
    sol.forEach((v, j) => {
      if (!v) return;
      const q = p.pairs[j];
      const path = [p.isl[q.a].k];
      const order = q.cells.slice();
      // Cells of a line run from circle a to circle b.
      path.push(...order, p.isl[q.b].k);
      for (let i = 0; i + 1 < path.length; i++) out[edge.get([path[i], path[i + 1]].sort((x, y) => x - y).join(','))] = Loop.LINE;
    });
    return out;
  }

  function drawCell(p) {
    const at = new Map(p.isl.map((x) => [x.k, x]));
    return (svg, k, x, y, s) => {
      const c = at.get(k);
      if (!c) return;
      const NS = 'http://www.w3.org/2000/svg';
      const o = document.createElementNS(NS, 'circle');
      o.setAttribute('cx', x); o.setAttribute('cy', y); o.setAttribute('r', s * 0.3);
      o.setAttribute('class', 'll-white');
      svg.appendChild(o);
      if (c.n < 0) return;
      const t = document.createElementNS(NS, 'text');
      t.setAttribute('x', x); t.setAttribute('y', y); t.setAttribute('font-size', s * 0.34);
      t.setAttribute('class', 'll-num');
      t.textContent = c.n;
      svg.appendChild(t);
    };
  }

  function render(p, state, opts = {}) {
    const m = { g: Loop.grid(p.R, p.C) };
    return Loop.render(m, state, { ...opts, solution: p.edges, fixed: [] }, drawCell(p), true);
  }

  function hints(p, state) {
    const { LINE, CROSS } = Loop;
    for (let e = 0; e < state.length; e++) {
      if (state[e] === LINE && p.edges[e] !== LINE) return [{ edges: [e], v: CROSS, reason: 'No line goes here.' }];
    }
    const step = deducedLine(p, state);
    if (step) return [step];
    // Next: a whole line of the answer that is not drawn yet.
    for (let j = 0; j < p.pairs.length; j++) {
      if (!p.solution[j]) continue;
      const one = edgesOf(p, Int8Array.from(p.solution, (v, i) => (i === j ? 1 : 0)));
      const missing = [...one.keys()].filter((e) => one[e] === LINE && state[e] !== LINE);
      if (missing.length) return [{ edges: missing, v: LINE, reason: 'No simple step is left. This line from circle to circle belongs to the answer.' }];
    }
    return [];
  }

  // A deduction: line options (pairs) from what is drawn. An option is
  // in when all its edges are drawn, out when one is crossed. Returns a
  // hint for the first new line, or null.
  function deducedLine(p, state) {
    const { LINE, CROSS } = Loop;
    const opt = p.pairs.map((_, j) => edgesOf(p, Int8Array.from(p.pairs, (q, i) => (i === j ? 1 : 0))));
    const lo = Int8Array.from(opt, (one) => (one.every((v, e) => v !== LINE || state[e] === LINE) ? 1 : 0));
    const hi = Int8Array.from(opt, (one, j) => (lo[j] || !one.some((v, e) => v === LINE && state[e] === CROSS) ? 1 : 0));
    const lo0 = Int8Array.from(lo);
    const log = [];
    for (let i = 0; i < 50 && !log.some((x) => x.pairs.some((j) => lo[j] > lo0[j])); i++) {
      if (PuzzleShell.runIslandStep(p, lo, hi, log, formatIslandReason, checkCrossings) <= 0) break;
    }
    const first = log.find((x) => x.pairs.some((j) => lo[j] > lo0[j]));
    const edgesFor = (j) => [...opt[j].keys()].filter((e) => opt[j][e] === LINE && state[e] !== LINE);
    if (first) {
      const j = first.pairs.find((i) => lo[i] > lo0[i]);
      const missing = edgesFor(j);
      if (missing.length) return { edges: missing, v: LINE, reason: first.reason };
    }
    return triedLine(p, lo, hi, edgesFor);
  }

  // The way a line between two circles runs, in words.
  function pairText(p, j) {
    const { a, b, corner } = p.pairs[j];
    const at = (k) => `row ${Math.floor(k / p.C) + 1}, column ${(k % p.C) + 1}`;
    const turn = corner < 0 ? '' : ` with a turn in ${at(corner)}`;
    return `a line from the circle in ${at(p.isl[a].k)} to the one in ${at(p.isl[b].k)}${turn}`;
  }

  // Logic is stuck: tries on line options until a new line is sure.
  // The reason shows the tries (the last 3) and the deciding line.
  function triedLine(p, lo, hi, edgesFor) {
    const lo0 = Int8Array.from(lo), lines = [];
    for (let guard = 0; guard < 50; guard++) {
      const t = tryPair(p, lo, hi);
      if (!t) return null;
      if (t.v) {
        lo[t.j] = 1;
        lines.push(`Suppose there is no ${pairText(p, t.j).slice(2)}. Then the circles can not all get their lines and stay joined. So it is there.`);
      } else {
        hi[t.j] = 0;
        lines.push(`Suppose there is ${pairText(p, t.j)}. Then the circles can not all get their lines and stay joined. So it is not there.`);
      }
      if (!settle(p, lo, hi)) return null;
      const j = lo.findIndex((v, i) => v > lo0[i] && edgesFor(i).length);
      if (j < 0) continue;
      const tail = t.v && t.j === j ? [] : ['So this line is sure now.'];
      return { edges: edgesFor(j), v: Loop.LINE, reason: [...lines.slice(-3), ...tail].join('\n') };
    }
    return null;
  }

  PuzzleShell.start({
    id: 'ichimaga',
    name: 'Ichimaga',
    rules: 'Join all circles with lines across and down. Each line runs from one circle to another and turns at most ' +
      'once. Lines never cross or touch each other, and in the end all circles are connected. A number tells how many ' +
      'lines touch its circle; a circle without a number needs at least one line.',
    controls: 'Click between two cells to draw a line, click again for a cross, again to clear. Right click cycles the other way.',
    size: { min: 5, max: 8, def: 6 },
    solvedText: 'All circles linked — nicely done.',
    options: [{ id: 'magnet', label: 'Special rule: circles with the same number are never joined', def: false }],
    ruleNotes: (p) => (p.magnet ? ['Two circles with the same number are never joined (Magnetic Ichimaga).'] : []),
    generate,
    encode: (p) => ({ r: p.R, c: p.C, i: p.isl.map((x) => `${x.k}.${x.n}`).join(','), ...(p.magnet ? { m: 1 } : {}) }),
    decode(d) {
      const R = d?.r, C = d?.c;
      if (![R, C].every((x) => Number.isInteger(x) && x >= 3 && x <= 25)) throw new Error('Invalid board size');
      const isl = String(d.i).split(',').map((s) => { const [k, n] = s.split('.').map(Number); return { k, n }; });
      if (isl.some((x) => !(x.k >= 0 && x.k < R * C && (x.n === -1 || (x.n >= 1 && x.n <= 4))))) throw new Error('Invalid circles');
      const p = prepare({ R, C, isl });
      if (d.m === 1) p.magnet = true;
      const res = solve(p, 2, 50000);
      if (res.solutions.length !== 1) throw new Error('Puzzle has no unique solution');
      p.solution = res.solutions[0];
      p.edges = edgesOf(p, p.solution);
      return p;
    },
    newState: (p) => new Uint8Array(Loop.grid(p.R, p.C).E),
    saveState: (s) => Array.from(s).join(''),
    loadState(p, v) {
      const s = new Uint8Array(Loop.grid(p.R, p.C).E);
      if (typeof v === 'string' && v.length === s.length) for (let i = 0; i < s.length; i++) s[i] = Number(v[i]) % 3;
      return s;
    },
    render,
    check: (p, s) => s.every((v, e) => (v === Loop.LINE) === (p.edges[e] === Loop.LINE)),
    hints,
    applyHint(p, s, h) { for (const e of h.edges) s[e] = h.v; },
  });
})();
