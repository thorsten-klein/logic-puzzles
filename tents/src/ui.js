// Tents board with tent counts above and left of the grid.
// Left click: empty → tent → grass → empty. Right click goes the other way.
// Exposes the global `UI`.

const UI = (() => {
  const { UNKNOWN, YES, NO } = Binary;

  function render(p, state, opts = {}) {
    const { n, trees, rows, cols, solution } = p;
    const { readonly, result, hint, onChange } = opts;
    const shown = result ? solution : state;
    const hintCells = new Set(hint ? hint.cells : []);
    const count = (cells) => cells.filter((k) => state[k] === YES).length;
    // A count above or left of the grid; done when its line has that
    // many tents.
    const clueCell = (el, R, C) => {
      el.className = 'clue' + (R < 0 ? ' clue-top' : ' clue-left');
      const line = (want, cells) => {
        el.textContent = want;
        if (count(cells) === want) el.classList.add('done');
      };
      if (R < 0 && C >= 0) line(cols[C], Array.from({ length: n }, (_, i) => i * n + C));
      if (C < 0 && R >= 0) line(rows[R], Array.from({ length: n }, (_, i) => R * n + i));
    };
    return PuzzleShell.gridBoard({
      rows: n + 1, cols: n + 1, cellPx: PuzzleShell.fitCell(n + 1, 42), className: 'pz-board te-board', readonly,
      renderCell(K, el) {
        const R = Math.floor(K / (n + 1)) - 1, C = (K % (n + 1)) - 1;
        if (R < 0 || C < 0) {
          clueCell(el, R, C);
          return;
        }
        const k = R * n + C;
        if (trees[k]) { el.classList.add('tree'); el.textContent = '🌲'; return; }
        if (shown[k] === YES) { el.classList.add('tent'); el.textContent = '⛺'; }
        if (shown[k] === NO && !result) el.classList.add('grass');
        if (result && state[k] !== UNKNOWN) el.classList.add(state[k] === solution[k] ? 'ok' : 'bad');
        else if (result && solution[k] === YES) el.classList.add('miss'); // not entered yet
        if (hintCells.has(k)) el.classList.add('hint');
        el.dataset.k2 = k;
      },
      onCell(K, ev) {
        const R = Math.floor(K / (n + 1)) - 1, C = (K % (n + 1)) - 1;
        if (R < 0 || C < 0) return;
        const k = R * n + C;
        if (trees[k]) return;
        const order = ev.button === 2 ? [UNKNOWN, NO, YES] : [UNKNOWN, YES, NO];
        state[k] = order[(order.indexOf(state[k]) + 1) % 3];
        onChange();
      },
    });
  }

  return { render };
})();
