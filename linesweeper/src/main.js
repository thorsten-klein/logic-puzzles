// Linesweeper. Draw one loop through cell centres. Numbered cells are
// not crossed; a number tells how many of the eight cells around it the
// loop passes through. Built on the shared Loop engine.

(() => {
  const { UNKNOWN, LINE, CROSS } = Loop;

  // Each step returns false (broken), the number of edges set, or 0.
  // A clue that already sees its v loop cells: the loop avoids the rest.
  function avoidRest(s, t, k, v, open) {
    const es = [...new Set(open.flatMap(t.edgesOf))].filter((e) => s[e] === UNKNOWN);
    if (!es.length) return 0;
    return t.push(es, CROSS, v === 0 ? 'A 0 means the loop avoids every cell around it.'
      : `This ${v} already sees the loop in ${PuzzleShell.plural(v, 'cell')}. The loop avoids the other cells around it.`, k);
  }

  // A clue that needs the loop in every open cell around it.
  function fillRest(s, t, k, v, open) {
    for (const j of open) {
      const es = t.edgesOf(j);
      const lines = es.filter((e) => s[e] === LINE).length;
      const free = es.filter((e) => s[e] === UNKNOWN);
      if (lines + free.length < 2) return false;
      if (lines + free.length === 2 && free.length) {
        return t.push(free, LINE, `This ${v} needs the loop in every open cell around it. This cell has only two ways in and out.`, k);
      }
    }
    return 0;
  }

  function model(p) {
    const { R, C, clues } = p;
    const g = Loop.grid(R, C);
    const near = Array.from(clues, (v, k) => (v >= 0 ? PuzzleShell.around(R, C, k) : null));

    function clueStep(s, t, k, v) {
      // The clue cell itself is never crossed.
      const own = t.edgesOf(k).filter((e) => s[e] !== CROSS);
      if (own.some((e) => s[e] === LINE)) return false;
      if (own.length) return t.push(own, CROSS, 'The loop never passes through a numbered cell.', k);
      const yes = near[k].filter((j) => t.on(j));
      const open = near[k].filter((j) => !t.on(j) && !t.off(j));
      if (yes.length > v || yes.length + open.length < v) return false;
      if (!open.length) return 0;
      const r = yes.length === v ? avoidRest(s, t, k, v, open) : 0;
      if (r) return r;
      return yes.length + open.length === v ? fillRest(s, t, k, v, open) : 0;
    }
    function rule(s, log) {
      const edgesOf = (k) => g.cellEdges[k].filter((e) => e >= 0);
      const t = {
        edgesOf,
        on: (k) => edgesOf(k).some((e) => s[e] === LINE),
        off: (k) => edgesOf(k).every((e) => s[e] === CROSS),
        push: (edges, v, reason, at) => {
          for (const e of edges) s[e] = v;
          if (log) log.push({ edges, v, reason, at });
          return edges.length;
        },
      };
      for (let k = 0; k < R * C; k++) {
        if (clues[k] < 0) continue;
        const r = clueStep(s, t, k, clues[k]);
        if (r !== 0) return r;
      }
      return 0;
    }
    return { g, must: null, rule };
  }

  // Logic alone solves it; then drop the clues it does not need.
  function thinClues(p) {
    const { clues } = p;
    const solved = () => Loop.solvedBy(Loop.logicSolve(model(p)));
    if (!solved()) return false;
    const shown = clues.slice();
    for (const k of PuzzleShell.shuffle([...clues.keys()])) {
      if (clues[k] < 0) continue;
      const keep = clues[k];
      clues[k] = -1;
      if (!solved()) clues[k] = keep;
    }
    PuzzleShell.addClues(clues, shown);
    return true;
  }

  function generate(n) {
    for (let t = 0; t < 40; t++) {
      const loop = Loop.randomLoop(n, n, 0.5);
      if (!loop) continue;
      const g = Loop.grid(n, n);
      const onLoop = (k) => g.cellEdges[k].some((e) => e >= 0 && loop[e] === LINE);
      const clues = Int8Array.from({ length: n * n }, (_, k) => (onLoop(k) ? -1 : PuzzleShell.around(n, n, k).filter((j) => onLoop(j)).length));
      const p = { R: n, C: n, clues };
      if (!thinClues(p)) continue;
      p.solution = loop;
      return p;
    }
    return null;
  }

  Loop.startGame({
    id: 'linesweeper',
    name: 'Linesweeper',
    rules: 'Draw one closed loop through the centres of cells. The loop never enters a numbered cell. ' +
      'A number tells how many of the eight cells around it the loop passes through.',
    size: { min: 5, max: 13, def: 7 },
    solvedText: 'The loop is clear — nicely done.',
    generate,
    encode: (p) => ({ r: p.R, c: p.C, g: Array.from(p.clues, (v) => (v < 0 ? '.' : v)).join('') }),
    decode(d) {
      const R = d?.r, C = d?.c;
      if (![R, C].every((x) => Number.isInteger(x) && x >= 3 && x <= 20)) throw new Error('Invalid board size');
      if (typeof d.g !== 'string' || d.g.length !== R * C || !/^[.0-8]+$/.test(d.g)) throw new Error('Invalid clues');
      return { R, C, clues: Int8Array.from(d.g, (ch) => (ch === '.' ? -1 : Number(ch))) };
    },
    model,
    drawCell: (p) => (svg, k, x, y, s) => {
      if (p.clues[k] < 0) return;
      const NS = 'http://www.w3.org/2000/svg';
      const bg = document.createElementNS(NS, 'rect');
      bg.setAttribute('x', x - s / 2 + 1);
      bg.setAttribute('y', y - s / 2 + 1);
      bg.setAttribute('width', s - 2);
      bg.setAttribute('height', s - 2);
      bg.setAttribute('class', 'ls-clue-bg');
      svg.appendChild(bg);
      const t = document.createElementNS(NS, 'text');
      t.setAttribute('x', x);
      t.setAttribute('y', y);
      t.setAttribute('font-size', s * 0.45);
      t.setAttribute('class', 'ls-clue');
      t.textContent = p.clues[k];
      svg.appendChild(t);
    },
  });
})();
