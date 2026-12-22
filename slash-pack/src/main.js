// Slash Pack. Draw diagonal lines in some cells to cut the grid into
// regions. Each region holds the numbers 1 to N once. A line never ends
// inside the grid. Cells with numbers have no line. Some cells are given.
// Cell values: 1 "/", 2 "\", 3 no line (0 in the state: not set yet).

(() => {
  const SLASH = 1, BACK = 2, NONE = 3;
  const { el } = Cells;
  const SAY = { [SLASH]: 'a "/" line', [BACK]: String.raw`a "\" line`, [NONE]: 'empty' };

  // --- Regions as groups of cell quarters ----------------------------
  // Quarter q of cell k is 4k+q: 0 top, 1 right, 2 bottom, 3 left.

  // Groups of quarters for cells with known values (val[k] > 0). Quarters
  // of unknown cells stay alone. find(x) gives the group.
  function quarterGroups(n, val) {
    const par = Int32Array.from({ length: 4 * n * n }, (_, i) => i);
    const find = (x) => {
      while (par[x] !== x) {
        par[x] = par[par[x]];
        x = par[x];
      }
      return x;
    };
    const join = (a, b) => { par[find(a)] = find(b); };
    for (let k = 0; k < n * n; k++) {
      const q = 4 * k, v = val[k];
      if (v === NONE) { join(q, q + 1); join(q, q + 2); join(q, q + 3); }
      if (v === SLASH) { join(q, q + 3); join(q + 1, q + 2); }
      if (v === BACK) { join(q, q + 1); join(q + 2, q + 3); }
      if (!v) continue;
      if (k % n < n - 1 && val[k + 1]) join(q + 1, 4 * (k + 1) + 3);
      if (k >= n * (n - 1) || !val[k + n]) continue;
      join(q + 2, 4 * (k + n));
    }
    return find;
  }

  // Lines at the inner corner (r, c) between four cells.
  function cornerLines(n, val, r, c) {
    let g = 0;
    if (val[(r - 1) * n + c - 1] === BACK) g++;
    if (val[(r - 1) * n + c] === SLASH) g++;
    if (val[r * n + c - 1] === SLASH) g++;
    if (val[r * n + c] === BACK) g++;
    return g;
  }

  // True if a line ends at an inner corner with all four cells known.
  function lineEnds(n, val) {
    for (let r = 1; r < n; r++) for (let c = 1; c < n; c++) {
      const cells = [(r - 1) * n + c - 1, (r - 1) * n + c, r * n + c - 1, r * n + c];
      if (cells.every((k) => val[k]) && cornerLines(n, val, r, c) === 1) return true;
    }
    return false;
  }

  // Quarters of known cell k that touch an unknown cell.
  function openSides(n, val, k) {
    const c = k % n, out = [];
    if (k >= n && !val[k - n]) out.push(4 * k);
    if (c < n - 1 && !val[k + 1]) out.push(4 * k + 1);
    if (k < n * (n - 1) && !val[k + n]) out.push(4 * k + 2);
    if (c > 0 && !val[k - 1]) out.push(4 * k + 3);
    return out;
  }

  // Regions of the known cells: their numbers and whether they touch an
  // unknown cell. Null if a region has a number twice.
  function knownRegions(p, val) {
    const { n, num } = p;
    const find = quarterGroups(n, val), groups = new Map();
    const group = (x) => {
      const id = find(x);
      if (!groups.has(id)) groups.set(id, { nums: new Set(), open: false });
      return groups.get(id);
    };
    for (let k = 0; k < n * n; k++) {
      if (!val[k]) continue;
      for (let q = 0; q < 4; q++) group(4 * k + q);
      for (const x of openSides(n, val, k)) group(x).open = true;
      const nums = group(4 * k).nums;
      if (nums.has(num[k])) return null;
      if (num[k]) nums.add(num[k]);
    }
    return groups;
  }

  // Problems with the known cells: a line that ends, a region with a
  // number twice, a closed region without each number once. Null if
  // none.
  function broken(p, val) {
    if (lineEnds(p.n, val)) return 'end';
    const groups = knownRegions(p, val);
    if (!groups) return 'twice';
    for (const g of groups.values()) if (!g.open && g.nums.size !== p.N) return 'size';
    return null;
  }

  // --- Solver --------------------------------------------------------

  // All answers (up to stopAt) in reading order, checking each corner and
  // the regions as soon as the cells are known.
  function solve(p, stopAt = 2, maxNodes = 400000) {
    const { n, num, fixed } = p, val = new Uint8Array(n * n), solutions = [];
    let nodes = 0;
    const rec = (k) => {
      if (solutions.length >= stopAt || ++nodes > maxNodes) return;
      if (k === n * n) { solutions.push(Uint8Array.from(val)); return; }
      let opts = [SLASH, BACK, NONE];
      if (num[k]) opts = [NONE];
      else if (fixed[k]) opts = [fixed[k]];
      for (const v of opts) {
        val[k] = v;
        if (!broken(p, val)) rec(k + 1);
      }
      val[k] = 0;
    };
    rec(0);
    return { solutions, capped: nodes > maxNodes };
  }

  // --- Making a board ------------------------------------------------

  // A random walk of lines from the edge until it meets the edge or
  // another line. Null if it gets stuck.
  function walk(n, val) {
    const side = Math.floor(Math.random() * 4), i = 1 + Math.floor(Math.random() * (n - 1));
    let [r, c] = [[0, i], [n, i], [i, 0], [i, n]][side];
    const t = Uint8Array.from(val), seen = new Set([r * (n + 1) + c]);
    const cellOf = (r1, c1) => Math.min(r, r1) * n + Math.min(c, c1);
    for (let step = 0; step < 4 * n; step++) {
      const moves = [[1, 1], [1, -1], [-1, 1], [-1, -1]].filter(([dr, dc]) => {
        const r1 = r + dr, c1 = c + dc;
        return r1 >= 0 && c1 >= 0 && r1 <= n && c1 <= n && !t[cellOf(r1, c1)];
      });
      if (!moves.length) return null;
      const [dr, dc] = moves[Math.floor(Math.random() * moves.length)];
      t[cellOf(r + dr, c + dc)] = dr === dc ? BACK : SLASH;
      r += dr; c += dc;
      const edge = r === 0 || c === 0 || r === n || c === n;
      if (edge || seen.has(r * (n + 1) + c) || cornerLines(n, t, r, c) > 1) return t;
      seen.add(r * (n + 1) + c);
    }
    return null;
  }

  // Regions of a full board: lists of cells without a line.
  function regionsOf(n, val) {
    const find = quarterGroups(n, val), regs = new Map();
    for (let k = 0; k < n * n; k++) {
      for (let q = 0; q < 4; q++) if (!regs.has(find(4 * k + q))) regs.set(find(4 * k + q), []);
      if (val[k] === NONE) regs.get(find(4 * k)).push(k);
    }
    return [...regs.values()];
  }

  // Lines with `want` regions, each with room for N numbers.
  function randomLines(n, N, want) {
    for (;;) {
      let val = new Uint8Array(n * n).fill(NONE);
      for (let t = 0; t < 60; t++) {
        const next = walk(n, val.map((v) => (v === NONE ? 0 : v)));
        const full = next?.map((v) => v || NONE);
        if (full && noEnds(n, full) && regionsOf(n, full).every((r) => r.length >= N)) val = full;
        if (regionsOf(n, val).length >= want) return val;
      }
    }
  }

  function noEnds(n, val) {
    for (let r = 1; r < n; r++) for (let c = 1; c < n; c++) if (cornerLines(n, val, r, c) === 1) return false;
    return true;
  }

  const SIZES = { 5: [4, 3], 6: [4, 4], 7: [5, 4] };

  // Random lines, and in each region the numbers 1 to N on random cells.
  function make(n) {
    const [N, want] = SIZES[n];
    const answer = randomLines(n, N, want);
    const num = new Uint8Array(n * n);
    for (const cells of regionsOf(n, answer)) PuzzleShell.shuffle(cells).slice(0, N).forEach((k, i) => { num[k] = i + 1; });
    return { n, N, num, fixed: new Uint8Array(n * n), solution: answer };
  }

  // --- Hints ---------------------------------------------------------

  function hintSetup(p, s) {
    const { n, num, fixed } = p, N2 = n * n;
    const name = (k) => PuzzleShell.cellName(k, n);
    const cand = Array.from({ length: N2 }, (_, k) => {
      if (num[k]) return [NONE];
      if (fixed[k]) return [fixed[k]];
      return s[k] ? [s[k]] : [SLASH, BACK, NONE];
    });
    const units = [];
    for (let r = 1; r < n; r++) for (let c = 1; c < n; c++) {
      const cells = [(r - 1) * n + c - 1, (r - 1) * n + c, r * n + c - 1, r * n + c];
      units.push({
        name: `the corner at the bottom right of ${name(cells[0])}`,
        cells,
        ok: (get, full) => !full || cornerLines(n, Array.from({ length: N2 }, (_, k) => get(k)), r, c) !== 1,
      });
    }
    for (let k = 0; k < N2; k++) if (cand[k].length > 1) units.push(regionUnit(p, k, name));
    return { cand, units, name, say: (v) => SAY[v], maxWays: 20000 };
  }

  // Cell k by the regions: with the cells known so far, a value must not
  // put a number twice in a region or close a region without 1 to N.
  function regionUnit(p, k, name) {
    return {
      name: `the regions around ${name(k)}`,
      cells: [k],
      ways(cand) {
        const val = cand.map((c) => (c.length === 1 ? c[0] : 0));
        const ok = cand[k].filter((v) => { val[k] = v; return !broken(p, val); });
        return { any: ok.length > 0, seen: [new Set(ok)] };
      },
    };
  }

  // The line or dot of value v in the cell at (x, y).
  function drawValue(g, x, y, s, v, cls) {
    if (v === SLASH) el('line', { x1: x + s, y1: y, x2: x, y2: y + s, class: 'sp-line' + cls }, g);
    if (v === BACK) el('line', { x1: x, y1: y, x2: x + s, y2: y + s, class: 'sp-line' + cls }, g);
    if (v === NONE) el('circle', { cx: x + s / 2, cy: y + s / 2, r: s * 0.07, class: 'sp-dot' + cls }, g);
  }

  // g: per cell '.', or its number. f: per cell 0, or its given value.
  Cells.startGame({
    id: 'slash-pack',
    name: 'Slash Pack',
    rules: 'Draw diagonal lines in some cells to cut the grid into regions. Each region holds the numbers 1 to N exactly once ' +
      '(N is the largest number). Lines never end inside the grid. Cells with a number have no line. ' +
      'Grey lines and dots are given.',
    controls: String.raw`Click a cell for "/", again for "\", again for a dot (no line), again to clear. Right click cycles the other way.`,
    size: { min: 5, max: 7, def: 6 },
    solvedText: 'Every region is packed — nicely done.',
    order: [0, SLASH, BACK, NONE],
    clue: (p, k) => p.num[k] > 0,
    make,
    solve,
    setup: hintSetup,
    say: SAY,
    wrong: 'This cell is wrong.',
    prefix: 'sp',
    cellPx: [30, 52],
    drawClue(g, p, k, x, y, s) {
      el('text', { x: x + s / 2, y: y + s / 2, 'font-size': s * 0.5, class: 'pt-clue sp-num' }, g).textContent = p.num[k];
    },
    drawValue,
    encode: (p) => ({ n: p.n, N: p.N, g: Array.from(p.num, (v) => v || '.').join(''), f: p.fixed.join('') }),
    parse(d) {
      const n = Cells.parseGrid(d, ['g', 'f'], { g: /^[.1-9]*$/, f: /^[0-3]*$/ }), N = d.N;
      if (!Number.isInteger(N) || N < 1 || N > 9) throw new Error('Invalid size');
      return { n, N, num: Uint8Array.from(String(d.g), (x) => (x === '.' ? 0 : Number(x))), fixed: Uint8Array.from(String(d.f), Number) };
    },
  });
})();
