// Obitaru solver and board maker. Shared by the page and the tests.
// Board: n x n cells. circle[k]: 0 none, 1 white, 2 black. num[k]: the
// number in a black circle, else -1. A loop is a rectangle [r1, c1, r2,
// c2] of cell centres with r2 - r1 >= 2 and c2 - c1 >= 2 (so it has an
// inside). The answer: one loop around each black circle.

const Obi = (() => {
  // Cells on the loop, top-left corner first. Each with its use: 1 a
  // horizontal line, 2 a vertical line, 3 a corner (both).
  function ring([r1, c1, r2, c2], n) {
    const out = [];
    for (let r = r1; r <= r2; r++) for (let c = c1; c <= c2; c++) {
      const h = r === r1 || r === r2, v = c === c1 || c === c2;
      if (h || v) out.push([r * n + c, (h ? 1 : 0) | (v ? 2 : 0)]);
    }
    return out;
  }

  const inside = ([r1, c1, r2, c2], n, k) => {
    const r = Math.floor(k / n), c = k % n;
    return r > r1 && r < r2 && c > c1 && c < c2;
  };

  const key = (q) => q.join(',');

  // A black circle other than b inside loop q.
  function otherInside(p, q, b) {
    const [r1, c1, r2, c2] = q;
    for (let r = r1 + 1; r < r2; r++) for (let c = c1 + 1; c < c2; c++) {
      const k = r * p.n + c;
      if (k !== b && p.circle[k] === 2) return true;
    }
    return false;
  }

  // Loop q may go around black circle b by itself: no line through a
  // black circle, no other black circle inside, and the number of white
  // circles on it fits.
  function fitsAround(p, q, b) {
    const cells = ring(q, p.n);
    if (cells.some(([k]) => p.circle[k] === 2) || otherInside(p, q, b)) return false;
    return p.num[b] < 0 || cells.filter(([k]) => p.circle[k] === 1).length === p.num[b];
  }

  // Every loop that may go around black circle b.
  function options(p, b) {
    const { n } = p, out = [];
    const br = Math.floor(b / n), bc = b % n;
    for (let r1 = 0; r1 < br; r1++) for (let r2 = br + 1; r2 < n; r2++) {
      for (let c1 = 0; c1 < bc; c1++) for (let c2 = bc + 1; c2 < n; c2++) {
        if (fitsAround(p, [r1, c1, r2, c2], b)) out.push([r1, c1, r2, c2]);
      }
    }
    return out;
  }

  const blacks = (p) => [...p.circle.keys()].filter((k) => p.circle[k] === 2);

  // Counts answers (up to stopAt). Returns { solutions, capped }; an
  // answer is a list of loops, one per black circle (in board order).
  function solve(p, stopAt = 2, maxNodes = 200000) {
    const { n, circle } = p;
    const bs = blacks(p);
    const opts = bs.map((b) => options(p, b).map((q) => ({ q, cells: ring(q, n) })));
    const whites = [...circle.keys()].filter((k) => circle[k] === 1);
    const used = new Uint8Array(n * n), cover = new Int16Array(n * n);
    const pick = new Array(bs.length).fill(null);
    const solutions = [];
    let nodes = 0;
    const fits = (o) => o.cells.every(([k, u]) => !(used[k] & u));
    const put = (o, sign) => {
      for (const [k, u] of o.cells) { used[k] ^= u; cover[k] += sign; }
    };
    // Each white circle still uncovered must be reachable by an option
    // of an open black circle.
    const reaches = (o, w) => fits(o) && o.cells.some(([k]) => k === w);
    const canCover = (w) => opts.some((list, i) => !pick[i] && list.some((o) => reaches(o, w)));
    const reachable = () => whites.every((w) => cover[w] || canCover(w));
    const rec = () => {
      if (solutions.length >= stopAt || ++nodes > maxNodes) return;
      // Most constrained open black circle.
      let best = -1, bestCount = Infinity;
      for (let i = 0; i < bs.length; i++) {
        if (pick[i]) continue;
        const count = opts[i].filter(fits).length;
        if (count < bestCount) { best = i; bestCount = count; }
      }
      if (best < 0) {
        if (whites.every((w) => cover[w])) solutions.push(pick.map((o) => o.q));
        return;
      }
      for (const o of opts[best]) {
        if (!fits(o)) continue;
        pick[best] = o;
        put(o, 1);
        if (reachable()) rec();
        put(o, -1);
        pick[best] = null;
      }
    };
    if (bs.length) rec();
    return { solutions, capped: nodes > maxNodes };
  }

  return { ring, inside, key, options, blacks, solve };
})();
