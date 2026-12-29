// Skyscrapers board: the grid with clue numbers on all four sides.
// Exposes the global `UI`.

const UI = (() => {
  function render(p, entries, opts = {}) {
    const { n, clues, given, solution } = p;
    const { readonly, result, hint, onChange } = opts;
    const s = PuzzleShell.fitCell(n + 2, 46);
    const hintCells = new Set(hint ? hint.cells : []);
    // The clues that the hint names get a circle (see markHint in src/shell.js).
    const named = Rules.namedClues(p, hint?.reason ?? '');
    // Map border positions to clue indexes (-1: a corner).
    const clueAt = (r, c) => {
      if (r === 0 && c >= 1 && c <= n) return c - 1;
      if (r === n + 1 && c >= 1 && c <= n) return n + c - 1;
      if (c === 0 && r >= 1 && r <= n) return 2 * n + r - 1;
      if (c === n + 1 && r >= 1 && r <= n) return 3 * n + r - 1;
      return -1;
    };
    return PuzzleShell.gridBoard({
      rows: n + 2, cols: n + 2, cellPx: s, className: 'pz-board sk-board', readonly,
      renderCell(K, el) {
        const R = Math.floor(K / (n + 2)), C = K % (n + 2);
        if (R === 0 || C === 0 || R === n + 1 || C === n + 1) {
          el.className = 'clue';
          const i = clueAt(R, C);
          el.textContent = clues[i] || '';
          if (named.has(i)) el.classList.add('hint-clue');
          return;
        }
        const r = R - 1, c = C - 1, k = r * n + c;
        if (hintCells.has(k)) el.classList.add('hint');
        if (given[k]) { el.classList.add('given'); el.textContent = given[k]; return; }
        if (result) {
          el.textContent = solution[k];
          el.classList.add(PuzzleShell.resultClass(entries[k], solution[k]));
        } else if (readonly) {
          el.textContent = entries[k] || '';
          el.classList.add('entry');
        } else {
          el.appendChild(PuzzleShell.digitInput({ r, c, value: entries[k], max: n,
            onSet: (v) => { entries[k] = v; onChange(false); } }));
        }
      },
    });
  }

  return { render };
})();
