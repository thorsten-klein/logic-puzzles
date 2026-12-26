// Nurikabe generator. Grows islands inside 2x2 sea blocks until none
// are left, keeping the sea connected and islands apart. Puts the
// number on a random cell of each island. Keeps boards that logic
// alone solves. Exposes the global `Generator`.

const Generator = (() => {
  const { YES, NO } = Binary;

  // 2×2 blocks of sea (cells not in an island); with line, rows of five.
  function seaBlocks(n, island, line) {
    return Rules.seaWindows(n, line).filter((b) => b.every((j) => island[j] < 0));
  }

  // Grow island `id` from a cell of a random sea block. Keeps the sea in
  // one piece. False if there is no free cell to start from. Islands
  // have at most `most` cells.
  function growIsland(n, nb, island, id, block, most) {
    const N = n * n;
    const seaOk = () => Rules.components(N, nb, (k) => island[k] < 0).list.length <= 1;
    const free = (k) => island[k] < 0 && nb[k].every((j) => island[j] < 0 || island[j] === id);
    const startOpts = block.filter(free);
    if (!startOpts.length) return false;
    const start = startOpts[Math.floor(Math.random() * startOpts.length)];
    island[start] = id;
    if (!seaOk()) { island[start] = -1; return false; }
    const size = 1 + Math.floor(Math.random() * Math.min(most, n));
    const cells = [start];
    for (let tries = 0; cells.length < size && tries < 30; tries++) {
      const opts = [...new Set(cells.flatMap((k) => nb[k]))].filter(free);
      if (!opts.length) break;
      const j = opts[Math.floor(Math.random() * opts.length)];
      island[j] = id;
      if (seaOk()) cells.push(j); else island[j] = -1;
    }
    return true;
  }

  // One number per island: its size, in a random cell.
  function islandClues(N, island, count) {
    const clues = new Int8Array(N);
    for (let id = 0; id < count; id++) {
      const cells = [];
      for (let k = 0; k < N; k++) if (island[k] === id) cells.push(k);
      if (cells.length) clues[cells[Math.floor(Math.random() * cells.length)]] = cells.length;
    }
    return clues;
  }

  function tryOnce(n, line) {
    const N = n * n;
    const nb = Rules.neighbours(n);
    const island = new Int32Array(N).fill(-1);
    let count = 0;
    for (let guard = 0; guard < 200; guard++) {
      const blocks = seaBlocks(n, island, line);
      if (!blocks.length) break;
      const block = blocks[Math.floor(Math.random() * blocks.length)];
      // Line Nurikabe needs small islands (more numbers) to be unique.
      if (growIsland(n, nb, island, count, block, line ? 4 : 7)) count++;
    }
    if (seaBlocks(n, island, line).length) return null;
    const p = { n, clues: islandClues(N, island, count) };
    if (line) p.line = true;
    const s = Binary.logicSolve(Rules.model(p));
    if (!s || s.includes(0)) return null;
    p.solution = Uint8Array.from(island, (v) => (v < 0 ? YES : NO));
    if (!s.every((v, k) => v === p.solution[k])) return null;
    return p;
  }

  // opts.line: the special rule "Line Nurikabe".
  function generate(n, opts = {}) {
    const deadline = PuzzleShell.makeUntil(8000);
    while (Date.now() < deadline) {
      const p = tryOnce(n, opts.line);
      if (p) return p;
    }
    return null;
  }

  return { generate };
})();
