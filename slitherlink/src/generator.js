// Slitherlink generator. Grows a random blob of "inside" cells with no
// holes, takes its border as the loop, writes every clue, then removes
// clues one by one while the solver still finds a unique solution.
// Exposes the global `Generator`.

const Generator = (() => {
  const shuffle = PuzzleShell.shuffle;
  const DIRS = [[-1, 0], [1, 0], [0, -1], [0, 1]];

  // Outside cells must all reach the border (no holes).
  function outsideOk(R, C, color) {
    const N = R * C;
    const seen = new Uint8Array(N);
    const onEdge = (k) => k < C || k >= N - C || k % C === 0 || k % C === C - 1;
    const stack = [...color.keys()].filter((k) => !color[k] && onEdge(k));
    for (const k of stack) seen[k] = 1;
    while (stack.length) {
      for (const nk of PuzzleShell.sides(R, C, stack.pop())) {
        if (!seen[nk] && !color[nk]) { seen[nk] = 1; stack.push(nk); }
      }
    }
    return color.every((v, k) => v || seen[k]);
  }

  function hasChecker(R, C, color) {
    const get = (r, c) => (r < 0 || c < 0 || r >= R || c >= C ? 0 : color[r * C + c]);
    for (let r = 0; r <= R; r++) for (let c = 0; c <= C; c++) {
      const tl = get(r - 1, c - 1), tr = get(r - 1, c), bl = get(r, c - 1), br = get(r, c);
      if (tl === br && tr === bl && tl !== tr) return true;
    }
    return false;
  }

  function growBlob(R, C) {
    const N = R * C;
    const color = new Int8Array(N);
    const target = Math.round(N * (0.45 + Math.random() * 0.15));
    color[Math.floor(Math.random() * N)] = 1;
    let size = 1, fails = 0;
    while (size < target && fails < N * 20) {
      const cand = [];
      for (let k = 0; k < N; k++) {
        if (color[k]) continue;
        const r = Math.floor(k / C), c = k % C;
        if (DIRS.some(([dr, dc]) => {
          const nr = r + dr, nc = c + dc;
          return nr >= 0 && nc >= 0 && nr < R && nc < C && color[nr * C + nc];
        })) cand.push(k);
      }
      const k = cand[Math.floor(Math.random() * cand.length)];
      color[k] = 1;
      if (!outsideOk(R, C, color) || hasChecker(R, C, color)) { color[k] = 0; fails++; continue; }
      size++;
    }
    return color;
  }

  // Walks the hints. Where one is too hard, a removed clue next to the
  // hinted edge comes back. Then every hint is a step a person can follow.
  function makeHumane(p, full) {
    const { R, C, clues } = p;
    const s = new Uint8Array(Rules.edgeCount(R, C));
    for (let guard = 0; guard < 4 * s.length; guard++) {
      const h = Hint.findAll(p, s)[0];
      if (!h) return;
      const e = h.edges[0];
      if (!PuzzleShell.tooHard(h)) {
        for (const x of h.edges) s[x] = h.v;
        continue;
      }
      const near = beside(R, C, e).filter((k) => clues[k] < 0);
      const back = near.length ? near : [...clues.keys()].filter((k) => clues[k] < 0);
      if (!back.length) {
        for (const x of h.edges) s[x] = h.v;
        continue;
      }
      const k = back[Math.floor(Math.random() * back.length)];
      clues[k] = full[k];
    }
  }

  // The cells on both sides of edge e.
  function beside(R, C, e) {
    if (e < (R + 1) * C) {
      const r = Math.floor(e / C), c = e % C;
      return [r - 1, r].filter((x) => x >= 0 && x < R).map((x) => x * C + c);
    }
    const k = e - (R + 1) * C, r = Math.floor(k / (C + 1)), c = k % (C + 1);
    return [c - 1, c].filter((x) => x >= 0 && x < C).map((x) => r * C + x);
  }

  // Removes clues in random order while the answer stays unique. Out of
  // time: the other clues stay.
  function thinClues(clues, unique, deadline) {
    for (const k of shuffle([...clues.keys()])) {
      if (Date.now() > deadline) return;
      const keep = clues[k];
      clues[k] = -1;
      if (!unique()) clues[k] = keep;
    }
  }

  function generate(n) {
    const R = n, C = n;
    const deadline = PuzzleShell.makeUntil(6000);
    while (Date.now() < deadline) {
      const color = growBlob(R, C);
      const lines = Rules.edgesFromColors(R, C, color);
      const clues = new Int8Array(R * C);
      for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
        clues[r * C + c] = Rules.cellEdges(R, C, r, c).filter((e) => lines[e]).length;
      }
      const p = { R, C, clues, solution: lines };
      // Rule steps and tries must solve it (no search).
      const unique = () => Binary.isUnique(Hint.model(p), Binary.lastResort(deadline));
      if (!unique()) continue;
      const full = clues.slice();
      thinClues(clues, unique, deadline);
      makeHumane(p, full);
      PuzzleShell.addClues(clues, full);
      return p;
    }
    return null;
  }

  return { generate };
})();
