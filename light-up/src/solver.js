// Light Up solver: forced moves plus guessing.
// `step` makes one round of forced moves and can log them for hints.
// Exposes the global `Solver`.

const Solver = (() => {
  const { UNKNOWN, BULB, NONE, WHITE } = Rules;

  // Sets cells and logs the move; counts the cells set.
  function putter(s, log) {
    const ctx = { set: 0 };
    ctx.put = (cells, v, why, at) => {
      const todo = cells.filter((j) => s[j] === UNKNOWN);
      if (!todo.length) return;
      for (const j of todo) s[j] = v;
      ctx.set += todo.length;
      if (log) log.push({ cells: todo, v, why, at });
    };
    return ctx;
  }

  // A bulb sees no other bulb; the cells it sees get none. False if broken.
  function seenRule(p, s, put) {
    for (let k = 0; k < p.R * p.C; k++) {
      if (p.walls[k] !== WHITE || s[k] !== BULB) continue;
      if (p.sight[k].some((j) => s[j] === BULB)) return false;
      put(p.sight[k], NONE, 'seen', k);
    }
    return true;
  }

  // A number has that many bulbs beside it. False if broken.
  function numberRule(p, s, put) {
    const { walls, nb } = p;
    for (let k = 0; k < p.R * p.C; k++) {
      const w = walls[k];
      if (w < 0) continue;
      const cells = nb[k].filter((j) => walls[j] === WHITE);
      const bulbs = cells.filter((j) => s[j] === BULB).length;
      const open = cells.filter((j) => s[j] === UNKNOWN);
      if (bulbs > w || bulbs + open.length < w) return false;
      if (!open.length) continue;
      if (bulbs === w) put(open, NONE, 'full', k);
      else if (bulbs + open.length === w) put(open, BULB, 'needs', k);
    }
    return true;
  }

  // A dark cell with one place left for its light. Returns -1 (broken),
  // 1 (bulb set) or 0.
  function onlyRule(p, s, put) {
    const lit = Rules.litMap(p, s);
    for (let k = 0; k < p.R * p.C; k++) {
      if (p.walls[k] !== WHITE || lit[k]) continue;
      const opts = [k, ...p.sight[k]].filter((j) => s[j] === UNKNOWN);
      if (!opts.length) return -1;
      if (opts.length === 1) { put(opts, BULB, 'only', k); return 1; }
    }
    return 0;
  }

  // One round of forced moves. Returns -1 on contradiction, else the
  // number of cells set.
  function step(p, s, log) {
    const ctx = putter(s, log);
    if (!seenRule(p, s, ctx.put) || !numberRule(p, s, ctx.put)) return -1;
    if (onlyRule(p, s, ctx.put) < 0) return -1;
    return ctx.set;
  }

  function solve(p, stopAt = 2, maxNodes = 50000) {
    const N = p.R * p.C;
    const solutions = [];
    let nodes = 0;
    function rec(s) {
      if (solutions.length >= stopAt || ++nodes > maxNodes) return;
      for (;;) {
        const r = step(p, s);
        if (r < 0) return;
        if (r === 0) break;
      }
      let pick = -1;
      for (let k = 0; k < N; k++) if (p.walls[k] === WHITE && s[k] === UNKNOWN) { pick = k; break; }
      if (pick < 0) {
        if (Rules.isSolved(p, s)) solutions.push(Uint8Array.from(s));
        return;
      }
      for (const v of [BULB, NONE]) {
        const copy = Uint8Array.from(s);
        copy[pick] = v;
        rec(copy);
      }
    }
    rec(new Uint8Array(N));
    return { solutions, capped: nodes > maxNodes };
  }

  // Runs forced moves to the end. Returns false on contradiction.
  function settle(p, s) {
    for (;;) {
      const r = step(p, s);
      if (r < 0) return false;
      if (r === 0) return true;
    }
  }

  // Look-ahead: if a bulb at an open cell leads to a contradiction,
  // that cell has no bulb. Sets one cell and returns it, else -1.
  function lookahead(p, s, log) {
    for (let k = 0; k < p.R * p.C; k++) {
      if (p.walls[k] !== WHITE || s[k] !== UNKNOWN) continue;
      const t = Uint8Array.from(s);
      t[k] = BULB;
      if (!settle(p, t)) {
        s[k] = NONE;
        if (log) log.push({ cells: [k], v: NONE, why: 'trial', at: k });
        return k;
      }
    }
    return -1;
  }

  // Logic only (no guessing). Returns the state reached or null.
  function logicSolve(p) {
    const s = new Uint8Array(p.R * p.C);
    for (;;) {
      if (!settle(p, s)) return null;
      if (lookahead(p, s) < 0) return s;
    }
  }

  return { step, settle, lookahead, solve, logicSolve };
})();
