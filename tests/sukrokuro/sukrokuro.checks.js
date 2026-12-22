// Extra checks for Sukrokuro, used by tests/games.spec.js (shared tests: lib/suite.js).

// One black cell per row and column; white cells hold 1..S-1 once per
// row and column; sums add up; a dot exactly where two cells differ by 1.
module.exports = {
  answer(p) {
    const { S, black, dots, sum, solution: s } = p, out = [];
    const want = Array.from({ length: S - 1 }, (_, i) => i + 1).join(',');
    for (let i = 0; i < S; i++) {
      const row = [], col = [];
      for (let j = 0; j < S; j++) {
        if (!black[i * S + j]) row.push(s[i * S + j]);
        if (!black[j * S + i]) col.push(s[j * S + i]);
      }
      if (row.sort((a, b) => a - b).join(',') !== want) out.push(`row ${i} holds ${row}`);
      if (col.sort((a, b) => a - b).join(',') !== want) out.push(`column ${i} holds ${col}`);
    }
    for (let k = 0; k < S * S; k++) {
      const r = Math.floor(k / S), c = k % S;
      if (!black[k]) {
        if (c < S - 1 && !black[k + 1] && (Math.abs(s[k] - s[k + 1]) === 1) !== !!dots[2 * k]) out.push(`dot right of ${k}`);
        if (r < S - 1 && !black[k + S] && (Math.abs(s[k] - s[k + S]) === 1) !== !!dots[2 * k + 1]) out.push(`dot below ${k}`);
        continue;
      }
      let t = 0;
      for (let j = c + 1; j < S && !black[r * S + j]; j++) t += s[r * S + j];
      if (sum[2 * k] && sum[2 * k] !== t) out.push(`sum right of ${k}`);
      t = 0;
      for (let j = r + 1; j < S && !black[j * S + c]; j++) t += s[j * S + c];
      if (sum[2 * k + 1] && sum[2 * k + 1] !== t) out.push(`sum below ${k}`);
    }
    return out;
  },
};
