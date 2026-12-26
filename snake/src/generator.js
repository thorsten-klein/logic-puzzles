// Puzzle generator. Backtracking self-avoiding walk that respects the
// snake touch rule, retried until one produces a uniquely-solvable puzzle.

const Generator = (() => {
  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // Backtracking snake builder. Tries to reach `targetLen`; returns the
  // longest snake found before `timeMs` runs out.
  function buildSnake(size, noTouch, targetLen, timeMs) {
    const filled = new Uint8Array(size * size);
    const idx = (r, c) => r * size + c;
    const start = [Math.floor(Math.random() * size), Math.floor(Math.random() * size)];
    const path = [start];
    filled[idx(start[0], start[1])] = 1;
    const deadline = PuzzleShell.makeUntil(timeMs);
    let best = path.slice();

    // True if a filled cell in dirs around (nr, nc) touches it; skip is
    // a cell that may touch.
    function touchesAny(nr, nc, dirs, skip) {
      for (const [ddr, ddc] of dirs) {
        const ar = nr + ddr, ac = nc + ddc;
        if (!Rules.inBounds(ar, ac, size)) continue;
        if (skip && ar === skip[0] && ac === skip[1]) continue;
        if (filled[idx(ar, ac)]) return true;
      }
      return false;
    }

    function legalMoves(r, c, grandprev) {
      const out = [];
      for (const [dr, dc] of Rules.ORTHO) {
        const nr = r + dr, nc = c + dc;
        if (!Rules.inBounds(nr, nc, size) || filled[idx(nr, nc)]) continue;
        if (noTouch && (touchesAny(nr, nc, Rules.ORTHO, [r, c]) || touchesAny(nr, nc, Rules.DIAG, grandprev))) continue;
        out.push([nr, nc]);
      }
      return shuffle(out);
    }

    function rec() {
      if (path.length > best.length) best = path.slice();
      if (path.length >= targetLen) return true;
      if (Date.now() > deadline) return false;
      const last = path.at(-1);
      const grandprev = path.length >= 2 ? path.at(-2) : null;
      const moves = legalMoves(last[0], last[1], grandprev);
      for (const m of moves) {
        path.push(m);
        filled[idx(m[0], m[1])] = 1;
        if (rec()) return true;
        path.pop();
        filled[idx(m[0], m[1])] = 0;
      }
      return false;
    }

    rec();
    return best;
  }

  function generate(size, noTouch = true, deadlineMs = 8000) {
    // Density tuned per board size: larger boards explode the solver's
    // search space, so we aim for thinner snakes there. Without the
    // no-touch rule the snake can fold tightly, so we cap density lower
    // to keep the solver's search space tractable.
    // Sizes up to 6, 8, 10, 12, and bigger.
    const steps = noTouch ? [0.55, 0.5, 0.42, 0.34, 0.26] : [0.45, 0.36, 0.3, 0.24, 0.15];
    const step = [6, 8, 10, 12].findIndex((max) => size <= max);
    const density = steps[step < 0 ? 4 : step];
    const targetLen = Math.floor(size * size * density);
    const minLen = Math.max(Math.floor(targetLen * 0.7), size + 2);
    const deadline = PuzzleShell.makeUntil(deadlineMs);
    const buildBudgetMs = Math.max(150, size * size);

    while (Date.now() < deadline) {
      const path = buildSnake(size, noTouch, targetLen, buildBudgetMs);
      if (path.length < minLen) continue;
      const head = path[0];
      const tail = path.at(-1);
      const { rows, cols } = Rules.computeClues(path, size);
      const puzzle = { size, head, tail, rowClues: rows, colClues: cols, noTouch };
      // A search cut off by its time proves nothing: try the next snake.
      // Each check gets at most 0.6 s, so one hard snake can not use up
      // the whole time.
      const sols = Solver.solve(puzzle, 2, { deadline: Math.min(deadline, Date.now() + 600) });
      if (sols.length === 1 && !sols.capped) {
        puzzle.solution = path;
        return puzzle;
      }
    }
    return null;
  }

  return { generate };
})();
