// Deddoanguru. Divide the grid into regions, each with one eye (a black
// circle). An eye looks straight in all four directions up to the
// region's walls. Its number tells how many cells of its region it does
// not see. Built on the Parts engine. A clue is stored as number + 1.

(() => {
  const MAX = 4;

  // Cells of the region that the eye at k does not see.
  function unseen(p, cells, k) {
    const set = new Set(cells), C = p.C;
    let seen = 1;
    for (const [dr, dc] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
      let r = Math.floor(k / C) + dr, c = (k % C) + dc;
      while (r >= 0 && c >= 0 && r < p.R && c < C && set.has(r * C + c)) { seen++; r += dr; c += dc; }
    }
    return cells.length - seen;
  }

  const eyes = (p, cells) => cells.filter((k) => p.clues[k]);

  Parts.startGame({
    id: 'deddoanguru',
    name: 'Deddoanguru',
    rules: 'Divide the grid into regions by drawing walls. Each region holds exactly one eye (a black circle). ' +
      'An eye looks straight up, down, left and right until a wall. Its number tells how many cells of its region ' +
      `it does not see. Here regions have at most ${MAX} cells.`,
    size: { min: 4, max: 6, def: 5 },
    solvedText: 'Every blind spot found — nicely done.',
    maxSize: () => MAX,
    grow: (p, cells) => eyes(p, cells).length <= 1,
    region(p, cells) {
      const e = eyes(p, cells);
      return e.length === 1 && unseen(p, cells, e[0]) === p.clues[e[0]] - 1;
    },
    split: (R, C) => Parts.randomSplit(R, C, () => 2 + Math.floor(Math.random() * (MAX - 1))),
    clues(p, regions) {
      for (const cells of regions) {
        const k = cells[Math.floor(Math.random() * cells.length)];
        p.clues[k] = unseen(p, cells, k) + 1;
      }
    },
    moveClues: false,
    reroll(p, cells) {
      for (const k of cells) p.clues[k] = 0;
      const k = cells[Math.floor(Math.random() * cells.length)];
      p.clues[k] = unseen(p, cells, k) + 1;
    },
    thin: false,
    cellText: (p, k) => String(p.clues[k] - 1),
    // The eye: a black circle under the number (x, y: cell centre).
    decorate(p, k, g, x, y, s) {
      if (!p.clues[k]) return;
      const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      for (const [a, v] of Object.entries({ cx: x, cy: y, r: s * 0.34, class: 'dd-eye' })) c.setAttribute(a, v);
      g.appendChild(c);
    },
  });
})();
