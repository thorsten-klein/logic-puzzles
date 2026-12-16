// Hitori hints. Looks at the player's marks and lists simple forced
// moves, each with a short reason. Wrong marks come first.
// Exposes the global `Hint`.

const Hint = (() => {
  const { UNKNOWN, BLACK, WHITE, neighbours, peers, openConnected } = Rules;

  function cellName(k, n) {
    return `row ${Math.floor(k / n) + 1}, column ${(k % n) + 1}`;
  }

  // 1. Mistakes.
  function mistakes(p, state, out, seen) {
    const { n, solution } = p;
    for (let k = 0; k < n * n; k++) {
      const s = state[k];
      if (s === UNKNOWN || (s === BLACK) === (solution[k] === BLACK)) continue;
      out.push({ k, v: solution[k] === BLACK ? BLACK : WHITE, wrong: true,
        reason: `The cell at ${cellName(k, n)} is marked wrong.` });
      seen.add(k);
    }
  }

  // 2. Next to a shaded cell. 3. Twin of a white cell.
  function fromMarks(p, state, add) {
    const { n, nums } = p;
    for (let k = 0; k < n * n; k++) {
      if (state[k] !== BLACK) continue;
      for (const j of neighbours(k, n)) {
        add(j, WHITE, 'Shaded cells may not touch. This cell is next to a shaded cell, so it is white.');
      }
    }
    for (let k = 0; k < n * n; k++) {
      if (state[k] !== WHITE) continue;
      for (const j of peers(k, n)) {
        if (nums[j] === nums[k]) add(j, BLACK, `A white ${nums[k]} is already in this line. This ${nums[k]} must be shaded.`);
      }
    }
  }

  // 5. Pair: a a in a line shades every other a in that line.
  function pairShades(p, add, k, dr, dc) {
    const { n, nums } = p;
    const r = Math.floor(k / n), c = k % n;
    const r1 = r + dr, c1 = c + dc;
    if (r1 >= n || c1 >= n || nums[k] !== nums[r1 * n + c1]) return;
    for (let i = 0; i < n; i++) {
      const j = dr ? i * n + c : r * n + i;
      if (j !== k && j !== r1 * n + c1 && nums[j] === nums[k]) {
        add(j, BLACK, `Two ${nums[k]}s sit side by side here. One of them stays white, so this other ${nums[k]} must be shaded.`);
      }
    }
  }

  // 4. Sandwich: a X a in a line makes X white.
  function patterns(p, add) {
    const { n, nums } = p;
    for (let k = 0; k < n * n; k++) {
      const r = Math.floor(k / n), c = k % n;
      for (const [dr, dc] of [[0, 1], [1, 0]]) {
        const r2 = r + 2 * dr, c2 = c + 2 * dc;
        if (r2 < n && c2 < n && nums[k] === nums[r2 * n + c2]) {
          add((r + dr) * n + c + dc, WHITE,
            `This cell sits between two ${nums[k]}s. One of them is shaded, so this cell can not be shaded too.`);
        }
        pairShades(p, add, k, dr, dc);
      }
    }
  }

  // 6. Unique number. 7. Shading this cell would cut the white area.
  function staysWhite(p, state, add) {
    const { n, nums } = p;
    for (let k = 0; k < n * n; k++) {
      if (!peers(k, n).some((j) => state[j] !== BLACK && nums[j] === nums[k])) {
        add(k, WHITE, `This ${nums[k]} has no twin left in its row or column, so it stays white.`);
      }
    }
    for (let k = 0; k < n * n; k++) {
      if (state[k] === UNKNOWN && !openConnected(state, n, k)) {
        add(k, WHITE, 'Shading this cell would cut the white cells in two. So it stays white.');
      }
    }
  }

  // 8. Look-ahead: if one choice runs into a contradiction, the other is
  // forced. True if a step was found.
  function lookAhead(p, state, add) {
    const { n, nums } = p;
    const total = n * n;
    const nb = [], pr = [];
    for (let k = 0; k < total; k++) { nb.push(neighbours(k, n)); pr.push(peers(k, n)); }
    for (let k = 0; k < total; k++) {
      if (state[k] !== UNKNOWN) continue;
      for (const v of [BLACK, WHITE]) {
        const t = Uint8Array.from(state);
        t[k] = v;
        if (Solver.propagate(nums, n, t, nb, pr)) continue;
        add(k, v === BLACK ? WHITE : BLACK, v === BLACK
          ? 'Shading this cell leads to a dead end a few steps later. So it stays white.'
          : 'Leaving this cell white leads to a dead end a few steps later. So it is shaded.');
        return true;
      }
    }
    return false;
  }

  function findAll(p, state) {
    const { n, solution } = p;
    const out = [];
    const seen = new Set();
    const add = (k, v, reason) => {
      if (seen.has(k) || state[k] !== UNKNOWN) return;
      seen.add(k);
      out.push({ k, v, reason });
    };
    mistakes(p, state, out, seen);
    if (out.length) return out;
    fromMarks(p, state, add);
    patterns(p, add);
    staysWhite(p, state, add);
    if (out.length || lookAhead(p, state, add)) return out;
    // 9. Last resort: show one shaded cell of the answer.
    const k = solution.findIndex((v, i) => i < n * n && state[i] === UNKNOWN && v === BLACK);
    if (k >= 0) add(k, BLACK, 'No simple step is left. This cell is shaded.');
    return out;
  }

  return { findAll };
})();
