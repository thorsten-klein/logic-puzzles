// Light Up hints: wrong marks first, then forced moves,
// then look-ahead steps. Exposes the global `Hint`.

const Hint = (() => {
  const { UNKNOWN, BULB, NONE, WHITE } = Rules;

  const REASONS = {
    seen: () => 'This bulb lights these cells. No other bulb may go where it shines.',
    full: (n) => `This ${n} already has ${PuzzleShell.plural(n, 'bulb')} next to it. The other sides get no bulb.`,
    needs: (n) => `This ${n} needs a bulb on every open side.`,
    only: () => 'This dark cell can only be lit from one place. A bulb goes there.',
    trial: () => 'A bulb here would lead to a dead end (a dark cell or a broken number). So no bulb here.',
  };

  // The board when step st was found: the steps before it are done.
  function boardBefore(state, log, st) {
    const s = Uint8Array.from(state);
    for (const x of log.slice(0, log.indexOf(st))) for (const k of x.cells) s[k] = x.v;
    return s;
  }

  // The long text of a step. s: the board before it.
  function details(p, s, { cells, at, v, why }) {
    const { R, C, walls } = p;
    const name = (k) => PuzzleShell.cellName(k, C);
    const names = (a) => (a.length ? PuzzleShell.joinList(a.map(name)) : 'none');
    const end = `So ${v === BULB ? 'a bulb goes' : 'no bulb goes'} at ${PuzzleShell.joinList(cells.map(name), v === BULB ? 'and' : 'or')}.`;
    const around = Rules.neighbours(at, R, C).filter((k) => walls[k] === WHITE);
    const bulbs = around.filter((k) => s[k] === BULB), open = around.filter((k) => s[k] === UNKNOWN);
    const sight = (k) => Rules.sight(k, R, C, walls);
    if (why === 'seen') return `The bulb at ${name(at)} shines along its row and column up to the next black cell. It lights ${names(cells)}. Two bulbs may not light each other.\n${end}`;
    if (why === 'full' || why === 'needs') {
      const places = open.length === 1 ? 'is one open cell' : `are ${open.length} open cells`;
      const more = PuzzleShell.plural(walls[at] - bulbs.length, 'more bulb');
      return [
        `The ${walls[at]} is at ${name(at)}. Bulbs that touch it: ${names(bulbs)}. Open cells that touch it: ${names(open)}.`,
        why === 'full' ? 'It has all its bulbs.' : `It needs ${more}, and there ${places}.`,
        end,
      ].join('\n');
    }
    if (why === 'only') {
      return `${name(at)} is still dark. It can get light from its own place, its row and its column up to the next black cell.\n` +
        `No bulb can go at ${PuzzleShell.joinList([at, ...sight(at)].filter((k) => k !== cells[0]).map(name), 'or')}. Only ${name(cells[0])} is left.\n${end}`;
    }
    const t = Uint8Array.from(s);
    t[at] = BULB;
    Solver.settle(p, t);
    const then = (x) => [...t.keys()].filter((k) => k !== at && walls[k] === WHITE && t[k] === x && s[k] !== x);
    return [
      `Suppose a bulb goes at ${name(at)}.`,
      ...(then(NONE).length ? [`Then no bulb can go at ${PuzzleShell.joinList(then(NONE).map(name), 'or')}.`] : []),
      ...(then(BULB).length ? [`Then bulbs must go at ${names(then(BULB))}.`] : []),
      brokenText(p, t, name),
      end,
    ].join('\n');
  }

  // What is broken at the number k, or ''.
  function brokenNumber({ R, C, walls }, t, k, name) {
    const near = Rules.neighbours(k, R, C).filter((j) => walls[j] === WHITE);
    const bulbs = near.filter((j) => t[j] === BULB).length, open = near.filter((j) => t[j] === UNKNOWN).length;
    if (bulbs > walls[k]) return `Now the ${walls[k]} at ${name(k)} has too many bulbs.`;
    return bulbs + open < walls[k] ? `Now the ${walls[k]} at ${name(k)} can not get enough bulbs.` : '';
  }

  // What is broken at the white cell k, or ''.
  function brokenLight({ R, C, walls }, t, k, name) {
    const see = Rules.sight(k, R, C, walls), twin = t[k] === BULB ? see.find((j) => t[j] === BULB) : undefined;
    if (twin !== undefined) return `Now the bulbs at ${name(k)} and ${name(twin)} light each other.`;
    return [k, ...see].every((j) => t[j] === NONE) ? `Now nothing can light ${name(k)}.` : '';
  }

  // What is broken on board t.
  function brokenText(p, t, name) {
    const { R, C, walls } = p;
    for (let k = 0; k < R * C; k++) {
      let text = '';
      if (walls[k] >= 0) text = brokenNumber(p, t, k, name);
      else if (walls[k] === WHITE) text = brokenLight(p, t, k, name);
      if (text) return text;
    }
    return 'Now the rules can not be met any more.';
  }

  function findAll(p, state) {
    const { R, C, walls, solution } = p;
    const out = [];
    for (let k = 0; k < R * C; k++) {
      if (walls[k] !== WHITE || state[k] === UNKNOWN) continue;
      if (state[k] === BULB && solution[k] !== BULB) out.push({ cells: [k], v: NONE, reason: 'This bulb is wrong.' });
      if (state[k] === NONE && solution[k] === BULB) out.push({ cells: [k], v: BULB, reason: 'This cell needs a bulb.' });
    }
    if (out.length) return out;

    const log = [];
    const s = Uint8Array.from(state);
    Solver.step(p, s, log);
    if (!log.length) Solver.lookahead(p, s, log);
    for (const st of log) {
      out.push({ cells: st.cells, at: st.at, v: st.v, reason: REASONS[st.why](walls[st.at]),
        get details() { return details(p, boardBefore(state, log, st), st); } });
    }
    return out;
  }

  return { findAll };
})();
