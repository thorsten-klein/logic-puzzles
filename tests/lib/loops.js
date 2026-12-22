// Helpers for checks files of loop games where lines may cross (Kanjo,
// Round Trip). g: Loop.grid, s: edge states (1 = line).

const on = (s, e) => e >= 0 && s[e] === 1;
const degree = (g, s, k) => g.cellEdges[k].filter((e) => on(s, e)).length;

// The edges of the loop through edge `start`, in order. At a cell with 4
// lines the loop goes straight on. Stops after `limit` edges.
function follow(g, s, start, limit = s.length) {
  const back = [1, 0, 3, 2], out = [];
  let [k] = g.ends[start], e = start;
  do {
    out.push(e);
    const [a, b] = g.ends[e];
    const from = g.cellEdges[k === a ? b : a].indexOf(e);
    k = k === a ? b : a;
    const es = g.cellEdges[k];
    e = degree(g, s, k) === 4 ? es[back[from]] : es.find((x) => on(s, x) && x !== e);
  } while (e !== start && out.length <= limit);
  return out;
}

// Workout: with the hint search switched off, decode falls back to the
// full search, and hints end in a reveal.
async function withoutHintSearch(page) {
  await page.evaluate(() => {
    const { cfg } = window.__puzzleTest;
    const d = structuredClone(cfg.encode(cfg.generate(cfg.size.min)));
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
}

module.exports = { on, degree, follow, withoutHintSearch };
