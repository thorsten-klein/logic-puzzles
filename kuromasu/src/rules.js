// Kuromasu rules as a Binary model. Exposes the global `Rules`.
//
// Puzzle: { n, clues (Int8Array, 0 = none) }. YES = shaded cell.
// Rules: numbered cells stay white. A number counts the white cells it
// sees in its row and column, itself included, up to the first shaded
// cell. Shaded cells must never touch by a side. White cells are connected.

const Rules = (() => {
  const { UNKNOWN, YES, NO } = Binary;
  const DIRS = [[-1, 0], [1, 0], [0, -1], [0, 1]];

  // True if all non-shaded cells form one connected area.
  function openConnected(n, s) {
    return Binary.openConnected(n, n, s);
  }

  // Cells in one direction from k, nearest first.
  function ray(n, k, [dr, dc]) {
    const out = [];
    let r = Math.floor(k / n) + dr, c = (k % n) + dc;
    while (r >= 0 && c >= 0 && r < n && c < n) { out.push(r * n + c); r += dr; c += dc; }
    return out;
  }

  // Clue k with value v, looking along ray d. Returns cells set.
  function rayStep(s, log, k, v, view) {
    const { dirs, white, open, min, max } = view;
    for (let d = 0; d < 4; d++) {
      const cells = dirs[d];
      // Must see at least `need` cells this way.
      const need = v - (max - open[d]);
      const forced = cells.slice(0, Math.max(0, need)).filter((j) => s[j] === UNKNOWN);
      if (forced.length) {
        for (const j of forced) s[j] = NO;
        if (log) log.push({ cells: forced, v: NO, at: k,
          reason: `This ${v} can not see enough cells in the other directions. These cells must be white.` });
        return forced.length;
      }
      // Sees the most it may this way: the next cell is shaded.
      const next = cells[white[d]];
      if (white[d] !== v - (min - white[d]) || next === undefined || s[next] !== UNKNOWN) continue;
      s[next] = YES;
      if (log) log.push({ cells: [next], v: YES, at: k,
        reason: `This ${v} already sees enough cells this way. The next cell must be shaded to stop the view.` });
      return 1;
    }
    return 0;
  }

  function model(p) {
    const { n, clues } = p;
    const N = n * n;
    const cons = [];
    const rays = [];
    for (let k = 0; k < N; k++) {
      if (clues[k]) {
        cons.push({ cells: [k], min: 0, max: 0, why: () => 'Numbered cells are always white.' });
        rays.push([k, DIRS.map((d) => ray(n, k, d))]);
      }
      const r = Math.floor(k / n), c = k % n;
      if (c < n - 1) cons.push({ cells: [k, k + 1], min: 0, max: 1, why: () => 'Shaded cells may not touch by a side.' });
      if (r < n - 1) cons.push({ cells: [k, k + n], min: 0, max: 1, why: () => 'Shaded cells may not touch by a side.' });
    }

    // Cells seen from the start of each ray: up to the first non-white
    // cell (white) and up to the first shaded cell (open).
    const runLength = (cells, ok) => { const i = cells.findIndex((j) => !ok(j)); return i < 0 ? cells.length : i; };
    function propagate(s, log) {
      for (const [k, dirs] of rays) {
        const v = clues[k];
        const white = dirs.map((cells) => runLength(cells, (j) => s[j] === NO));
        const open = dirs.map((cells) => runLength(cells, (j) => s[j] !== YES));
        const min = 1 + white.reduce((a, b) => a + b, 0);
        const max = 1 + open.reduce((a, b) => a + b, 0);
        if (min > v || max < v) return Binary.failStep(min > v ? `the ${v} at @ sees too many cells` : `the ${v} at @ can not see enough cells`, k);
        const set = rayStep(s, log, k, v, { dirs, white, open, min, max });
        if (set) return set;
      }
      return 0;
    }

    return { N, cons, propagate, check: (s) => openConnected(n, s) };
  }

  function isSolved(p, s) {
    // Clue cells are always white; the player can not shade them.
    const t = Uint8Array.from(s, (v, k) => (v === YES && !p.clues[k] ? YES : NO));
    const m = model(p);
    if (!m.cons.every((con) => con.cells.filter((j) => t[j] === YES).length <= con.max)) return false;
    if (m.propagate(t) < 0) return false;
    return openConnected(p.n, t);
  }

  return { model, isSolved, openConnected, ray };
})();
