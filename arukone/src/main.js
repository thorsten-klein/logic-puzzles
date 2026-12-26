// Arukone (Number Link). Join each pair of equal numbers with one line
// through cell centres. Lines never cross or share a cell, and every
// cell is used. Built on the shared Links engine.
// Special rule (p.free, as in Nikoli's Numberlink): cells may stay empty.

(() => {
  function model(p) {
    return { g: Loop.grid(p.R, p.C), label: p.label, fill: !p.free };
  }

  // The menu size is half the board side (random tours need an even side).
  function generate(half, opts = {}) {
    const n = 2 * half;
    const deadline = PuzzleShell.makeUntil(8000);
    while (Date.now() < deadline) {
      // Cells may stay empty: shorter lines, and the shortest one or two
      // pairs are dropped; their cells stay empty.
      let { paths, state } = Links.randomPaths(n, 3, opts.free ? 5 : Math.max(4, n + 1));
      if (opts.free) paths = paths.toSorted((a, b) => a.length - b.length).slice(1 + Math.floor(Math.random() * 2));
      const label = new Int8Array(n * n).fill(-1);
      paths.forEach((path, i) => { label[path[0]] = i + 1; label[path.at(-1)] = i + 1; });
      const p = { R: n, C: n, label };
      if (opts.free) p.free = true;
      if (paths.length < 2 || !Links.unique(model(p))) continue;
      p.solution = opts.free ? Uint8Array.from(Links.logicSolve(model(p)), (v) => (v === Loop.LINE ? Loop.LINE : Loop.CROSS)) : state;
      return p;
    }
    return null;
  }

  Links.startGame({
    id: 'arukone',
    name: 'Arukone',
    rules: 'Join each pair of equal numbers with one line through the centres of cells. Lines move up, down, left and ' +
      'right; they never cross or share a cell. Every cell is used by a line.',
    size: { min: 2, max: 4, def: 3, text: (h) => `${2 * h}×${2 * h}` },
    solvedText: 'All pairs linked — nicely done.',
    options: [{ id: 'free', label: 'Special rule: cells may stay empty', def: false }],
    ruleNotes: (p) => (p.free ? ['Not every cell needs a line. Some cells stay empty.'] : []),
    generate,
    encode: (p) => ({ n: p.R, g: Array.from(p.label, (v) => (v < 0 ? '.' : v.toString(36))).join(''), ...(p.free ? { f: 1 } : {}) }),
    decode(d) {
      const n = d?.n;
      if (!Number.isInteger(n) || n < 3 || n > 16) throw new Error('Invalid board size');
      if (typeof d.g !== 'string' || d.g.length !== n * n) throw new Error('Invalid numbers');
      const p = { R: n, C: n, label: Int8Array.from(d.g, (ch) => (ch === '.' ? -1 : Number.parseInt(ch, 36))) };
      if (d.f === 1) p.free = true;
      return p;
    },
    model,
    drawCell: (p) => (svg, k, x, y, s) => {
      if (p.label[k] < 0) return;
      const NS = 'http://www.w3.org/2000/svg';
      const o = document.createElementNS(NS, 'circle');
      o.setAttribute('cx', x); o.setAttribute('cy', y); o.setAttribute('r', s * 0.3);
      o.setAttribute('class', 'll-white');
      svg.appendChild(o);
      const t = document.createElementNS(NS, 'text');
      t.setAttribute('x', x); t.setAttribute('y', y); t.setAttribute('font-size', s * 0.34);
      t.setAttribute('class', 'll-num');
      t.textContent = p.label[k];
      svg.appendChild(t);
    },
  });
})();
