// Tents generator. Places tents that do not touch, gives each a tree
// on a free side, writes the row and column counts. Keeps boards that
// logic alone solves (so they are unique). Exposes the global `Generator`.

const Generator = (() => {
  const { YES, NO } = Binary;

  // Tents with a tree beside each, no two tents touching (also at a corner).
  function placeTents(n) {
    const N = n * n;
    const tent = new Uint8Array(N), trees = new Uint8Array(N);
    const target = Math.round(N * 0.19);
    let placed = 0;
    for (const k of PuzzleShell.shuffle([...new Array(N).keys()])) {
      if (placed >= target) break;
      if (trees[k] || tent[k] || PuzzleShell.around(n, n, k).some((j) => tent[j])) continue;
      const spots = Rules.orth(k, n).filter((j) => !tent[j] && !trees[j]);
      if (!spots.length) continue;
      tent[k] = 1;
      trees[spots[Math.floor(Math.random() * spots.length)]] = 1;
      placed++;
    }
    return { tent, trees };
  }

  function tryOnce(n) {
    const { tent, trees } = placeTents(n);
    const rows = [], cols = [];
    for (let i = 0; i < n; i++) {
      let a = 0, b = 0;
      for (let j = 0; j < n; j++) { a += tent[i * n + j]; b += tent[j * n + i]; }
      rows.push(a); cols.push(b);
    }
    const p = { n, trees, rows, cols };
    const s = Binary.logicSolve(Rules.model(p));
    if (!s || s.includes(0)) return null;
    p.solution = Uint8Array.from(tent, (t) => (t ? YES : NO));
    return p;
  }

  function generate(n) {
    const deadline = PuzzleShell.makeUntil(6000);
    while (Date.now() < deadline) {
      const p = tryOnce(n);
      if (p) return p;
    }
    return null;
  }

  return { generate };
})();
