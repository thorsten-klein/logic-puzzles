// Hitori solver: constraint propagation plus backtracking.
// Counts solutions up to `stopAt`. Exposes the global `Solver`.

const Solver = (() => {
  const { UNKNOWN, BLACK, WHITE, neighbours, peers, openConnected } = Rules;

  // Applies forced moves until nothing changes.
  // Returns false on a contradiction.
  // An open twin: a cell in k's lines with the same number, not shaded.
  const hasOpenTwin = (nums, state, pr, k) => pr[k].some((j) => state[j] !== BLACK && nums[j] === nums[k]);

  // One step at cell k. Returns null on a contradiction, else whether
  // something changed.
  // A shaded cell: its neighbours are white. Null on a contradiction.
  function fromBlack(nums, state, nb, pr, k) {
    let changed = false;
    for (const j of nb[k]) {
      if (state[j] === BLACK) return null;
      if (state[j] === UNKNOWN) { state[j] = WHITE; changed = true; }
    }
    // A shaded number must repeat a possible white cell.
    return hasOpenTwin(nums, state, pr, k) ? changed : null;
  }

  // A white cell: its twins are shaded. Null on a contradiction.
  function fromWhite(nums, state, pr, k) {
    let changed = false;
    for (const j of pr[k]) {
      if (nums[j] !== nums[k]) continue;
      if (state[j] === WHITE) return null;
      if (state[j] === UNKNOWN) { state[j] = BLACK; changed = true; }
    }
    return changed;
  }

  function stepAt(nums, state, nb, pr, k) {
    if (state[k] === BLACK) return fromBlack(nums, state, nb, pr, k);
    if (state[k] === WHITE) return fromWhite(nums, state, pr, k);
    // Unknown: white if its number has no open twin in its lines.
    if (hasOpenTwin(nums, state, pr, k)) return false;
    state[k] = WHITE;
    return true;
  }

  function propagate(nums, n, state, nb, pr) {
    const total = n * n;
    let changed = true;
    while (changed) {
      changed = false;
      for (let k = 0; k < total; k++) {
        const r = stepAt(nums, state, nb, pr, k);
        if (r === null) return false;
        if (r) changed = true;
      }
      if (!openConnected(state, n)) return false;
    }
    return true;
  }

  function solve(nums, n, stopAt = 2, start = null) {
    const total = n * n;
    const nb = [], pr = [];
    for (let k = 0; k < total; k++) { nb.push(neighbours(k, n)); pr.push(peers(k, n)); }
    const solutions = [];
    let nodes = 0;

    function rec(s) {
      if (solutions.length >= stopAt || ++nodes > 200000) return;
      if (!propagate(nums, n, s, nb, pr)) return;
      let pick = -1;
      for (let k = 0; k < total; k++) if (s[k] === UNKNOWN) { pick = k; break; }
      if (pick < 0) { solutions.push(Uint8Array.from(s)); return; }
      for (const v of [BLACK, WHITE]) {
        const copy = Uint8Array.from(s);
        copy[pick] = v;
        rec(copy);
      }
    }

    rec(start ? Uint8Array.from(start) : new Uint8Array(total));
    return { solutions, capped: nodes > 200000 };
  }

  return { solve, propagate };
})();
