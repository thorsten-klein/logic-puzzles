// Extra checks for Terra X, used by tests/games.spec.js (shared tests: lib/suite.js).

// Digits 0..9 per region (stored as digit + 1); regions side by side
// differ; where four regions meet the digits add up to 10.
module.exports = {
  answer(p) {
    const { n, region, solution: s } = p, out = [];
    const d = (k) => s[region[k]] - 1;
    if (s.some((v) => v < 1 || v > 10)) out.push('a digit out of 0..9');
    for (let k = 0; k < n * n; k++) {
      const r = Math.floor(k / n), c = k % n;
      if (c < n - 1 && region[k + 1] !== region[k] && d(k) === d(k + 1)) out.push(`same digit side by side at ${k}`);
      if (r < n - 1 && region[k + n] !== region[k] && d(k) === d(k + n)) out.push(`same digit side by side at ${k}`);
      if (r < n - 1 && c < n - 1) {
        const ks = [k, k + 1, k + n, k + n + 1];
        if (new Set(ks.map((j) => region[j])).size === 4 && ks.reduce((t, j) => t + d(j), 0) !== 10) out.push(`dot at ${k} does not add up to 10`);
      }
    }
    return out;
  },
  // A share link the hint search can not settle: decode falls back to
  // the full search.
  async workout(page) {
    await page.evaluate(() => {
      const { cfg } = window.__puzzleTest;
      const d = JSON.parse(JSON.stringify(cfg.encode(cfg.generate(4))));
      const real = PuzzleShell.unitHint;
      PuzzleShell.unitHint = () => null;
      try { if (!cfg.decode(d).solution) throw new Error('no answer'); } finally { PuzzleShell.unitHint = real; }
    });
  },
};
