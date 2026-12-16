// Meandering Numbers. Fill each region with the numbers 1 to its size.
// Equal numbers never touch, not even at a corner. Inside a region, each
// number touches the next one by a side, so 1, 2, 3, ... form a path.
// Uses the shared RegionNum engine.

// Value v has its neighbours v - 1 and v + 1 (as far as they exist)
// among the mates.
function hasMates(cand, mates, v, size) {
  if (v > 1 && !mates.some((j) => cand[j] & (1 << (v - 1)))) return false;
  return v >= size || mates.some((j) => cand[j] & (1 << (v + 1)));
}

RegionNum.startGame({
  id: 'meandering-numbers',
  name: 'Meandering Numbers',
  rules: 'Fill each outlined region with the numbers 1 to its size. Equal numbers never touch, not even at a corner. ' +
    'Inside a region, every number touches the next one by a side, so 1, 2, 3, … form a path through the region.',
  size: { min: 4, max: 6, def: 6 },
  maxSize: 5,
  what: 'its neighbours and its region',
  solvedText: 'A winding path in every region — nicely done.',
  ok(val, region, k, R, C) {
    const v = val[k], r = Math.floor(k / C), c = k % C;
    for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
      const a = r + dr, b = c + dc;
      if ((dr || dc) && a >= 0 && b >= 0 && a < R && b < C && val[a * C + b] === v) return false;
    }
    // v - 1 and v + 1 of the same region must sit next to v (by a side).
    const side = new Set([[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]]
      .filter(([a, b]) => a >= 0 && b >= 0 && a < R && b < C).map(([a, b]) => a * C + b));
    for (let j = 0; j < R * C; j++) {
      if (j === k || region[j] !== region[k] || !val[j]) continue;
      if (Math.abs(val[j] - v) === 1 && !side.has(j)) return false;
    }
    return true;
  },
  rule(p, cand) {
    const { R, C, region } = p;
    for (let k = 0; k < R * C; k++) {
      if (RegionNum.bitCount(cand[k]) === 1) for (const j of PuzzleShell.around(R, C, k)) cand[j] &= ~cand[k];
      // Each value needs its neighbours v - 1 and v + 1 beside it (same region).
      const mates = PuzzleShell.sides(R, C, k).filter((j) => region[j] === region[k]);
      const size = p.groups[region[k]].length;
      for (const v of RegionNum.values(cand[k])) if (!hasMates(cand, mates, v, size)) cand[k] &= ~(1 << v);
      if (!cand[k]) return false;
    }
    return true;
  },
});
