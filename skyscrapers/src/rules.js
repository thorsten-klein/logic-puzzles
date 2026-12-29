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

  // Names the view clues a hint needs, for Latin.hints:
  // "the view clues for column D (top 3) and row 3 (right 2)".
  // `holds(prune)` tells if the hint still works with fewer clues.
  function clueNames(p) {
    const n = p.n;
    const pruneOf = (ids) => makePrune({ ...p, clues: p.clues.map((c, i) => (ids.includes(i) ? c : 0)) });
    const what = (k, holds) => {
      const all = [...p.clues.keys()].filter((i) => p.clues[i]);
      // The clues of the cell's own row and column are often enough.
      const own = all.filter((i) => i % n === (i < 2 * n ? k % n : Math.floor(k / n)));
      let need = holds(pruneOf(own)) ? own : all;
      for (const i of need) {
        const fewer = need.filter((x) => x !== i);
        if (holds(pruneOf(fewer))) need = fewer;
      }
      return describe(p, need);
    };
    what.why = (cand, spots) => explain(p, cand, spots);
    return what;
  }

  // Tells for each [cell, value] of spots which view clue it breaks and
  // what you would see. Null if one clue alone is not enough.
  function explain(p, cand, spots) {
    const views = lines(p.n).filter(([i]) => p.clues[i]);
    const used = new Set(), texts = new Map();
    if (!spots.length) return null;
    for (const [k, v] of spots) {
      const found = brokenView(p, cand, views, k, v);
      if (!found) return null;
      used.add(found.clue);
      const at = `at ${PuzzleShell.cellName(k, p.n)}, ${found.text}`;
      texts.set(at, [...(texts.get(at) || []), v]);
    }
    const all = [...texts].map(([at, vals]) => `With ${Latin.joinNames(vals, 'or')} ${at}.`);
    return `Look at ${describe(p, [...used].sort((a, b) => a - b))}.\n${all.join('\n')}`;
  }

  // The first view that no filling of its line can meet with v in cell k.
  function brokenView(p, cand, views, k, v) {
    for (const [clue, cells] of views) {
      if (!cells.includes(k)) continue;
      const ways = fillings(cells, cand, k, v);
      if (ways.length && ways.every((w) => visible(w, p.sum) !== p.clues[clue])) return { clue, text: viewText(p, clue, ways) };
    }
    return null;
  }

  // All ways to fill a line with v in cell k, in viewing order.
  function fillings(cells, cand, k, v) {
    let ways = [[]];
    for (const c of cells) {
      const vals = c === k ? [v] : Latin.values(cand[c]);
      ways = ways.flatMap((w) => vals.filter((x) => !w.includes(x)).map((x) => [...w, x]));
    }
    return ways;
  }

  // "row 5 is 2 1 5 3 4: from the left you see only 2 and 5".
  function viewText(p, clue, ways) {
    const side = SIDES[Math.floor(clue / p.n)], name = lineName(p.n, clue), want = p.clues[clue];
    const from = ways.length > 1 ? `from the ${side} of ${name} you` : `from the ${side} you`;
    // The line as it is on the board, not as it is seen.
    const back = side === 'bottom' || side === 'right';
    const board = ways.length > 1 ? '' : `${name} is ${(back ? ways[0].toReversed() : ways[0]).join(' ')}: `;
    const seen = seenText(p, ways, want);
    return `${board}${from} ${seen.startsWith('never') ? seen.replace('never', 'never see') : `see ${seen}`}`;
  }

  // What you see over all the ways: the heights, or how many (or their sum).
  function seenText(p, ways, want) {
    const seen = new Set(ways.map((w) => Latin.joinNames(w.filter((x, i) => w.slice(0, i).every((y) => y < x)))));
    const nums = ways.map((w) => visible(w, p.sum));
    const low = Math.min(...nums), high = Math.max(...nums);
    const sum = p.sum ? `, a sum of ${low}` : '';
    if (seen.size === 1) return `${high < want ? 'only ' : ''}${[...seen][0]}${sum}`;
    const unit = (x) => (p.sum ? `a sum of ${x}` : PuzzleShell.plural(x, 'building'));
    if (low === high) return unit(low);
    if (high < want) return `at most ${unit(high)}`;
    if (low > want) return `at least ${unit(low)}`;
    return `never ${unit(want)}`;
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
