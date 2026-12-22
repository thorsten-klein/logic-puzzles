// Extra checks for Deddoanguru, used by tests/games.spec.js (shared tests: lib/suite.js).

// Each region of the answer holds one eye, and the eye's number (clue - 1)
// counts the region cells it does not see.
module.exports = {
  answer(p) {
    const { R, C, clues, solution: id } = p, out = [], regions = new Map();
    for (let k = 0; k < R * C; k++) {
      if (!regions.has(id[k])) regions.set(id[k], []);
      regions.get(id[k]).push(k);
    }
    for (const [r, cells] of regions) {
      const eyes = cells.filter((k) => clues[k]);
      if (eyes.length !== 1) { out.push(`region ${r} has ${eyes.length} eyes`); continue; }
      const e = eyes[0];
      let seen = 1;
      for (const [dr, dc] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
        let y = Math.floor(e / C) + dr, x = (e % C) + dc;
        while (y >= 0 && x >= 0 && y < R && x < C && id[y * C + x] === r) { seen++; y += dr; x += dc; }
      }
      if (cells.length - seen !== clues[e] - 1) out.push(`eye at ${e} sees wrong`);
    }
    return out;
  },
};
