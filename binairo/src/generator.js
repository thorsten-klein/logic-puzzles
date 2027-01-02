// Binairo generator. Fills a random valid grid, then removes givens
// while logic alone still solves it. Exposes the global `Generator`.

const Generator = (() => {
  const { UNKNOWN } = Binary;

  function randomGrid(n, repeat) {
    const s = Binary.randomFill(Rules.model({ n, given: new Uint8Array(n * n), repeat }));
    return s && Rules.isSolved({ n, given: s, repeat }, s) ? s : null;
  }

  // opts.repeat: the special rule "rows and columns may repeat".
  function generate(n, opts = {}) {
    const sol = randomGrid(n, opts.repeat);
    if (!sol) return null;
    const p = { n, given: Uint8Array.from(sol) };
    if (opts.repeat) p.repeat = true;
    const shown = p.given.slice();
    for (const k of PuzzleShell.shuffle([...new Array(n * n).keys()])) {
      p.given[k] = 0;
      const s = Binary.logicSolve(Rules.model(p));
      if (!s || s.includes(UNKNOWN)) p.given[k] = sol[k];
    }
    PuzzleShell.addClues(p.given, shown);
    p.solution = sol;
    return p;
  }

  return { generate };
})();
