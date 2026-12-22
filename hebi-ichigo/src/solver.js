// Hebi-Ichigo solver and board maker. Shared by the page and the tests.
// Board: n x n. black[k] = 1 for a black cell; a black cell may hold a
// clue: an arrow dir[k] (0 up, 1 down, 2 left, 3 right) and a number
// num[k] (the first snake number in that direction, 0 = none), else
// dir[k] = -1. given[k]: a given snake number, else 0.
// Answer: per cell 0 (no snake) or 1..5.

const Hebi = (() => {
  const DR = [-1, 1, 0, 0], DC = [0, 0, -1, 1];

  // Cells from k (not k) in direction d until a black cell or the edge.
  function ray(p, k, d) {
    const { n, black } = p, out = [];
    let r = Math.floor(k / n) + DR[d], c = (k % n) + DC[d];
    while (r >= 0 && c >= 0 && r < n && c < n && !black[r * n + c]) { out.push(r * n + c); r += DR[d]; c += DC[d]; }
    return out;
  }

  // Direction from cell a to its side neighbour b.
  function dirTo(n, a, b) {
    if (b === a - n) return 0;
    if (b === a + n) return 1;
    return b === a - 1 ? 2 : 3;
  }

  // Every snake that fits: five white cells in a row by sides, head
  // first. Grouped by their first cell in reading order.
  function placements(p) {
    const { n, black } = p, N = n * n, out = [];
    const path = [];
    const walk = (k) => {
      path.push(k);
      if (path.length === 5) out.push(Int16Array.from(path));
      else for (const j of PuzzleShell.sides(n, n, k)) if (!black[j] && !path.includes(j)) walk(j);
      path.pop();
    };
    for (let k = 0; k < N; k++) if (!black[k]) walk(k);
    return out;
  }

  // A snake fits the given numbers: its cells hold them, and it does not
  // cover a given cell with another number.
  const fitsGiven = (p, cells) => cells.every((k, i) => !p.given[k] || p.given[k] === i + 1);

  // Clue check on a partial board (val: -1 open, 0 empty, 1..5).
  // A clue fails when its first number is wrong, or when its ray is all
  // empty but the number is not 0.
  function cluesOk(p, val, rays) {
    for (const [k, cells] of rays) {
      const want = p.num[k];
      let seen = 0;
      for (const j of cells) {
        if (val[j] < 0) { seen = -1; break; }
        if (val[j] > 0) { seen = val[j]; break; }
      }
      if (seen >= 0 && seen !== want) return false;
    }
    return true;
  }

  const clueRays = (p) => {
    const out = [];
    for (let k = 0; k < p.n * p.n; k++) if (p.black[k] && p.dir[k] >= 0) out.push([k, ray(p, k, p.dir[k])]);
    return out;
  };

  // Counts answers (up to stopAt). Returns { solutions, capped }.
  function solve(p, stopAt = 2, maxNodes = 300000) {
    const { n, black, given } = p, N = n * n;
    const val = new Int8Array(N).fill(-1);
    for (let k = 0; k < N; k++) if (black[k]) val[k] = 0;
    const byMin = Array.from({ length: N }, () => []);
    for (const cells of placements(p)) {
      if (fitsGiven(p, cells)) byMin[Math.min(...cells)].push(cells);
    }
    const rays = clueRays(p);
    const solutions = [];
    let nodes = 0;
    const changed = [];
    // Sets open cell j to v (logged for undo). False if it can not be.
    const set = (j, v) => {
      if (val[j] >= 0) return val[j] === v || (v === 0 && val[j] === 0);
      if (v === 0 && given[j]) return false;
      val[j] = v;
      changed.push(j);
      return true;
    };
    const undo = (mark) => { while (changed.length > mark) val[changed.pop()] = -1; };
    // Puts a snake: its cells, empty cells around it, and empty cells in
    // front of its head.
    const place = (cells) => {
      if (!cells.every((k) => val[k] < 0)) return false;
      cells.forEach((k, i) => { val[k] = i + 1; changed.push(k); });
      for (const k of cells) {
        for (const j of PuzzleShell.sides(n, n, k)) if (!cells.includes(j) && !set(j, 0)) return false;
      }
      return ray(p, cells[0], dirTo(n, cells[1], cells[0])).every((j) => set(j, 0));
    };
    const rec = () => {
      if (solutions.length >= stopAt || ++nodes > maxNodes) return;
      const k = val.indexOf(-1);
      if (k < 0) { solutions.push(Int8Array.from(val)); return; }
      const mark = changed.length;
      if (set(k, 0) && cluesOk(p, val, rays)) rec();
      undo(mark);
      for (const cells of byMin[k]) {
        if (place(cells) && cluesOk(p, val, rays)) rec();
        undo(mark);
      }
    };
    rec();
    return { solutions, capped: nodes > maxNodes };
  }

  // The snake with its head at k (1 to 5 in a row), or null.
  function snakeFrom(n, sol, k) {
    const cells = [k];
    for (let v = 2; v <= 5; v++) {
      const next = PuzzleShell.sides(n, n, cells.at(-1)).filter((j) => sol[j] === v);
      if (next.length !== 1) return null;
      cells.push(next[0]);
    }
    return cells;
  }

  // The snake from head k keeps its rules: it touches no other number
  // and no number lies in front of its head.
  function snakeOk(p, sol, cells) {
    const { n } = p;
    if (cells.some((j) => PuzzleShell.sides(n, n, j).some((i) => sol[i] && !cells.includes(i)))) return false;
    return !ray(p, cells[0], dirTo(n, cells[1], cells[0])).some((j) => sol[j]);
  }

  // True if the answer keeps every rule (used by the tests and makers).
  function valid(p, sol) {
    const N = p.n * p.n;
    const seen = new Uint8Array(N);
    for (let k = 0; k < N; k++) {
      if (sol[k] !== 1) continue;
      const cells = snakeFrom(p.n, sol, k);
      if (!cells || !snakeOk(p, sol, cells)) return false;
      for (const j of cells) seen[j] = 1;
    }
    if (sol.some((v, k) => v && !seen[k])) return false;
    return cluesOk(p, Int8Array.from(sol), clueRays(p));
  }

  return { ray, dirTo, placements, solve, valid, clueRays, cluesOk, DR, DC };
})();
