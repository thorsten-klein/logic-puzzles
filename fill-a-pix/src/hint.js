// Fill-a-Pix hints: wrong marks first, then single-clue steps,
// then steps that combine two overlapping clues.
// Exposes the global `Hint`.

const Hint = (() => {
  const { UNKNOWN, FILLED } = Rules;

  function where(k, C) {
    return `row ${Math.floor(k / C) + 1}, column ${(k % C) + 1}`;
  }

  // The long text of a step. s: the board before it.
  function details(p, s, st) {
    const { R, C, clues } = p;
    const names = (a) => (a.length ? PuzzleShell.joinList(a.map((k) => PuzzleShell.cellName(k, C))) : 'none');
    const look = (k) => {
      const block = Rules.block(k, R, C), filled = block.filter((j) => s[j] === FILLED), open = block.filter((j) => s[j] === UNKNOWN);
      return { open, need: clues[k] - filled.length, text: `The ${clues[k]} at ${names([k])} counts the cells around it and its own. Filled: ${names(filled)}. Open: ${names(open)}.` };
    };
    const a = look(st.con.k), end = `So ${names(st.cells)} ${st.cells.length > 1 ? 'are' : 'is'} ${st.v === FILLED ? 'filled' : 'empty'}.`;
    const needs = (x) => (x.need ? `It needs ${x.need} more of its ${PuzzleShell.plural(x.open.length, 'open cell')}.` : 'It has all its filled cells.');
    if (!st.other) return [a.text, needs(a), end].join('\n');
    const b = look(st.other.k), both = a.open.filter((k) => b.open.includes(k));
    const onlyB = b.open.filter((k) => !both.includes(k));
    const most = Math.min(b.need, both.length), least = Math.max(0, b.need - onlyB.length);
    return [
      a.text, needs(a), b.text, needs(b),
      `Both see ${names(both)}.`,
      st.v === FILLED
        ? `Of these at most ${most} can be filled. So the ${clues[st.con.k]} needs all its other open cells.`
        : `Of these at least ${least} must be filled. So the ${clues[st.con.k]} needs none of its other open cells.`,
      end,
    ].join('\n');
  }

  function findAll(p, state) {
    const { R, C, clues, solution } = p;
    const out = [];
    for (let k = 0; k < R * C; k++) {
      if (state[k] !== UNKNOWN && state[k] !== solution[k]) {
        out.push({ cells: [k], v: solution[k], reason: `The cell at ${where(k, C)} is marked wrong.` });
      }
    }
    if (out.length) return out;

    const cons = Solver.constraints(p);
    const log = [];
    const s = Uint8Array.from(state);
    Solver.step(cons, s, log);
    if (!log.length) Solver.pairStep(cons, s, log);
    for (const st of log) {
      const n = clues[st.con.k];
      let reason;
      if (st.other) {
        const m = clues[st.other.k];
        reason = `Compare the ${m} and the ${n}. Their shared cells settle the cells only the ${n} sees: ` +
          (st.v === FILLED ? 'they must all be filled.' : 'they must all stay empty.');
      } else if (st.v === FILLED) {
        reason = `This ${n} needs every open cell around it to be filled.`;
      } else {
        reason = `This ${n} already has ${PuzzleShell.plural(n, 'filled cell')}. The rest stay empty.`;
      }
      out.push({ cells: st.cells, clue: st.con.k, other: st.other?.k, v: st.v, reason,
        get details() {
          const t = Uint8Array.from(state);
          for (const x of log.slice(0, log.indexOf(st))) for (const k of x.cells) t[k] = x.v;
          return details(p, t, st);
        } });
    }
    return out;
  }

  return { findAll };
})();
