// Shikaku hints: wrong rectangles first, then logic steps.
// Exposes the global `Hint`.

const Hint = (() => {
  const key = (r) => r.join(',');

  // The long text: why the other rectangles of the clue do not fit.
  function placeDetails(p, st, m, at) {
    const name = (k) => PuzzleShell.cellName(k, p.C), cells = (x) => Rules.cellsOf(x, p.C);
    const show = (x) => `${name(cells(x)[0])}–${name(cells(x).at(-1))}`;
    const why = (x) => {
      const taken = cells(x).find((k) => st.chosen.some((c) => c && cells(c).includes(k)));
      if (taken !== undefined) return `${name(taken)} is already taken`;
      return m.cell !== undefined && !cells(x).includes(m.cell) ? `then nothing can cover ${name(m.cell)}` : '';
    };
    const others = Rules.options(p, at).filter((x) => key(x) !== key(m.rect));
    return PuzzleShell.placeDetails(name(at), show(m.rect), others.map((x) => [show(x), why(x)]));
  }

  function findAll(p, rects) {
    const good = new Set(p.solution.map(key));
    const out = [];
    rects.forEach((rect, i) => {
      if (!good.has(key(rect))) out.push({ remove: i, cells: Rules.cellsOf(rect, p.C), reason: 'This rectangle is wrong.' });
    });
    if (out.length) return out;

    const st = Solver.init(p);
    const placed = new Set(rects.map(key));
    st.clueCells.forEach((k, i) => {
      const rect = p.solution[i];
      if (placed.has(key(rect))) Solver.choose(st, i, rect);
    });
    for (let guard = 0; guard < 500; guard++) {
      const m = Solver.step(p, st);
      if (!m || m === Solver.FAIL) break;
      if (!m.rect) continue;
      const v = p.clues[st.clueCells[m.i]], at = st.clueCells[m.i];
      out.push({ add: m.rect, cells: Rules.cellsOf(m.rect, p.C), clue: st.clueCells[m.i],
        reason: m.why === 'one'
          ? `This ${v} fits in only one rectangle.`
          : `Only this ${v} can cover the marked cell, and only this rectangle does it.`, mark: m.cell,
        get details() { return placeDetails(p, st, m, at); } });
      break;
    }
    return out;
  }

  return { findAll };
})();
