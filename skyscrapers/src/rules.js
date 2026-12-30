// Skyscrapers helpers. Exposes the global `Rules`.
//
// Clues: one array of 4n numbers (0 = no clue), in this order:
//   top (columns, looking down), bottom (looking up),
//   left (rows, looking right), right (looking left).
// Special rule (p.sum, "Sum Skyscrapers"): a clue is the sum of the
// heights you see, not their count.

const Rules = (() => {
  // The sides in clue order.
  const SIDES = ['top', 'bottom', 'left', 'right'];

  // Lines as [clue index, cells in viewing order].
  function lines(n) {
    const out = [];
    for (let c = 0; c < n; c++) out.push([c, Array.from({ length: n }, (_, i) => i * n + c)]);
    for (let c = 0; c < n; c++) out.push([n + c, Array.from({ length: n }, (_, i) => (n - 1 - i) * n + c)]);
    for (let r = 0; r < n; r++) out.push([2 * n + r, Array.from({ length: n }, (_, i) => r * n + i)]);
    for (let r = 0; r < n; r++) out.push([3 * n + r, Array.from({ length: n }, (_, i) => r * n + n - 1 - i)]);
    return out;
  }

  // What you see along vals: the count of buildings, or (sum) the sum
  // of their heights.
  function visible(vals, sum = false) {
    let seen = 0, top = 0;
    for (const v of vals) if (v > top) { top = v; seen += sum ? v : 1; }
    return seen;
  }

  function cluesFor(n, grid, sum = false) {
    const clues = new Array(4 * n).fill(0);
    for (const [i, cells] of lines(n)) clues[i] = visible(cells.map((k) => grid[k]), sum);
    return clues;
  }

  function makePrune(p) {
    const list = lines(p.n).filter(([i]) => p.clues[i]);
    return (cand) => {
      for (const [i, cells] of list) {
        const want = p.clues[i];
        const ok = (vals) => visible(vals, p.sum) === want;
        // Stop early once more is seen than allowed.
        ok.partial = (vals, j) => visible(vals.slice(0, j + 1), p.sum) <= want;
        if (!Latin.filterGroup(cells, cand, ok)) return false;
        for (const k of cells) if (!cand[k]) return false;
      }
      return true;
    };
  }

  // True if `prune` takes all spots [cell, value] out of the candidates.
  function rulesOut(prune, cand, spots) {
    const c = Int32Array.from(cand);
    return prune(c) !== false && spots.every(([k, v]) => !(c[k] & (1 << v)));
  }

  // Names the view clues a hint needs, for Latin.hints:
  // "the view clues for column D (top 3) and row 3 (right 2)".
  // `holds(prune)` tells if the hint still works with fewer clues.
  function clueNames(p) {
    const n = p.n;
    const pruneOf = (ids) => makePrune({ ...p, clues: p.clues.map((c, i) => (ids.includes(i) ? c : 0)) });
    const needed = (k, holds) => {
      const all = [...p.clues.keys()].filter((i) => p.clues[i]);
      // The clues of the cell's own row and column are often enough.
      const own = all.filter((i) => i % n === (i < 2 * n ? k % n : Math.floor(k / n)));
      let need = holds(pruneOf(own)) ? own : all;
      for (const i of need) {
        const fewer = need.filter((x) => x !== i);
        if (holds(pruneOf(fewer))) need = fewer;
      }
      return need;
    };
    const what = (k, holds) => describe(p, needed(k, holds));
    // So Latin.hints can start with the hints that need the fewest clues.
    what.single = [...p.clues.keys()].filter((i) => p.clues[i]).map((i) => ({ clue: i, prune: pruneOf([i]), text: describe(p, [i]) }));
    what.count = (reason) => namedClues(p, reason).size;
    // The same clues as in the hint: one alone if that is enough.
    what.why = (cand, spots, at) => {
      const one = what.single.find((x) => rulesOut(x.prune, cand, spots));
      const ids = one ? [one.clue] : needed(at, (prune) => rulesOut(prune, cand, spots));
      return Explain.text(p, cand, spots, at, viewRules(p).filter((x) => ids.includes(x.clue)));
    };
    return what;
  }

  // The view clues, for Explain.
  function viewRules(p) {
    return lines(p.n).filter(([i]) => p.clues[i]).map(([clue, cells]) => ({
      clue,
      cells,
      side: SIDES[Math.floor(clue / p.n)],
      line: lineName(p.n, clue),
      want: p.clues[clue],
      narrow: (cand) => Latin.filterGroup(cells, cand, (vals) => visible(vals, p.sum) === p.clues[clue]),
    }));
  }

  // "column D" or "row 3" for a clue.
  const lineName = (n, i) => (i < 2 * n ? `column ${PuzzleShell.colName(i % n)}` : `row ${(i % n) + 1}`);

  // Clues of the same row or column share one name.
  function describe(p, ids) {
    const n = p.n, parts = new Map();
    for (const i of ids) {
      const name = lineName(n, i);
      const side = SIDES[Math.floor(i / n)];
      parts.set(name, [...(parts.get(name) || []), `${side} ${p.clues[i]}`]);
    }
    const names = [...parts].map(([name, sides]) => `${name} (${sides.join(', ')})`);
    return `the view clue${ids.length > 1 ? 's' : ''} for ${Latin.joinNames(names)}`;
  }

  // The clues that a hint text names (a set of indexes), from the texts
  // of describe(): "column D (top 3)", "row 3 (left 3, right 2)".
  function namedClues(p, reason) {
    const out = new Set();
    for (const [, line, name, sides] of reason.matchAll(/\b(column|row) (\w) \(([^)]*)\)/g)) {
      const i = line === 'row' ? name - 1 : name.codePointAt(0) - 65;
      for (const [side] of sides.matchAll(/top|bottom|left|right/g)) out.add(SIDES.indexOf(side) * p.n + i);
    }
    return out;
  }

  function merged(p, entries) {
    return Int8Array.from(entries, (v, k) => p.given[k] || v);
  }

  function isSolved(p, entries) {
    const g = merged(p, entries), n = p.n;
    for (let i = 0; i < n; i++) {
      const row = new Set(), col = new Set();
      for (let j = 0; j < n; j++) { row.add(g[i * n + j]); col.add(g[j * n + i]); }
      if (row.size !== n || col.size !== n || row.has(0) || col.has(0)) return false;
    }
    const real = cluesFor(n, g, p.sum);
    return p.clues.every((c, i) => !c || c === real[i]);
  }

  return { lines, visible, cluesFor, makePrune, clueNames, namedClues, merged, isSolved };
})();
