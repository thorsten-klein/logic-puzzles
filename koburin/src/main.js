// Koburin. Shade some cells and draw one loop through the centres of all
// other cells. Numbered cells are neither shaded nor on the loop; a
// number tells how many of its four neighbours are shaded. Shaded cells
// never touch by a side. Built on the shared Loop engine: a cell without
// a number and without any line is a shaded cell.
// Special rule (p.diag): a number counts all eight neighbours.

(() => {
  const { UNKNOWN, LINE, CROSS } = Loop;

  function model(p) {
    const { R, C, clues } = p;
    const g = Loop.grid(R, C);
    const N = R * C;
    const nb = (k) => around(R, C, k, false);
    // The cells a number counts.
    const counted = (k) => around(R, C, k, p.diag);
    const edgesOf = (k) => g.cellEdges[k].filter((e) => e >= 0);
    const shaded = (s, k) => clues[k] < 0 && edgesOf(k).every((e) => s[e] === CROSS);
    const onLoop = (s, k) => edgesOf(k).some((e) => s[e] === LINE);
    // Each step returns false (broken), the number of edges set, or 0.
    // The loop never enters a numbered cell.
    function numberedCells(s, t) {
      for (let k = 0; k < N; k++) {
        if (clues[k] < 0) continue;
        const own = edgesOf(k).filter((e) => s[e] !== CROSS);
        if (own.some((e) => s[e] === LINE)) return false;
        if (own.length) return t.push(own, CROSS, 'The loop never enters a numbered cell.', k);
      }
      return 0;
    }
    // Shaded cells never touch: the loop passes their neighbours.
    function besideShaded(s, t) {
      for (let k = 0; k < N; k++) {
        if (!shaded(s, k)) continue;
        for (const j of nb(k)) {
          if (clues[j] >= 0) continue;
          if (shaded(s, j)) return false;
          const r = t.visit(j, 'Shaded cells never touch, so the loop must pass through this cell.');
          if (r !== 0) return r;
        }
      }
      return 0;
    }
    // A number with all its shaded neighbours: the loop visits the rest.
    function numberDone(s, t, v, maybe) {
      for (const j of maybe) {
        if (shaded(s, j)) continue;
        const r = t.visit(j, `This ${v} already has its shaded neighbours, so the loop passes here.`);
        if (r !== 0) return r;
      }
      return 0;
    }
    // A number that needs all its open neighbours shaded.
    function numberFull(s, t, v, maybe, k) {
      for (const j of maybe) {
        const open = edgesOf(j).filter((e) => s[e] === UNKNOWN);
        if (open.length) return t.push(open, CROSS, `This ${v} needs all of these neighbours shaded.`, k);
      }
      return 0;
    }
    function numbers(s, t) {
      for (let k = 0; k < N; k++) {
        const v = clues[k];
        if (v < 0) continue;
        const cells = counted(k).filter((j) => clues[j] < 0);
        const black = cells.filter((j) => shaded(s, j));
        const maybe = cells.filter((j) => !onLoop(s, j));
        if (black.length > v || maybe.length < v) return false;
        const r = black.length === v ? numberDone(s, t, v, maybe) : 0;
        if (r !== 0) return r;
        const r2 = maybe.length === v ? numberFull(s, t, v, maybe, k) : 0;
        if (r2 !== 0) return r2;
      }
      return 0;
    }
    function rule(s, log) {
      const push = (edges, v, reason, at) => {
        edges.forEach((e) => { s[e] = v; });
        if (log) log.push({ edges, v, reason, at });
        return edges.length;
      };
      // Make cell k a loop cell: if only two sides are open, use both.
      const visit = (k, reason) => {
        const free = edgesOf(k).filter((e) => s[e] !== CROSS);
        if (free.length < 2) return false;
        const open = free.filter((e) => s[e] === UNKNOWN);
        if (free.length === 2 && open.length) return push(open, LINE, reason, k);
        return 0;
      };
      const t = { push, visit };
      for (const step of [numberedCells, besideShaded, numbers]) {
        const r = step(s, t);
        if (r !== 0) return r;
      }
      return 0;
    }
    return { g, must: null, rule };
  }

  // Neighbours of cell k: four, or eight with diag.
  const SIDES = [[-1, 0], [1, 0], [0, -1], [0, 1]];
  const CORNERS = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
  function around(R, C, k, diag) {
    const r = Math.floor(k / C), c = k % C;
    return (diag ? [...SIDES, ...CORNERS] : SIDES).map(([dr, dc]) => [r + dr, c + dc])
      .filter(([a, b]) => a >= 0 && b >= 0 && a < R && b < C).map(([a, b]) => a * C + b);
  }

  // Cells off the loop: some shaded (never side by side), the rest numbered.
  function cluesFor(n, g, loop, diag) {
    const N = n * n;
    const on = (k) => g.cellEdges[k].some((e) => e >= 0 && loop[e] === LINE);
    const black = new Uint8Array(N);
    for (const k of PuzzleShell.shuffle([...new Array(N).keys()])) if (!on(k) && around(n, n, k, false).every((j) => !black[j]) && Math.random() < 0.6) black[k] = 1;
    const clues = new Int8Array(N).fill(-1);
    for (let k = 0; k < N; k++) if (!on(k) && !black[k]) clues[k] = around(n, n, k, diag).filter((j) => black[j]).length;
    return clues;
  }

  // Unique: by logic alone, else proven by the full solver.
  function isUnique(p) {
    if (Loop.solvedBy(Loop.logicSolve(model(p)))) return true;
    const r = Loop.solve(model(p), 2, 3000);
    return r.solutions.length === 1 && !r.capped;
  }

  function generate(n, opts = {}) {
    const deadline = PuzzleShell.makeUntil(8000);
    while (Date.now() < deadline) {
      const loop = Loop.randomLoop(n, n, 0.55);
      if (!loop) continue;
      const p = { R: n, C: n, clues: cluesFor(n, Loop.grid(n, n), loop, opts.diag) };
      if (opts.diag) p.diag = true;
      if (!isUnique(p)) continue;
      p.solution = loop;
      return p;
    }
    return null;
  }

  Loop.startGame({
    id: 'koburin',
    name: 'Koburin',
    rules: 'Shade some cells and draw one closed loop through the centres of all other cells. Numbered cells are neither ' +
      'shaded nor on the loop; a number tells how many of its four neighbours are shaded. Shaded cells must never touch by a side. ' +
      'A cell with crosses on all its sides counts as shaded.',
    size: { min: 5, max: 14, def: 7 },
    canShade: (p, k) => p.clues[k] < 0,
    solvedText: 'Loop and shade in harmony — nicely done.',
    options: [{ id: 'diag', label: 'Special rule: numbers also count diagonal neighbours', def: false }],
    changeRules(p, { diag }) {
      const { cellEdges } = Loop.grid(p.R, p.C);
      const black = (k) => p.clues[k] < 0 && !cellEdges[k].some((e) => e >= 0 && p.solution[e] === LINE);
      return { ...p, diag, clues: p.clues.map((v, k) => (v < 0 ? v : around(p.R, p.C, k, diag).filter(black).length)) };
    },
    ruleNotes: (p) => (p.diag ? ['A number counts all eight neighbours, diagonal ones too.'] : []),
    generate,
    encode: (p) => ({ r: p.R, c: p.C, g: Array.from(p.clues, (v) => (v < 0 ? '.' : v)).join(''), ...(p.diag ? { d: 1 } : {}) }),
    decode(d) {
      const R = d?.r, C = d?.c;
      if (![R, C].every((x) => Number.isInteger(x) && x >= 3 && x <= 20)) throw new Error('Invalid board size');
      if (typeof d.g !== 'string' || d.g.length !== R * C || !/^[.0-8]+$/.test(d.g)) throw new Error('Invalid clues');
      const p = { R, C, clues: Int8Array.from(d.g, (ch) => (ch === '.' ? -1 : Number(ch))) };
      if (d.d === 1) p.diag = true;
      return p;
    },
    model,
    drawCell: (p) => {
      const g = Loop.grid(p.R, p.C);
      return (svg, k, x, y, s, state) => {
        const NS = 'http://www.w3.org/2000/svg';
        const box = (cls) => {
          const r = document.createElementNS(NS, 'rect');
          r.setAttribute('x', x - s / 2 + 1); r.setAttribute('y', y - s / 2 + 1);
          r.setAttribute('width', s - 2); r.setAttribute('height', s - 2);
          r.setAttribute('class', cls);
          svg.appendChild(r);
        };
        if (p.clues[k] >= 0) {
          box('kb-clue');
          const t = document.createElementNS(NS, 'text');
          t.setAttribute('x', x); t.setAttribute('y', y); t.setAttribute('font-size', s * 0.45);
          t.setAttribute('class', 'ls-clue');
          t.textContent = p.clues[k];
          svg.appendChild(t);
          return;
        }
        // Shaded once all sides are crossed (or off the loop in the solution).
        const es = g.cellEdges[k].filter((e) => e >= 0);
        if (state && es.every((e) => state[e] === CROSS)) box('kb-black');
      };
    },
  });
})();
