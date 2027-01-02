// Turf. Shade some cells; the grid splits into shaded and white regions
// (cells of one colour joined by their sides). Every region holds at
// least one number. One number in it is the region's size; any other
// number tells how many white cells are in the 3×3 block around it
// (itself included). Numbered cells may be shaded or white.
// Built on the shared Binary game page (YES = shaded).

(() => {
  const { UNKNOWN, YES, NO } = Binary;

  function model(p) {
    const { R, C, clues } = p;
    const N = R * C;
    const nb = (k) => {
      const r = Math.floor(k / C), c = k % C, out = [];
      if (r > 0) out.push(k - C);
      if (r < R - 1) out.push(k + C);
      if (c > 0) out.push(k - 1);
      if (c < C - 1) out.push(k + 1);
      return out;
    };
    const box = Array.from({ length: N }, (_, k) => {
      const r = Math.floor(k / C), c = k % C, out = [];
      for (let a = r - 1; a <= r + 1; a++) for (let b = c - 1; b <= c + 1; b++) if (a >= 0 && b >= 0 && a < R && b < C) out.push(a * C + b);
      return out;
    });
    // White count around k: exact, or -1 if not known yet.
    const around = (s, k) => (box[k].some((j) => s[j] === UNKNOWN) ? -1 : box[k].filter((j) => s[j] === NO).length);
    // Numbered cells show their colour (p.shade: YES, NO or 0).
    const cons = [];
    if (p.shade) p.shade.forEach((v, k) => { if (v) cons.push({ cells: [k], min: v === YES ? 1 : 0, max: v === YES ? 1 : 0, why: () => 'The board shows this colour.' }); });
    // The broken rule of the last failed check, for the hint text.
    let why = '';
    const fail = (text) => { why = text; return false; };
    const cname = (k) => PuzzleShell.cellName(k, C);
    // Region of the same colour as k, marked in seen.
    function regionAt(s, seen, k) {
      const col = s[k];
      const cells = [k];
      seen[k] = 1;
      for (const cur of cells) for (const j of nb(cur)) if (!seen[j] && s[j] === col) { seen[j] = 1; cells.push(j); }
      return cells;
    }
    // A number that can not be its 3×3 count must be the region size.
    function countsOk(s, nums, cells, reach) {
      for (const y of nums) {
        const w = box[y].filter((j) => s[j] === NO).length, u = box[y].filter((j) => s[j] === UNKNOWN).length;
        if (w <= clues[y] && w + u >= clues[y]) continue;
        if (cells.length > clues[y]) return fail(`the ${clues[y]} at ${cname(y)} can not count the white cells around it, and its region is bigger than ${clues[y]}`);
        if (reach.size < clues[y]) return fail(`the ${clues[y]} at ${cname(y)} can not count the white cells around it, and its region can not grow to ${clues[y]} cells`);
      }
      return true;
    }
    // A closed region: some number is the size; all others match their 3×3 count.
    function closedOk(s, k, nums, cells) {
      if (!nums.length) return fail(`the region at ${cname(k)} is closed without a number`);
      const counts = (x) => nums.every((y) => {
        if (y === x) return true;
        const a = around(s, y);
        return a < 0 || a === clues[y];
      });
      const fits = nums.some((x) => clues[x] === cells.length && counts(x));
      return fits || fail(`no number in the region at ${cname(k)} fits its size of ${cells.length}`);
    }
    function regionOk(s, done, k, cells) {
      const col = s[k];
      const nums = cells.filter((x) => clues[x]);
      const closed = done || cells.every((x) => nb(x).every((j) => s[j] !== UNKNOWN));
      // The most the region can grow: through its colour and open cells.
      const reach = new Set(cells);
      for (const cur of reach) for (const j of nb(cur)) if (s[j] === col || s[j] === UNKNOWN) reach.add(j);
      // It needs a number in reach.
      if (![...reach].some((x) => clues[x])) return fail(`the region at ${cname(k)} can not reach any number`);
      if (!countsOk(s, nums, cells, reach)) return false;
      return !closed || closedOk(s, k, nums, cells);
    }
    function check(s, done) {
      const seen = new Uint8Array(N);
      for (let k = 0; k < N; k++) {
        if (seen[k] || s[k] === UNKNOWN) continue;
        if (!regionOk(s, done, k, regionAt(s, seen, k))) return false;
      }
      return true;
    }
    const whyBroken = (s) => (check(s, !s.includes(UNKNOWN)) === false ? `Now ${why}.` : '');
    const name = (k) => PuzzleShell.cellName(k, C);
    // The region of k (cells of its colour joined to it) and how far it
    // can grow (through its colour and open cells).
    function regionOf(s, k) {
      const cells = [k];
      const seen = new Set(cells);
      for (const cur of cells) for (const j of nb(cur)) if (!seen.has(j) && s[j] === s[k]) { seen.add(j); cells.push(j); }
      const reach = new Set(cells);
      for (const cur of reach) for (const j of nb(cur)) if (s[j] === s[k] || s[j] === UNKNOWN) reach.add(j);
      return { cells, reach };
    }
    // Settles the role of a number, like a person:
    //  - its region is already bigger, or can not grow to it: it counts
    //    the white cells around it;
    //  - it can not be that count: it is the size, so a full region is
    //    closed off.
    function propagate(s, log) {
      for (let y = 0; y < N; y++) {
        if (!clues[y] || s[y] === UNKNOWN) continue;
        const r = roleStep(s, log, y);
        if (r) return r;
      }
      return 0;
    }
    // The role steps for the number at y. Returns cells set, or 0.
    function roleStep(s, log, y) {
      const v = clues[y];
      const open = box[y].filter((j) => s[j] === UNKNOWN);
      const w = box[y].filter((j) => s[j] === NO).length;
      const { cells, reach } = regionOf(s, y);
      const canCount = w <= v && w + open.length >= v;
      const notSize = cells.length > v || reach.size < v;
      if (open.length && notSize && canCount && (w === v || w + open.length === v)) return countStep(s, log, y, open, w === v ? YES : NO, cells.length > v);
      if (canCount || cells.length !== v) return 0;
      return sizeStep(s, log, y, cells);
    }
    // The number can not be its region's size, so it counts the white
    // cells in its block: the open ones all get value `to`.
    function countStep(s, log, y, open, to, tooBig) {
      const v = clues[y];
      for (const j of open) s[j] = to;
      const why = tooBig ? `its region is already bigger than ${v}` : `its region can not grow to ${v} cells`;
      if (log) log.push({ cells: open, v: to, at: y, reason: `The ${v} at ${name(y)} is not its region's size: ${why}. So it counts ${PuzzleShell.plural(v, 'white cell')} around it, and the rest of its 3×3 block is ${to === YES ? 'shaded' : 'white'}.` });
      return open.length;
    }
    // The number can not count, so it is the size of its full region:
    // close the region off.
    function sizeStep(s, log, y, cells) {
      const v = clues[y];
      const edge = [...new Set(cells.flatMap((x) => nb(x)))].filter((j) => s[j] === UNKNOWN);
      if (!edge.length) return 0;
      const to = s[y] === YES ? NO : YES;
      for (const j of edge) s[j] = to;
      if (log) log.push({ cells: edge, v: to, at: y, reason: `The ${v} at ${name(y)} can not count the white cells around it, so it is its region's size. The region has ${PuzzleShell.plural(v, 'cell')}, so it is closed off.` });
      return edge.length;
    }
    return { N, cons, check, propagate, whyBroken };
  }

  const sides4 = (R, C, k) => {
    const r = Math.floor(k / C), c = k % C;
    return [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]].filter(([a, b]) => a >= 0 && b >= 0 && a < R && b < C).map(([a, b]) => a * C + b);
  };

  // Random colours, smoothed a little so regions are not all tiny.
  function randomColours(R, C) {
    const N = R * C;
    const sol = new Uint8Array(N);
    for (let k = 0; k < N; k++) sol[k] = Math.random() < 0.5 ? YES : NO;
    for (let t = 0; t < 2 * N; t++) {
      const k = Math.floor(Math.random() * N);
      const nbs = sides4(R, C, k).map((j) => sol[j]);
      const yes = nbs.filter((v) => v === YES).length;
      if (yes * 2 > nbs.length) sol[k] = YES; else if (yes * 2 < nbs.length) sol[k] = NO;
    }
    return sol;
  }

  // Regions of one colour.
  function regionsOf(R, C, sol) {
    const N = R * C;
    const id = new Int32Array(N).fill(-1);
    const regions = [];
    for (let k = 0; k < N; k++) {
      if (id[k] >= 0) continue;
      const cells = [k];
      id[k] = regions.length;
      for (const cur of cells) for (const j of sides4(R, C, cur)) if (id[j] < 0 && sol[j] === sol[k]) { id[j] = regions.length; cells.push(j); }
      regions.push(cells);
    }
    return regions;
  }

  // A size clue per region, and count clues everywhere at first; the
  // thinning drops the ones logic does not need.
  function allClues(R, C, sol, regions) {
    const clues = new Int16Array(R * C);
    const white = (k) => {
      const r = Math.floor(k / C), c = k % C;
      let w = 0;
      for (let a = Math.max(0, r - 1); a <= Math.min(R - 1, r + 1); a++) for (let b = Math.max(0, c - 1); b <= Math.min(C - 1, c + 1); b++) if (sol[a * C + b] === NO) w++;
      return w;
    };
    for (const cells of regions) {
      clues[cells[Math.floor(Math.random() * cells.length)]] = cells.length;
      for (const k of cells) if (!clues[k] && white(k)) clues[k] = white(k);
    }
    return clues;
  }

  function thinCounts(p, sol, regions, unique, deadline) {
    const { clues, shade } = p, shown = clues.slice();
    const sizeClue = new Set(regions.map((cells) => cells.find((k) => clues[k] === cells.length)));
    for (const k of PuzzleShell.shuffle([...clues.keys()])) {
      if (!clues[k] || sizeClue.has(k)) continue;
      const keep = clues[k];
      clues[k] = 0;
      shade[k] = 0;
      if (!unique()) { clues[k] = keep; shade[k] = sol[k]; }
      if (Date.now() > deadline + 3000) break;
    }
    const gone = [...clues.keys()].filter((k) => clues[k] !== shown[k]);
    PuzzleShell.giveBack(gone.map((k) => () => { clues[k] = shown[k]; shade[k] = sol[k]; }));
  }

  function generate(n) {
    const deadline = PuzzleShell.makeUntil(8000);
    while (Date.now() < deadline) {
      const R = n, C = n;
      const sol = randomColours(R, C);
      const regions = regionsOf(R, C, sol);
      // Not all in one colour: that is no puzzle.
      if (regions.length < 2 || regions.some((c) => c.length > 30)) continue;
      const clues = allClues(R, C, sol, regions);
      // Numbered cells show their colour: without it a person can not
      // start, as a number may be a size or a count.
      const shade = Uint8Array.from(sol, (v, k) => (clues[k] ? v : 0));
      const p = { R, C, clues, shade };
      const unique = () => Binary.isUnique(model(p), Binary.lastResort(deadline));
      if (!unique()) continue;
      thinCounts(p, sol, regions, unique, deadline);
      p.solution = sol;
      return p;
    }
    return null;
  }

  Binary.startGame({
    id: 'turf',
    name: 'Turf',
    rules: 'Shade some cells. The grid splits into shaded and white regions (cells of one colour joined by their sides). ' +
      'Every region holds at least one number. One number in it is the region\'s size; any other number tells how many ' +
      'white cells are in the 3×3 block around it, itself included. Numbered cells may be shaded or white; the board shows which.',
    controls: 'Click a cell to shade it, click again to mark it white. Right click cycles the other way.',
    size: { min: 4, max: 8, def: 5 },
    solvedText: 'Every patch of turf in place — nicely done.',
    generate,
    encode: (p) => ({ r: p.R, c: p.C, g: Array.from(p.clues).join(','), h: Array.from(p.shade || []).join('') }),
    decode(d) {
      const R = d?.r, C = d?.c;
      if (![R, C].every((x) => Number.isInteger(x) && x >= 3 && x <= 20)) throw new Error('Invalid board size');
      const clues = Int16Array.from(String(d.g).split(','), Number);
      if (clues.length !== R * C) throw new Error('Invalid clues');
      // Older links have no colours.
      if (d.h && (d.h.length !== R * C || !/^[012]+$/.test(d.h))) throw new Error('Invalid colours');
      const shade = d.h ? Uint8Array.from(d.h, Number) : new Uint8Array(R * C);
      return { R, C, clues, shade };
    },
    model,
    fixed: (p, k) => p.shade?.[k] || 0,
    draw(p, k, el) { if (p.clues[k]) el.textContent = p.clues[k]; },
    noun: 'shaded cell', noNoun: 'white cell',
    className: 'nb-board',
  });
})();
