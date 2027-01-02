// Rimotoejji. Draw one loop along the grid lines through every dot. All
// arrows and crosses are inside the loop. An arrow points the way with
// the longest straight run of inside cells from its cell (up to the
// loop). A cross has two or more ways that tie for the longest run.
// Built on the shared Loop engine: the dots are its cells, so a dot grid
// of N × N holds (N-1) × (N-1) squares ("faces") with the clues.
// Clue per face: 0 none, 1..4 arrow up, down, left, right, 5 cross.

(() => {
  const { UNKNOWN, LINE } = Loop;
  const UP = 1, DOWN = 2, LEFT = 3, RIGHT = 4, TIE = 5;
  const STEP = [[-1, 0], [1, 0], [0, -1], [0, 1]];
  const ARROW = { [UP]: '↑', [DOWN]: '↓', [LEFT]: '←', [RIGHT]: '→', [TIE]: '×' };

  // Edges between dots (Loop.grid layout on N × N dots).
  const hEdge = (N, r, c) => r * (N - 1) + c; // dot (r, c) - (r, c+1)
  const vEdge = (N, r, c) => N * (N - 1) + r * N + c; // dot (r, c) - (r+1, c)

  // The side of face (i, j) in direction d: the edge between dots.
  function side(N, i, j, d) {
    if (d === 0) return hEdge(N, i, j);
    if (d === 1) return hEdge(N, i + 1, j);
    if (d === 2) return vEdge(N, i, j);
    return vEdge(N, i, j + 1);
  }

  // Straight run from face (i, j) in direction d: faces passed before a
  // loop line. { low, high }: low counts faces up to the first unknown
  // side, high up to the first line (or the border).
  function run(N, s, i, j, d) {
    const M = N - 1;
    let low = 0, high = 0, sure = true;
    for (let y = i, x = j; ;) {
      const e = side(N, y, x, d);
      y += STEP[d][0]; x += STEP[d][1];
      if (y < 0 || x < 0 || y >= M || x >= M || s[e] === LINE) return { low, high };
      if (s[e] === UNKNOWN) sure = false;
      high++;
      if (sure) low++;
    }
  }

  // Inside test by the sides above face (i, j): odd lines = inside.
  // null while a side is unknown.
  function inside(N, s, i, j) {
    let lines = 0;
    for (let y = i; y >= 0; y--) {
      const v = s[hEdge(N, y, j)];
      if (v === UNKNOWN) return null;
      if (v === LINE) lines++;
    }
    return lines % 2 === 1;
  }

  // False if the clue at face (i, j) can no longer hold.
  function clueOk(N, s, i, j, clue) {
    if (inside(N, s, i, j) === false) return false;
    const runs = [0, 1, 2, 3].map((d) => run(N, s, i, j, d));
    if (clue !== TIE) {
      const d = clue - 1;
      return runs.every((r, o) => o === d || runs[d].high > r.low);
    }
    // A tie needs two ways that can reach the same longest run.
    const best = Math.max(...runs.map((r) => r.low));
    return runs.filter((r) => r.high >= best).length >= 2;
  }

  function model(p) {
    const N = p.n, g = Loop.grid(N, N);
    const must = new Uint8Array(N * N).fill(1);
    const clues = [...p.clue.keys()].filter((f) => p.clue[f]);
    const M = N - 1;
    // Only contradictions: the search and the look-ahead find the rest.
    const rule = (s, log) => {
      const bad = clues.find((f) => !clueOk(N, s, Math.floor(f / M), f % M, p.clue[f]));
      return bad === undefined ? 0 : Loop.broken(log, `the clue in row ${Math.floor(bad / M) + 1}, column ${(bad % M) + 1} can no longer be right`);
    };
    return { g, must, rule };
  }

  // Clues of an answer for face f: its arrow or cross, or 0 when the
  // face is outside or its longest run is not clear... (a tie gives 5).
  function clueOf(N, s, f) {
    const M = N - 1, i = Math.floor(f / M), j = f % M;
    if (!inside(N, s, i, j)) return 0;
    const lens = [0, 1, 2, 3].map((d) => run(N, s, i, j, d).low);
    const best = Math.max(...lens), ways = lens.filter((x) => x === best).length;
    return ways > 1 ? TIE : lens.indexOf(best) + 1;
  }

  // Null when it takes too long.
  function generate(half) {
    const N = 2 * half, M = N - 1;
    let found = null;
    for (const stop = Date.now() + 30000; !found && Date.now() < stop;) {
      const sol = Loop.randomTour(N);
      const all = Array.from({ length: M * M }, (_, f) => clueOf(N, sol, f));
      const p = { n: N, R: N, C: N, clue: new Uint8Array(M * M), solution: sol };
      if (makeUnique(p, all)) found = p;
    }
    return found;
  }

  // True if the engine's hint logic alone finds the whole loop.
  const byLogic = (p) => Loop.solvedBy(Loop.logicSolve(model(p)));

  // Adds clues until the hint logic finds the loop: where another loop
  // differs, else anywhere. Then drops clues that are not needed.
  function makeUnique(p, all) {
    const N = p.n;
    while (!byLogic(p)) {
      const r = Loop.solve(model(p), 2, 20000);
      if (r.capped) return false;
      const alt = r.solutions.find((x) => x.some((v, e) => (v === LINE) !== (p.solution[e] === LINE)));
      let spots = [...all.keys()].filter((f) => all[f] && !p.clue[f]);
      if (alt) spots = spots.filter((f) => clueOf(N, alt, f) !== all[f]);
      if (!spots.length) return false;
      const f = spots[Math.floor(Math.random() * spots.length)];
      p.clue[f] = all[f];
    }
    for (const f of PuzzleShell.shuffle([...p.clue.keys()])) {
      if (!p.clue[f]) continue;
      const v = p.clue[f];
      p.clue[f] = 0;
      if (!byLogic(p)) p.clue[f] = v;
    }
    PuzzleShell.addClues(p.clue, all);
    return true;
  }

  // Draws the dots, and the clue of the face below and right of a dot.
  function drawCell(p) {
    const N = p.n, M = N - 1, NS = 'http://www.w3.org/2000/svg';
    return (svg, k, x, y, s) => {
      const c = document.createElementNS(NS, 'circle');
      for (const [a, v] of Object.entries({ cx: x, cy: y, r: Math.max(2.5, s * 0.07), class: 'lp-dot' })) c.setAttribute(a, v);
      svg.appendChild(c);
      const r = Math.floor(k / N), col = k % N;
      if (r >= M || col >= M || !p.clue[r * M + col]) return;
      const t = document.createElementNS(NS, 'text');
      for (const [a, v] of Object.entries({ x: x + s / 2, y: y + s / 2 + s * 0.24, 'text-anchor': 'middle', 'font-size': s * 0.7, class: 'rm-clue' })) t.setAttribute(a, v);
      t.textContent = ARROW[p.clue[r * M + col]];
      svg.appendChild(t);
    };
  }

  Loop.startGame({
    id: 'rimotoejji',
    name: 'Rimotoejji',
    rules: 'Draw one closed loop along the grid lines that visits every dot exactly once. All arrows and crosses are inside ' +
      'the loop. An arrow points the way with the longest straight run of inside squares from its square, up to the loop. ' +
      'At a cross, two or more ways tie for the longest run.',
    size: { min: 2, max: 4, def: 3, text: (h) => `${2 * h}×${2 * h}` },
    solvedText: 'Every edge seen from afar — nicely done.',
    generate,
    encode: (p) => ({ n: p.n, c: Array.from(p.clue).join('') }),
    decode(d) {
      const n = d?.n;
      if (!Number.isInteger(n) || n < 2 || n > 16 || n % 2) throw new Error('Invalid board size');
      const c = String(d.c);
      if (c.length !== (n - 1) * (n - 1) || !/^[0-5]*$/.test(c)) throw new Error('Invalid clues');
      return { n, R: n, C: n, clue: Uint8Array.from(c, Number) };
    },
    model,
    drawCell,
  });
})();
