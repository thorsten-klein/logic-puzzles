// Yajisan-Sokoban. Move the grey squares across or down (some may stay).
// Squares never cross, pass or land on each other's tracks, but they may
// pass over clue cells. A clue (number and arrow) tells how many grey
// squares end up in its row or column in the arrow's direction. A clue
// with a square on top of it no longer counts.
// Built on the shared Moves engine. p.clue: 0 none, 10 * v + d + 1 with
// d 0 up, 1 down, 2 left, 3 right.

(() => {
  const ARROW = ['↑', '↓', '←', '→'];
  const STEP = [[-1, 0], [1, 0], [0, -1], [0, 1]];

  function count(p, on, k) {
    const d = (p.clue[k] % 10) - 1;
    let r = Math.floor(k / p.C) + STEP[d][0], c = (k % p.C) + STEP[d][1], n = 0;
    while (r >= 0 && c >= 0 && r < p.R && c < p.C) { n += on[r * p.C + c]; r += STEP[d][0]; c += STEP[d][1]; }
    return n;
  }

  function partial(p, ends, done) {
    if (!done) return true;
    const on = new Uint8Array(p.R * p.C);
    for (const e of ends) on[e] = 1;
    for (let k = 0; k < p.R * p.C; k++) {
      if (!p.clue[k] || on[k]) continue;
      if (count(p, on, k) !== Math.floor(p.clue[k] / 10)) return false;
    }
    return true;
  }

  // Hint rules from the clues. Only clues that no square can cover
  // surely count.
  function deduce(p, ways, api) {
    const N = p.R * p.C;
    const on = new Int32Array(N).fill(-1);
    const can = Array.from({ length: N }, () => []);
    ways.forEach((list, i) => {
      if (list.length === 1) on[list[0].end] = i;
      else for (const w of list) can[w.end].push(i);
    });
    const ctx = { p, api, on, can, name: (k) => PuzzleShell.cellName(k, p.C) };
    for (let k = 0; k < N; k++) {
      if (p.clue[k] && on[k] < 0 && !can[k].length && clueStep(ctx, k)) return true;
    }
    return false;
  }

  // The cells the clue at k looks at, in order.
  function rayOf(p, k, d) {
    const { R, C } = p, ray = [];
    for (let r = Math.floor(k / C) + STEP[d][0], c = (k % C) + STEP[d][1]; r >= 0 && c >= 0 && r < R && c < C; r += STEP[d][0], c += STEP[d][1]) ray.push(r * C + c);
    return ray;
  }

  // The rules of the clue at k: how many squares it sees now, and how
  // many it can still see. True when a step was made (or it broke).
  function clueStep(ctx, k) {
    const { p, api, on, can, name } = ctx;
    const n = Math.floor(p.clue[k] / 10), d = (p.clue[k] % 10) - 1;
    const ray = rayOf(p, k, d);
    const got = ray.filter((x) => on[x] >= 0).length;
    const maybe = ray.filter((x) => on[x] < 0 && can[x].length);
    const pieces = new Set(maybe.flatMap((x) => can[x]));
    const most = got + Math.min(maybe.length, pieces.size);
    const clue = `the clue ${n}${ARROW[d]} at ${name(k)}`;
    // These steps rest on every square that could reach the clue or its line.
    const deps = p.pieces.map((_, j) => j).filter((j) => Moves.options(p, j).some((o) => o.end === k || ray.includes(o.end)));
    const strikeAll = (list, test, why) => [...list].some((i) => api.strike(i, test, why, deps));
    if (got > n) return api.bad(`Now ${clue} sees too many squares.`);
    if (most < n) return api.bad(`Now ${clue} can not see ${n} squares.`);
    const squares = n === 1 ? 'square' : 'squares';
    if (got === n && strikeAll(pieces, (w) => maybe.includes(w.end), `${clue} already sees ${n} ${squares}.`)) return true;
    if (most !== n) return false;
    // Every open cell of the ray needs a square.
    if (maybe.length <= pieces.size) {
      const only = maybe.filter((x) => can[x].length === 1);
      const why = `${clue} needs a square on every cell that is left, and only this square can reach`;
      if (only.some((x) => api.strike(can[x][0], (w) => w.end !== x, `${why} ${name(x)}.`, deps))) return true;
    }
    // Every square that can reach the ray must end in it.
    return pieces.size <= maybe.length && strikeAll(pieces, (w) => !ray.includes(w.end), `${clue} needs every square that can reach its line.`);
  }

  // A straight free track of d cells from end; null if blocked.
  function freeTrack(n, used, end, d, [dr, dc]) {
    const r0 = Math.floor(end / n), c0 = end % n;
    const track = [];
    for (let i = 1; i <= d; i++) {
      const r = r0 + dr * i, c = c0 + dc * i;
      if (r < 0 || c < 0 || r >= n || c >= n || used[r * n + c]) return null;
      track.push(r * n + c);
    }
    return track;
  }

  // A piece that slides to `end` along a random free track; null if none.
  function placePiece(n, used, end) {
    for (let t = 0; t < 20; t++) {
      const d = Math.random() < 0.3 ? 0 : 1 + Math.floor(Math.random() * 3);
      const track = freeTrack(n, used, end, d, STEP[Math.floor(Math.random() * 4)]);
      if (!track) continue;
      track.forEach((x) => { used[x] = 1; });
      return { k: d ? track[d - 1] : end, num: -1 };
    }
    return null;
  }

  function placePieces(n, on, finals) {
    const used = Uint8Array.from(on);
    const pieces = [];
    for (const end of finals) {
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

  function dropClues(p, deadline) {
    const { clue } = p;
    for (const k of PuzzleShell.shuffle([...clue.keys()])) {
      if (!clue[k]) continue;
      const keep = clue[k];
      clue[k] = 0;
      if (!isUnique(p)) clue[k] = keep;
      if (Date.now() > deadline + 3000) break;
    }
  }

  function generate(n) {
    const deadline = Date.now() + 8000;
    while (Date.now() < deadline) {
      const N = n * n;
      const on = new Uint8Array(N);
      const finals = PuzzleShell.shuffle([...new Array(N).keys()]).slice(0, Math.round(N / 6));
      finals.forEach((k) => { on[k] = 1; });
      // Clues on free cells.
      const clue = new Int16Array(N);
      for (const k of new Array(N).keys()) {
        if (on[k]) continue;
        const d = Math.floor(Math.random() * 4);
        clue[k] = d + 1;
        clue[k] = 10 * count({ R: n, C: n, clue }, on, k) + d + 1;
      }
      const pieces = placePieces(n, on, finals);
      if (!pieces) continue;
      const p = { R: n, C: n, pieces, clue };
      if (!isUnique(p)) continue;
      dropClues(p, deadline);
      p.solution = Moves.solve(p, partial, 1).solutions[0];
      // At least one piece must move.
      if (p.solution.every((e, i) => e === pieces[i].k)) continue;
      return p;
    }
    return null;
  }

  Moves.startGame({
    id: 'yajisan-sokoban',
    name: 'Yajisan-Sokoban',
    rules: 'Move the grey squares across or down (some may stay). Squares never cross, pass or land on another ' +
      'square\'s track, but they may pass over clues. A clue tells how many grey squares end up in its row or column in ' +
      'the arrow\'s direction. A clue with a square on top of it no longer counts.',
    size: { min: 4, max: 6, def: 5 },
    solvedText: 'Every crate in its place — nicely done.',
    generate,
    encodeExtra: (p) => Array.from(p.clue).join(','),
    decodeExtra(p, x) {
      const clue = Int16Array.from(String(x).split(','), Number);
      if (clue.length !== p.R * p.C) throw new Error('Invalid clues');
      p.clue = clue;
    },
    partial,
    noun: 'square',
    deduce,
    dark: true,
    cellText: (p, k) => (p.clue[k] ? Math.floor(p.clue[k] / 10) + ARROW[(p.clue[k] % 10) - 1] + '︎' : ''),
    pieceText: () => '',
  });
})();
