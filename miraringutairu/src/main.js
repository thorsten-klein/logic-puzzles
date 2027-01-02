// Miraringutairu (Mirroring Tile). Shade more cells so the shaded cells
// form blocks. Blocks never share a side. Each block holds at least one of
// the given black cells; a number tells the size of its block. Every block
// touches, at a corner, at least one other block with the same shape and
// size (it may be turned or mirrored).
// Built on the shared Binary game page (YES = shaded).
// Clues: 0 none, 1 given black cell, v + 1 given black cell with number v.

(() => {
  const { UNKNOWN, YES, NO } = Binary;

  function shapeKey(C, cells) {
    const pts = cells.map((k) => [Math.floor(k / C), k % C]);
    const keys = [];
    for (let t = 0; t < 8; t++) {
      const q = pts.map(([r, c]) => turnPoint(r, c, t));
      const r0 = Math.min(...q.map((x) => x[0])), c0 = Math.min(...q.map((x) => x[1]));
      keys.push(q.map(([a, b]) => `${a - r0},${b - c0}`).sort().join(' '));
    }
    return keys.find((k) => keys.every((o) => o >= k));
  }

  function model(p) {
    const { R, C, clues } = p;
    const N = R * C;
    const cons = [];
    for (let k = 0; k < N; k++) if (clues[k]) cons.push({ cells: [k], min: 1, max: 1, why: () => 'Given black cells are shaded.' });
    const nb = (k) => {
      const r = Math.floor(k / C), c = k % C, out = [];
      if (r > 0) out.push(k - C);
      if (r < R - 1) out.push(k + C);
      if (c > 0) out.push(k - 1);
      if (c < C - 1) out.push(k + 1);
      return out;
    };
    const diag = (k) => {
      const r = Math.floor(k / C), c = k % C, out = [];
      for (const [a, b] of [[r - 1, c - 1], [r - 1, c + 1], [r + 1, c - 1], [r + 1, c + 1]]) if (a >= 0 && b >= 0 && a < R && b < C) out.push(a * C + b);
      return out;
    };
    // Shaded areas: area id per cell, and each area's cells and whether
    // it is closed (no unknown neighbour).
    function areasOf(s, done) {
      const area = new Int32Array(N).fill(-1);
      const areas = [];
      for (let k = 0; k < N; k++) {
        if (area[k] >= 0 || s[k] !== YES) continue;
        const cells = [k];
        area[k] = areas.length;
        for (const cur of cells) for (const j of nb(cur)) if (area[j] < 0 && s[j] === YES) { area[j] = areas.length; cells.push(j); }
        const closed = done || cells.every((x) => nb(x).every((j) => s[j] !== UNKNOWN));
        areas.push({ cells, closed });
      }
      return { area, areas };
    }
    // Numbers fit the area size; a closed area holds a given cell.
    function areaOk(A) {
      const nums = A.cells.filter((x) => clues[x] > 1).map((x) => clues[x] - 1);
      if (nums.some((v) => v < A.cells.length || (A.closed && v !== A.cells.length))) return Binary.fail('the shaded area at @ does not fit its number', A.cells[0]);
      return !A.closed || A.cells.some((x) => clues[x]) || Binary.fail('the shaded area at @ is closed, but it has no given cell', A.cells[0]);
    }
    // Every area touches a same-shaped area at a corner.
    function mirrored(area, areas) {
      const keys = areas.map((A) => shapeKey(C, A.cells));
      return areas.every((A, i) => {
        const near = new Set();
        for (const x of A.cells) for (const j of diag(x)) if (area[j] >= 0 && area[j] !== i) near.add(area[j]);
        return [...near].some((j) => keys[j] === keys[i]);
      });
    }
    function check(s, done) {
      const { area, areas } = areasOf(s, done);
      if (!areas.every(areaOk)) return false;
      return !done || mirrored(area, areas) || Binary.fail('a shaded area does not touch its copy at a corner');
    }
    return { N, cons, check };
  }

  // Turn (tr & 1), flip (tr & 2), mirror (tr & 4) a point.
  function turnPoint(r, c, tr) {
    let a = r, b = c;
    if (tr & 1) [a, b] = [b, -a];
    if (tr & 2) [a, b] = [-a, -b];
    if (tr & 4) b = -b;
    return [a, b];
  }

  function randomShape() {
    const size = 1 + Math.floor(Math.random() * 4);
    const shape = [[0, 0]];
    while (shape.length < size) {
      const [r, c] = shape[Math.floor(Math.random() * shape.length)];
      const [dr, dc] = [[1, 0], [-1, 0], [0, 1], [0, -1]][Math.floor(Math.random() * 4)];
      if (!shape.some(([a, b]) => a === r + dr && b === c + dc)) shape.push([r + dr, c + dc]);
    }
    return shape;
  }

  // True if two cells share a side.
  const sideTouch = (C, j, k) => Math.abs(j - k) === C || (Math.abs(j - k) === 1 && Math.floor(j / C) === Math.floor(k / C));

  // A random shape and a copy that touches it at a corner; null if none.
  function shapePair(R, C, sol) {
    const inGrid = (r, c) => r >= 0 && c >= 0 && r < R && c < C;
    const free = (k, own) => {
      if (sol[k] === YES) return false;
      const r = Math.floor(k / C), c = k % C;
      return [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]].every(([a, b]) => !inGrid(a, b) || own.has(a * C + b) || sol[a * C + b] !== YES);
    };
    const shape = randomShape();
    const place = (r0, c0, tr) => shape.map(([r, c]) => {
      const [a, b] = turnPoint(r, c, tr);
      return inGrid(r0 + a, c0 + b) ? (r0 + a) * C + c0 + b : -1;
    });
    const first = place(Math.floor(Math.random() * R), Math.floor(Math.random() * C), 0);
    const own1 = new Set(first);
    if (first.some((k) => k < 0 || !free(k, own1))) return null;
    for (let u = 0; u < 40; u++) {
      const x = first[Math.floor(Math.random() * first.length)];
      const r = Math.floor(x / C) + (Math.random() < 0.5 ? -1 : 1), c = (x % C) + (Math.random() < 0.5 ? -1 : 1);
      const cand = place(r, c, Math.floor(Math.random() * 8));
      const own2 = new Set(cand);
      if (cand.some((k) => k < 0 || own1.has(k) || !free(k, own2))) continue;
      // No side contact between the two copies.
      if (cand.some((k) => first.some((j) => sideTouch(C, j, k)))) continue;
      return [first, cand];
    }
    return null;
  }

  // Try to drop the number at k, then the cell itself (each block keeps
  // one given cell).
  function thinCell(p, blocks, blockOf, k, unique) {
    const { clues } = p;
    const keep = clues[k];
    if (keep > 1) {
      clues[k] = 1;
      if (!unique()) { clues[k] = keep; return; }
    }
    if (blocks[blockOf[k]].filter((j) => clues[j]).length < 2) return;
    const v = clues[k];
    clues[k] = 0;
    if (!unique()) clues[k] = v;
  }

  // Pairs of same blocks that touch at corners; null if too few.
  function placeBlocks(R, C, sol) {
    const N = R * C;
    const blocks = [];
    for (let t = 0; t < 60 && blocks.length < Math.round(N / 6); t++) {
      const pair = shapePair(R, C, sol);
      if (!pair) continue;
      for (const b of pair) { b.forEach((k) => { sol[k] = YES; }); blocks.push(b); }
    }
    return blocks.length < 2 ? null : blocks;
  }

  function thinClues(p, blocks, deadline) {
    const { clues } = p;
    const unique = () => Binary.isUnique(model(p));
    const blockOf = new Int32Array(clues.length).fill(-1);
    blocks.forEach((b, i) => b.forEach((k) => { blockOf[k] = i; }));
    const shown = clues.slice();
    for (const k of PuzzleShell.shuffle([...clues.keys()])) {
      if (clues[k]) thinCell(p, blocks, blockOf, k, unique);
      if (Date.now() > deadline + 3000) break;
    }
    PuzzleShell.addClues(clues, shown);
  }

  function generate(n) {
    const deadline = PuzzleShell.makeUntil(8000);
    while (Date.now() < deadline) {
      const R = n, C = n, N = R * C;
      const sol = new Uint8Array(N).fill(NO);
      const blocks = placeBlocks(R, C, sol);
      if (!blocks) continue;
      // Given cells: all block cells, with numbers; then thin out.
      const clues = new Int16Array(N);
      for (const b of blocks) for (const k of b) clues[k] = b.length + 1;
      const p = { R, C, clues };
      if (!Binary.isUnique(model(p))) continue;
      thinClues(p, blocks, deadline);
      // The player must shade at least one cell.
      if (sol.every((v, k) => v !== YES || clues[k])) continue;
      p.solution = sol;
      return p;
    }
    return null;
  }

  Binary.startGame({
    id: 'miraringutairu',
    name: 'Miraringutairu',
    rules: 'Shade more cells so the shaded cells form blocks. Blocks never share a side. Each block holds at least one of ' +
      'the given black cells, and a number tells the size of its block. Every block touches, at a corner, at least one ' +
      'other block with the same shape and size (it may be turned or mirrored).',
    controls: 'Click a cell to shade it, click again to mark it white. Right click cycles the other way.',
    size: { min: 5, max: 8, def: 6 },
    solvedText: 'Mirror twins everywhere — nicely done.',
    generate,
    encode: (p) => ({ r: p.R, c: p.C, g: Array.from(p.clues).join(',') }),
    decode(d) {
      const R = d?.r, C = d?.c;
      if (![R, C].every((x) => Number.isInteger(x) && x >= 3 && x <= 20)) throw new Error('Invalid board size');
      const clues = Int16Array.from(String(d.g).split(','), Number);
      if (clues.length !== R * C) throw new Error('Invalid clues');
      return { R, C, clues };
    },
    model,
    fixed: (p, k) => (p.clues[k] ? YES : 0),
    draw(p, k, el) {
      const v = p.clues[k];
      if (!v) return;
      el.classList.add('mr-given');
      if (v > 1) el.textContent = v - 1;
    },
    noun: 'shaded cell', noNoun: 'white cell',
    className: 'mr-board',
  });
})();
