// Nawabari. Split the grid into rectangles, each holding exactly one
// digit. A digit tells how many sides of its cell lie on region borders
// (the grid edge counts). Built on the Rects engine; code = digit + 1.

(() => {
  const sides = (p, k, [r1, c1, r2, c2]) => {
    const r = Math.floor(k / p.C), c = k % p.C;
    return (r === r1) + (r === r2) + (c === c1) + (c === c2);
  };
  Rects.startGame({
    id: 'nawabari',
    name: 'Nawabari',
    rules: 'Divide the grid into rectangles, each holding exactly one digit. ' +
      'A digit tells how many of its cell\'s four sides lie on a border (the edge of the grid counts).',
    size: { min: 4, max: 10, def: 6 },
    solvedText: 'Every territory marked — nicely done.',
    fits: (p, k, rect) => sides(p, k, rect) === p.clues[k] - 1,
    split: (R, C) => Rects.randomSplit(R, C, 4),
    clueFor: (p, rect, cells) => {
      const k = cells[Math.floor(Math.random() * cells.length)];
      return [k, sides(p, k, rect) + 1];
    },
    clueText: (v) => v - 1,
    // Another answer exists: move a clue of a wrong rectangle to a cell
    // of its true rectangle where the number differs for the wrong one.
    improve(p, rects, sols) {
      const key = (r) => r.join(',');
      const truth = new Set(rects.map(key));
      const other = sols.find((x) => x.some((r) => !truth.has(key(r))));
      if (!other) return false;
      const moves = [];
      for (const wrong of other.filter((r) => !truth.has(key(r)))) {
        const wc = Rects.cellsOf(wrong, p.C);
        const k = wc.find((j) => p.clues[j]);
        const mine = rects.find((x) => Rects.cellsOf(x, p.C).includes(k));
        for (const j of Rects.cellsOf(mine, p.C)) {
          if (j !== k && (!wc.includes(j) || sides(p, j, mine) !== sides(p, j, wrong))) moves.push([k, j, mine]);
        }
      }
      if (!moves.length) return false;
      const [k, j, mine] = moves[Math.floor(Math.random() * moves.length)];
      p.clues[k] = 0;
      p.clues[j] = sides(p, j, mine) + 1;
      return true;
    },
  });
})();
