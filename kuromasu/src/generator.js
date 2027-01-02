// Kuromasu generator. Shades random cells (not touching, white area
// connected), writes the view count in every white cell, then removes
// numbers while logic alone still solves the board.
// Exposes the global `Generator`.

const Generator = (() => {
  const { UNKNOWN, YES, NO } = Binary;

  // Black cells, never side by side, keeping the white cells connected.
  function placeBlack(n) {
    const N = n * n;
    const s = new Uint8Array(N).fill(NO);
    const target = Math.round(N * (0.2 + Math.random() * 0.06));
    let count = 0;
    for (const k of PuzzleShell.shuffle([...new Array(N).keys()])) {
      if (count >= target) break;
      if (PuzzleShell.sides(n, n, k).some((j) => s[j] === YES)) continue;
      s[k] = YES;
      if (Rules.openConnected(n, s)) count++;
      else s[k] = NO;
    }
    return s;
  }

  // Cells seen from k (itself included) up to the black cells.
  function seenFrom(n, s, k) {
    let seen = 1;
    for (const d of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
      const ray = Rules.ray(n, k, d);
      const stop = ray.findIndex((j) => s[j] === YES);
      seen += stop < 0 ? ray.length : stop;
    }
    return seen;
  }

  function generate(n) {
    const N = n * n;
    const s = placeBlack(n);
    const clues = Int8Array.from({ length: N }, (_, k) => (s[k] === YES ? 0 : seenFrom(n, s, k)));
    const p = { n, clues };
    const solved = () => { const t = Binary.logicSolve(Rules.model(p)); return t && !t.includes(UNKNOWN); };
    const shown = clues.slice();
    for (const k of PuzzleShell.shuffle([...new Array(N).keys()])) {
      if (!clues[k]) continue;
      const keep = clues[k];
      clues[k] = 0;
      if (!solved()) clues[k] = keep;
    }
    PuzzleShell.addClues(clues, shown);
    p.solution = s;
    return p;
  }

  return { generate };
})();
