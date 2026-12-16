// Futoshiki board: cells with sign slots between them.
// Exposes the global `UI`.

const UI = (() => {
  // A number cell: given, answer (result), shown entry, or an input.
  function fillCell(el, p, entries, opts, r, c) {
    const { n, given, solution } = p;
    const { readonly, result, onChange } = opts;
    const k = r * n + c;
    el.className = 'cell';
    if (given[k]) { el.classList.add('given'); el.textContent = given[k]; return; }
    if (result) {
      el.textContent = solution[k];
      el.classList.add(PuzzleShell.resultClass(entries[k], solution[k]));
    } else if (readonly) {
      el.textContent = entries[k] || '';
      el.classList.add('entry');
    } else {
      el.appendChild(PuzzleShell.digitInput({ r, c, value: entries[k], max: n,
        onSet: (val) => { entries[k] = val; onChange(false); } }));
    }
  }

  // The sign between two cells, or empty.
  function fillSign(el, text) {
    el.className = 'sign';
    el.textContent = text || '';
  }

  // A grid spot between cells, at odd row R or column C: a gap or a sign.
  function fillBetween(el, p, R, C) {
    const { n, h, v } = p;
    const r = R >> 1, c = C >> 1;
    if (R % 2 && C % 2) el.className = 'gap';
    else if (C % 2) fillSign(el, { '<': '<', '>': '>' }[h[r * (n - 1) + c]]);
    else fillSign(el, { '^': '∧', v: '∨' }[v[r * n + c]]);
  }

  function render(p, entries, opts = {}) {
    const { n } = p;
    const { readonly, hint } = opts;
    const s = Math.min(48, Math.floor((Math.min(window.innerWidth, 900) - 40) / (n * 1.45)));
    const g = Math.round(s * 0.45);
    const board = document.createElement('div');
    board.className = 'board pz-board fu-board' + (readonly ? ' readonly' : '');
    const tracks = Array.from({ length: 2 * n - 1 }, (_, i) => (i % 2 ? `${g}px` : `${s}px`)).join(' ');
    board.style.gridTemplateColumns = tracks;
    board.style.gridTemplateRows = tracks;
    board.style.setProperty('--cell', `${s}px`);
    const hintCells = new Set(hint ? hint.cells : []);
    for (let R = 0; R < 2 * n - 1; R++) for (let C = 0; C < 2 * n - 1; C++) {
      const el = document.createElement('div');
      board.appendChild(el);
      const r = R >> 1, c = C >> 1;
      if (R % 2 || C % 2) fillBetween(el, p, R, C);
      else {
        fillCell(el, p, entries, opts, r, c);
        if (hintCells.has(r * n + c)) el.classList.add('hint');
      }
    }
    return board;
  }

  return { render };
})();
