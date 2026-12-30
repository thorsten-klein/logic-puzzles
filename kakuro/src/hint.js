// Step-by-step deduction finder. Given the puzzle and the player's current
// digit entries, finds every cell that is currently forced by two classic
// Kakuro techniques:
//   - naked single: only one digit is possible for the cell at all
//   - hidden single: a run has an empty cell that is the only place left
//     for one of the digits the run still needs
// Exposes the global `Hint`.

const Hint = (() => {
  function runState(run, filled) {
    let usedMask = 0, sum = 0, filledCount = 0;
    for (const k of run.cells) {
      const d = filled.get(k);
      if (d) { usedMask |= (1 << (d - 1)); sum += d; filledCount++; }
    }
    return { usedMask, sum, filledCount };
  }

  function candidatesFor(puzzle, filled, k) {
    const rr = puzzle.cellRow[k], cr = puzzle.cellCol[k];
    const rowRun = puzzle.rowRuns[rr], colRun = puzzle.colRuns[cr];
    const rs = runState(rowRun, filled);
    const cs = runState(colRun, filled);
    const remLenRow = rowRun.cells.length - rs.filledCount;
    const remSumRow = rowRun.sum - rs.sum;
    const remLenCol = colRun.cells.length - cs.filledCount;
    const remSumCol = colRun.sum - cs.sum;
    const rowCand = Rules.comboDigits(remLenRow, remSumRow) & ~rs.usedMask;
    const colCand = Rules.comboDigits(remLenCol, remSumCol) & ~cs.usedMask;
    return rowCand & colCand;
  }

  // Details: which digits each run of cell k still allows, and which are
  // left for both.
  function digitsText(puzzle, filled, k) {
    const name = PuzzleShell.cellName(k, puzzle.cols);
    const list = (mask) => Rules.digitsOfMask(mask).join(', ') || 'none';
    const part = (run, way) => {
      const st = runState(run, filled), len = run.cells.length - st.filledCount, sum = run.sum - st.sum;
      const can = Rules.comboDigits(len, sum) & ~st.usedMask;
      const used = st.usedMask ? ` Already there: ${list(st.usedMask)}.` : '';
      return `The ${way} run of ${name} adds up to ${run.sum}.${used} ${PuzzleShell.plural(len, 'open cell')} must add up to ${sum}: that allows ${list(can)}.`;
    };
    return [
      part(puzzle.rowRuns[puzzle.cellRow[k]], 'across'),
      part(puzzle.colRuns[puzzle.cellCol[k]], 'down'),
      `Both allow: ${list(candidatesFor(puzzle, filled, k))}.`,
    ];
  }

  // Details: where digit d could go in the run.
  function placesText(puzzle, run, owner, d, candCache) {
    const name = (k) => PuzzleShell.cellName(k, puzzle.cols);
    const open = run.cells.filter((k) => candCache.has(k));
    return [
      `The run ${name(run.cells[0])}–${name(run.cells.at(-1))} adds up to ${run.sum}. Every way to fill it needs a ${d}.`,
      ...open.map((k) => `${name(k)} allows ${Rules.digitsOfMask(candCache.get(k)).join(', ')}.`),
      `Only ${name(owner)} allows ${d}. So ${name(owner)} is ${d}.`,
    ].join('\n');
  }

  // Hidden singles in one run: a digit the run surely still needs that
  // fits in exactly one of the run's still-empty cells.
  function hiddenSingles(puzzle, filled, run, candCache, hints) {
    const emptyInRun = run.cells.filter((k) => !puzzle.layout[k] && !filled.has(k));
    if (emptyInRun.length < 2) return; // naked single already covers 0/1
    const st = runState(run, filled);
    const needed = neededDigits(emptyInRun.length, run.sum - st.sum, st.usedMask);
    for (let d = 1; d <= 9; d++) {
      const bit = 1 << (d - 1);
      if (!(needed & bit)) continue;
      const owners = emptyInRun.filter((k) => candCache.get(k) & bit);
      if (owners.length !== 1 || hints.some((h) => h.idx === owners[0])) continue;
      hints.push(makeHint(puzzle, owners[0], d,
        `Digit ${d} has only one possible cell left in this run.`,
        () => placesText(puzzle, run, owners[0], d, candCache)));
    }
  }

  function findAll(puzzle, filled) {
    const hints = [];
    const emptyCells = [];
    for (let k = 0; k < puzzle.rows * puzzle.cols; k++) {
      if (puzzle.layout[k] || filled.has(k)) continue;
      emptyCells.push(k);
    }

    // Naked singles.
    const candCache = new Map();
    for (const k of emptyCells) {
      const cand = candidatesFor(puzzle, filled, k);
      candCache.set(k, cand);
      if (Rules.popcount(cand) === 1) {
        const d = Rules.digitsOfMask(cand)[0];
        hints.push(makeHint(puzzle, k, d,
          `This cell has only one possible digit left: ${d}.`,
          () => [...digitsText(puzzle, filled, k), `So ${PuzzleShell.cellName(k, puzzle.cols)} is ${d}.`].join('\n')));
      }
    }

    for (const run of [...puzzle.rowRuns, ...puzzle.colRuns]) hiddenSingles(puzzle, filled, run, candCache, hints);
    return hints;
  }

  // Digits in every set of `len` different unused digits that add up to
  // `sum` (bit d-1 for digit d). 0 if there is no such set.
  function neededDigits(len, sum, usedMask) {
    let all = 0x1ff, found = false;
    for (let m = 0; m < 512; m++) {
      if (m & usedMask) continue;
      let n = 0, t = 0;
      for (let d = 1; d <= 9; d++) if (m & (1 << (d - 1))) { n++; t += d; }
      if (n === len && t === sum) { all &= m; found = true; }
    }
    return found ? all : 0;
  }

  // details(): makes the long text.
  function makeHint(puzzle, k, digit, reason, details) {
    const r = Math.floor(k / puzzle.cols), c = k % puzzle.cols;
    return { idx: k, r, c, action: 'fill', digit, reason, details };
  }

  // A step a person can see when singles run out: each run is a unit
  // (different digits, the right sum). See PuzzleShell.unitHint.
  // Returns { k, v, reason } or null.
  function logicStep(puzzle, filled) {
    const { rows, cols, layout } = puzzle;
    const name = (k) => PuzzleShell.cellName(k, cols);
    const all = [1, 2, 3, 4, 5, 6, 7, 8, 9];
    const cand = Array.from({ length: rows * cols }, (_, k) => {
      if (layout[k]) return [0];
      if (filled.has(k)) return [filled.get(k)];
      return all.filter((d) => candidatesFor(puzzle, filled, k) & (1 << (d - 1)));
    });
    const unit = (run, way) => {
      const { cells, sum } = run;
      return {
        name: `the ${sum} ${way} in ${name(cells[0])}–${name(cells.at(-1))}`,
        cells,
        ok(get, full) {
          const vs = cells.map(get).filter(Boolean);
          if (new Set(vs).size !== vs.length) return false;
          const total = vs.reduce((a, b) => a + b, 0);
          return full ? total === sum : total + (cells.length - vs.length) <= sum;
        },
      };
    };
    const units = [...puzzle.rowRuns.map((r) => unit(r, 'across')), ...puzzle.colRuns.map((r) => unit(r, 'down'))];
    return PuzzleShell.unitHint({ cand, units, name, say: String, want: (k, c) => !layout[k] && !filled.has(k) && c.length === 1 });
  }

  return { findAll, logicStep };
})();
