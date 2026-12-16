// Rectslider. Move the black cells across or down so that together they
// form rectangles of two or more cells. Rectangles never share a side. A
// number tells how many cells its black cell moves (0 = it stays); black
// cells without a number may move any distance or stay. Black cells never
// cross, pass or land on each other's tracks.
// Built on the shared Moves engine.

(() => {
  // Cells of the group around cell k, marked in seen.
  function groupAt(R, C, on, seen, k) {
    const cells = [k];
    seen[k] = 1;
    for (const cur of cells) {
      const r = Math.floor(cur / C), c = cur % C;
      for (const [a, b] of [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]]) {
        const j = a * C + b;
        if (a >= 0 && b >= 0 && a < R && b < C && on[j] && !seen[j]) { seen[j] = 1; cells.push(j); }
      }
    }
    return cells;
  }

  // True if the cells fill their bounding box.
  function isRect(cells, C) {
    const rs = cells.map((x) => Math.floor(x / C)), cs = cells.map((x) => x % C);
    return (Math.max(...rs) - Math.min(...rs) + 1) * (Math.max(...cs) - Math.min(...cs) + 1) === cells.length;
  }

  function partial(p, ends, done) {
    if (!done) return true;
    const { R, C } = p;
    const on = new Uint8Array(R * C);
    for (const e of ends) on[e] = 1;
    const seen = new Uint8Array(R * C);
    for (let k = 0; k < R * C; k++) {
      if (!on[k] || seen[k]) continue;
      const cells = groupAt(R, C, on, seen, k);
      if (cells.length < 2 || !isRect(cells, C)) return false;
    }
    return true;
  }

  // Side neighbours of k on an R x C board.
  function sideNbs(R, C, k) {
    const r = Math.floor(k / C), c = k % C, out = [];
    if (r > 0) out.push(k - C);
    if (r < R - 1) out.push(k + C);
    if (c > 0) out.push(k - 1);
    if (c < C - 1) out.push(k + 1);
    return out;
  }

  // 2×2 squares around k: [the two side cells, the diagonal cell].
  function squaresAt(R, C, k) {
    const r = Math.floor(k / C), c = k % C, out = [];
    for (const [dr, dc] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) {
      const r2 = r + dr, c2 = c + dc;
      if (r2 < 0 || c2 < 0 || r2 >= R || c2 >= C) continue;
      out.push([r2 * C + c, r * C + c2, r2 * C + c2]);
    }
    return out;
  }

  // Hint rules: black cells form rectangles of two or more cells.
  function deduce(p, ways, api) {
    const { R, C } = p;
    const N = R * C;
    // on[k]: a black cell surely ends here. can[k]: pieces that may.
    const on = new Int32Array(N).fill(-1);
    const can = Array.from({ length: N }, () => []);
    ways.forEach((list, i) => {
      if (list.length === 1) on[list[0].end] = i;
      else for (const w of list) can[w.end].push(i);
    });
    const ctx = {
      p, ways, api, on, can, N,
      name: (k) => PuzzleShell.cellName(k, C),
      nbs: (k) => sideNbs(R, C, k),
      squares: (k) => squaresAt(R, C, k),
      // May cell k be black, not counting piece i?
      mayBe: (k, i) => (on[k] >= 0 && on[k] !== i) || can[k].some((j) => j !== i),
      // Pieces (but i) that could end on one of `cells` at the start: a
      // reason about those cells rests on them.
      near: (cells, i) => p.pieces.map((_, j) => j).filter((j) => j !== i && Moves.options(p, j).some((o) => cells.includes(o.end))),
    };
    for (let k = 0; k < N; k++) {
      const r = on[k] >= 0 && sureCellStep(ctx, k);
      if (r) return r;
    }
    return ways.some((list, i) => list.length > 1 && wayStep(ctx, i));
  }

  // Rules at a black cell k that is sure to stay: it may not be alone or
  // in an L shape; with one neighbour left, the only piece that can end
  // there must. Returns api's result, or false.
  function sureCellStep(ctx, k) {
    const { on, can, api, name, nbs, mayBe } = ctx;
    const i = on[k];
    const open = nbs(k).filter((j) => mayBe(j, i));
    if (!open.length) return api.bad(`Now the black cell at ${name(k)} stays alone, but blocks have two or more cells.`);
    for (const [a, b, d] of ctx.squares(k)) {
      const black = [a, b, d].filter((x) => on[x] >= 0);
      if (black.length !== 2) continue;
      if (!black.includes(d) && !mayBe(d, -1)) return api.bad(`Now ${name(k)}, ${name(a)} and ${name(b)} make an L shape, and ${name(d)} can not be black to make it a block.`);
      const x = [a, b].find((y) => on[y] < 0);
      if (black.includes(d) && !mayBe(x, -1)) return api.bad(`Now ${name(k)}, ${name(d)} and ${name(black.find((y) => y !== d))} make an L shape, and ${name(x)} can not be black to make it a block.`);
    }
    if (open.length !== 1 || on[open[0]] >= 0) return false;
    const who = can[open[0]].filter((j) => j !== i);
    return who.length === 1 && api.strike(who[0], (w) => w.end !== open[0], `the black cell at ${name(k)} needs a black neighbour, and only ${name(open[0])} is left for it.`, [i, ...ctx.near(nbs(k), who[0])]);
  }

  // A way of piece i that leaves its own black cell alone, or makes an
  // L shape, goes.
  function wayStep(ctx, i) {
    const { on, api, nbs, mayBe } = ctx;
    const around = (test, cellsOf) => ctx.near(ctx.ways[i].filter(test).flatMap((w) => cellsOf(w.end)), i);
    const lonely = (w) => !nbs(w.end).some((j) => mayBe(j, i));
    if (api.strike(i, lonely, 'a black cell there would stay alone.', around(lonely, nbs))) return true;
    const ell = (w) => ctx.squares(w.end).some(([a, b, d]) => {
      const black = [a, b, d].filter((x) => on[x] >= 0 && on[x] !== i);
      if (black.length !== 2) return false;
      const x = [a, b, d].find((y) => !black.includes(y));
      return !mayBe(x, i);
    });
    return api.strike(i, ell, 'it would make an L shape with two black cells that can not become a block.', around(ell, (e) => ctx.squares(e).flat()));
  }

  // True if an h x w rectangle at (r0, c0) touches no other on a side.
  function rectFree(on, n, r0, c0, h, w) {
    for (let r = Math.max(0, r0 - 1); r <= Math.min(n - 1, r0 + h); r++) {
      for (let c = Math.max(0, c0 - 1); c <= Math.min(n - 1, c0 + w); c++) {
        const corner = (r === r0 - 1 || r === r0 + h) && (c === c0 - 1 || c === c0 + w);
        if (!corner && on[r * n + c]) return false;
      }
    }
    return true;
  }

  // Rectangles that never share a side.
  function placeRects(n) {
    const N = n * n;
    const on = new Uint8Array(N);
    for (let t = 0; t < 30; t++) {
      const h = 1 + Math.floor(Math.random() * 2), w = 1 + Math.floor(Math.random() * 3);
      if (h * w < 2) continue;
      const r0 = Math.floor(Math.random() * (n - h + 1)), c0 = Math.floor(Math.random() * (n - w + 1));
      if (!rectFree(on, n, r0, c0, h, w)) continue;
      for (let r = r0; r < r0 + h; r++) for (let c = c0; c < c0 + w; c++) on[r * n + c] = 1;
      if (on.reduce((a, b) => a + b, 0) > N / 5) break;
    }
    return on;
  }

  // A straight free track of d cells from end; null if blocked.
  function freeTrack(n, used, end, d, dr, dc) {
    const r0 = Math.floor(end / n), c0 = end % n;
    const track = [];
    for (let i = 1; i <= d; i++) {
      const r = r0 + dr * i, c = c0 + dc * i;
      if (r < 0 || c < 0 || r >= n || c >= n || used[r * n + c]) return null;
      track.push(r * n + c);
    }
    return track;
  }

  // A piece that moves from end along a random free track; null if none.
  function placePiece(n, used, end) {
    for (let t = 0; t < 20; t++) {
      const d = Math.random() < 0.3 ? 0 : 1 + Math.floor(Math.random() * 3);
      const [dr, dc] = [[-1, 0], [1, 0], [0, -1], [0, 1]][Math.floor(Math.random() * 4)];
      const track = freeTrack(n, used, end, d, dr, dc);
      if (!track) continue;
      track.forEach((x) => { used[x] = 1; });
      return { k: d ? track[d - 1] : end, num: d };
    }
    return null;
  }

  function placePieces(n, on, ends) {
    const used = Uint8Array.from(on);
    const pieces = [];
    for (const end of PuzzleShell.shuffle(ends)) {
      const piece = placePiece(n, used, end);
      if (!piece) return null;
      pieces.push(piece);
    }
    return pieces;
  }

  function isUnique(p) {
    const r = Moves.solve(p, partial, 2, 30000);
    return r.solutions.length === 1 && !r.capped;
  }

  // Hide the numbers that the answer does not need.
  function hideNumbers(p, deadline) {
    const { pieces } = p;
    for (const i of PuzzleShell.shuffle([...pieces.keys()])) {
      const keep = pieces[i].num;
      pieces[i].num = -1;
      if (!isUnique(p)) pieces[i].num = keep;
      if (Date.now() > deadline + 3000) break;
    }
  }

  function generate(n) {
    const deadline = Date.now() + 8000;
    while (Date.now() < deadline) {
      const N = n * n;
      const on = placeRects(n);
      const ends = [...new Array(N).keys()].filter((k) => on[k]);
      if (ends.length < 4) continue;
      const pieces = placePieces(n, on, ends);
      if (!pieces) continue;
      const p = { R: n, C: n, pieces };
      if (!isUnique(p)) continue;
      hideNumbers(p, deadline);
      p.solution = Moves.solve(p, partial, 1).solutions[0];
      // At least one piece must move.
      if (p.solution.every((e, i) => e === pieces[i].k)) continue;
      return p;
    }
    return null;
  }

  Moves.startGame({
    id: 'rectslider',
    name: 'Rectslider',
    rules: 'Move the black cells across or down so that together they form rectangles of two or more cells. Rectangles ' +
      'never share a side. A number tells how many cells its black cell moves (0 means it stays); black cells without a ' +
      'number may move any distance or stay. Black cells never cross, pass or land on another one\'s track.',
    size: { min: 4, max: 7, def: 5 },
    solvedText: 'Every block in shape — nicely done.',
    generate,
    partial,
    noun: 'black cell',
    deduce,
    dark: true,
    pieceText: (p, i) => (p.pieces[i].num >= 0 ? String(p.pieces[i].num) : ''),
  });
})();
