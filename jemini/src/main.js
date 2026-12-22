// Jemini. Divide the grid into regions, each with exactly one letter.
// Regions of the same shape (same size and turn) have the same letter at
// the same place. Built on the Parts engine, with given walls. A clue is
// the letter's number (1 = A).

(() => {
  const MAX = 5, LETTERS = 'ABCD';

  // The two cells on both sides of edge e (layout of Parts.wallsOf).
  function edgeCells(p, e) {
    const { R, C } = p, h = R * (C - 1);
    if (e < h) {
      const a = Math.floor(e / (C - 1)) * C + (e % (C - 1));
      return [a, a + 1];
    }
    const a = Math.floor((e - h) / C) * C + ((e - h) % C);
    return [a, a + C];
  }

  // True if a given wall runs through the cells.
  function crossesGiven(p, cells) {
    const set = new Set(cells);
    return p.given.some((e) => edgeCells(p, e).every((k) => set.has(k)));
  }

  // Shape of a region: its cells from the top left corner of its box, and
  // the place of its letter. Same text: same shape.
  function shapeOf(p, cells) {
    const { C } = p, rows = cells.map((k) => Math.floor(k / C)), cols = cells.map((k) => k % C);
    const top = Math.min(...rows), left = Math.min(...cols);
    const at = (k) => (Math.floor(k / C) - top) * 8 + ((k % C) - left);
    const letter = cells.find((k) => p.clues[k]);
    return { key: cells.map(at).sort((a, b) => a - b).join(','), mark: letter === undefined ? '' : `${at(letter)}:${p.clues[letter]}` };
  }

  const letters = (p, cells) => cells.filter((k) => p.clues[k]).length;

  // Other placed regions (by region number) that share no cell with `cells`.
  function others(id, cells) {
    const mine = new Set(cells), groups = new Map();
    id.forEach((v, k) => {
      if (v < 0 || mine.has(k)) return;
      if (!groups.has(v)) groups.set(v, []);
      groups.get(v).push(k);
    });
    return [...groups.values()].filter((g) => !g.some((k) => mine.has(k)));
  }

  function regionOk(p, cells, id) {
    if (letters(p, cells) !== 1 || crossesGiven(p, cells)) return false;
    const me = shapeOf(p, cells);
    return others(id, cells).every((g) => {
      if (g.length !== cells.length) return true;
      const o = shapeOf(p, g);
      return o.key !== me.key || o.mark === me.mark;
    });
  }

  // One letter per region. A shape seen before keeps its letter and place.
  function placeLetters(p, regions) {
    p.given = [];
    const seen = new Map();
    for (const cells of regions) {
      const { key } = shapeOf(p, cells);
      if (!seen.has(key)) seen.set(key, [Math.floor(Math.random() * cells.length), 1 + Math.floor(Math.random() * LETTERS.length)]);
      const [i, v] = seen.get(key);
      p.clues[cells.toSorted((a, b) => a - b)[i]] = v;
    }
  }

  Parts.startGame({
    id: 'jemini',
    name: 'Jemini',
    rules: 'Divide the grid into regions by drawing walls. Each region holds exactly one letter. ' +
      'Two regions with the same shape (not turned or flipped) must have the same letter in the same place. ' +
      `Thick grey walls are given. Here regions have at most ${MAX} cells.`,
    size: { min: 4, max: 6, def: 5 },
    solvedText: 'Every twin matches — nicely done.',
    maxSize: () => MAX,
    grow: (p, cells) => letters(p, cells) <= 1 && !crossesGiven(p, cells),
    region: regionOk,
    split: (R, C) => Parts.randomSplit(R, C, () => 2 + Math.floor(Math.random() * (MAX - 1))),
    clues: placeLetters,
    moveClues: false,
    thin: false,
    givenWalls: (p) => p.given,
    cellText: (p, k) => LETTERS[p.clues[k] - 1],
    encodeExtra: (p) => p.given.join(','),
    decodeExtra(p, x) {
      const edges = 2 * p.R * p.C - p.R - p.C;
      p.given = x ? String(x).split(',').map(Number) : [];
      if (p.given.some((e) => !Number.isInteger(e) || e < 0 || e >= edges)) throw new Error('Invalid walls');
      if (p.clues.some((v) => v < 0 || v > LETTERS.length)) throw new Error('Invalid letters');
    },
  });
})();
