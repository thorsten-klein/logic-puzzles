// Futoshiki generator. Random Latin square with every sign shown,
// adds givens only if needed, then removes signs and givens while
// the puzzle stays unique. Exposes the global `Generator`.

const Generator = (() => {
  function solutions(p) {
    return Latin.solve(p.n, Latin.startCand(p.n, p.given), Rules.makePrune(p), 2, 30000);
  }

  function unique(p) {
    const res = solutions(p);
    return res.solutions.length === 1 && !res.capped;
  }

  // Drop signs (keep at least ~30 %) while unique.
  function dropSigns(p) {
    const signs = [...p.h.map((_, i) => ['h', i]), ...p.v.map((_, i) => ['v', i])];
    let left = signs.length;
    const minSigns = Math.round(signs.length * 0.3);
    for (const [arr, i] of PuzzleShell.shuffle(signs)) {
      if (left <= minSigns) break;
      const keep = p[arr][i];
      p[arr][i] = '.';
      if (unique(p)) left--;
      else p[arr][i] = keep;
    }
  }

  function generate(n) {
    const sol = Latin.randomSquare(n);
    const h = [], v = [];
    for (let r = 0; r < n; r++) for (let c = 0; c < n - 1; c++) h.push(sol[r * n + c] < sol[r * n + c + 1] ? '<' : '>');
    for (let r = 0; r < n - 1; r++) for (let c = 0; c < n; c++) v.push(sol[r * n + c] < sol[(r + 1) * n + c] ? '^' : 'v');
    const p = { n, h, v, given: new Int8Array(n * n), solution: sol };
    // All signs are not always enough. Then give a cell where two
    // solutions differ, until unique.
    PuzzleShell.addGivens(p.given, sol, () => solutions(p));
    // Drop signs, then givens, while unique.
    const all = { h: h.join(''), v: v.join('') };
    dropSigns(p);
    PuzzleShell.dropGivens(p.given, () => unique(p));
    p.h = p.h.join('');
    p.v = p.v.join('');
    Rules.makeHumane(p);
    // Extra clues: signs and cells, by turns.
    const signs = ['h', 'v'].flatMap((x) => [...p[x]].flatMap((c, i) => (c === all[x][i] ? [] : [() => { p[x] = p[x].slice(0, i) + all[x][i] + p[x].slice(i + 1); }])));
    const open = [...sol.keys()].filter((k) => !p.given[k]);
    PuzzleShell.giveBack(signs, open.map((k) => () => { p.given[k] = sol[k]; }));
    return p;
  }

  return { generate };
})();
