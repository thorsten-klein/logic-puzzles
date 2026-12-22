// Extra checks for Kanjo, used by tests/games.spec.js (shared tests: lib/suite.js).

// Every cell has 2 or 4 lines (4: a crossing, never on a number).
// Following the loops (straight on at a crossing): each loop has a
// number, and all cells of one number are on one loop. Given pieces are
// lines.
module.exports = {
  skipKind: 'several loops, and they may cross (cells with 4 lines)',
  answer(p) {
    const { n, num, fixed, g, solution: s } = p, out = [];
    const on = (e) => e >= 0 && s[e] === 1;
    const deg = (k) => g.cellEdges[k].filter(on).length;
    for (let k = 0; k < n * n; k++) {
      if (![2, 4].includes(deg(k))) out.push(`cell ${k} has ${deg(k)} lines`);
      if (num[k] && deg(k) === 4) out.push(`crossing on number at ${k}`);
      [1, 2, 4, 8].forEach((b, i) => { if ((fixed[k] & b) && !on(g.cellEdges[k][i])) out.push(`given piece at ${k} not used`); });
    }
    // Loop of each line: follow from it.
    const loopOf = new Int32Array(s.length).fill(-1);
    const back = [1, 0, 3, 2];
    let id = 0;
    for (const start of s.keys()) {
      if (!on(start) || loopOf[start] >= 0) continue;
      let [k] = g.ends[start], e = start;
      do {
        loopOf[e] = id;
        const [a, b] = g.ends[e];
        const from = g.cellEdges[k === a ? b : a].indexOf(e);
        k = k === a ? b : a;
        const es = g.cellEdges[k];
        e = deg(k) === 4 ? es[back[from]] : es.find((x) => on(x) && x !== e);
      } while (e !== start);
      id++;
    }
    const numOf = new Map();
    for (let k = 0; k < n * n; k++) {
      if (!num[k]) continue;
      const loop = loopOf[g.cellEdges[k].find(on)];
      if (numOf.has(loop) && numOf.get(loop) !== num[k]) out.push(`loop ${loop} has two numbers`);
      numOf.set(loop, num[k]);
    }
    const loopsOfNum = new Map();
    for (const [loop, v] of numOf) loopsOfNum.set(v, (loopsOfNum.get(v) || 0) + 1);
    for (const [v, c] of loopsOfNum) if (c > 1) out.push(`number ${v} on ${c} loops`);
    if (numOf.size !== id) out.push(`${id - numOf.size} loops without a number`);
    return out;
  },
  // With the hint search switched off: decode falls back to the full
  // search, and hints end in a reveal.
  async workout(page) {
    await page.evaluate(() => {
      const { cfg } = window.__puzzleTest;
      const d = JSON.parse(JSON.stringify(cfg.encode(cfg.generate(cfg.size.min))));
      const real = PuzzleShell.unitHint;
      PuzzleShell.unitHint = () => null;
      try {
        const q = cfg.decode(d), s = cfg.newState(q);
        for (let i = 0; i < 500; i++) {
          const h = cfg.hints(q, s)[0];
          if (!h || h.reason.startsWith('No ')) break;
          cfg.applyHint(q, s, h);
        }
      } finally { PuzzleShell.unitHint = real; }
    });
  },
};
