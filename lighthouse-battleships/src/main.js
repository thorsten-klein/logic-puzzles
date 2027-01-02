// Lighthouse Battleships. Find the fleet. Ships are straight lines of
// cells and never touch each other, not even at a corner. A lighthouse
// (a number) tells how many ship cells lie in its row and its column
// together. Ships never touch a lighthouse, not even at a corner. Some
// cells may be revealed. Built on the shared Binary game page.
// p.light: 0 none, v + 1 lighthouse with number v.

(() => {
  const { YES, NO } = Binary;

  function fleetFor(n) {
    if (n <= 6) return [3, 2, 1, 1];
    if (n <= 8) return [3, 2, 2, 1, 1];
    return [4, 3, 2, 2, 1, 1];
  }

  // Ship runs: straight runs of YES cells. A run is closed when no
  // ship cell can be added (water or border at every free end).
  // Is the run of len cells at k closed by water (or the edge) on all
  // sides along its line?
  function runClosed(R, C, s, k, len, horiz) {
    const water = (r, c) => r < 0 || c < 0 || r >= R || c >= C || s[r * C + c] === NO;
    const r = Math.floor(k / C), c = k % C;
    if (horiz) return water(r, c - 1) && water(r, c + len);
    const vert = r + 1 < R && s[k + C] === YES;
    if (vert) return water(r - 1, c) && water(r + len, c);
    return water(r, c - 1) && water(r, c + 1) && water(r - 1, c) && water(r + 1, c);
  }

  function runs(R, C, s) {
    const out = [];
    const seen = new Uint8Array(R * C);
    for (let k = 0; k < R * C; k++) {
      if (s[k] !== YES || seen[k]) continue;
      const r = Math.floor(k / C), c = k % C;
      const horiz = c + 1 < C && s[k + 1] === YES;
      const step = horiz ? 1 : C, room = horiz ? C - c : R - r;
      let len = 0;
      while (len < room && s[k + len * step] === YES) {
        seen[k + len * step] = 1;
        len++;
      }
      out.push({ len, closed: runClosed(R, C, s, k, len, horiz) });
    }
    return out;
  }

  // The cells around k (3×3, k included) and the cells in its row and
  // column (k left out).
  function boxOf(R, C, k) {
    const r = Math.floor(k / C), c = k % C, out = [];
    for (let a = Math.max(0, r - 1); a <= Math.min(R - 1, r + 1); a++) for (let b = Math.max(0, c - 1); b <= Math.min(C - 1, c + 1); b++) out.push(a * C + b);
    return out;
  }
  function lineOf(R, C, k) {
    const r = Math.floor(k / C), c = k % C, out = [];
    for (let i = 0; i < C; i++) if (i !== c) out.push(r * C + i);
    for (let i = 0; i < R; i++) if (i !== r) out.push(i * C + c);
    return out;
  }

  // Ship lengths fit the fleet: closed runs (all runs when done) use up
  // ships of their length.
  function fleetOk(R, C, fleet, s, done) {
    const maxLen = Math.max(...fleet);
    const left = new Map();
    for (const L of fleet) left.set(L, (left.get(L) || 0) + 1);
    for (const run of runs(R, C, s)) {
      if (run.len > maxLen) return Binary.fail(`there is a ship of ${run.len} cells, longer than any in the fleet`);
      if (!run.closed && !done) continue;
      if (!left.get(run.len)) return Binary.fail(`there are too many ships of ${PuzzleShell.plural(run.len, 'cell')}`);
      left.set(run.len, left.get(run.len) - 1);
    }
    return !done || [...left.values()].every((x) => x === 0) || Binary.fail('a ship of the fleet is missing');
  }

  function model(p) {
    const { R, C, light, given, fleet } = p;
    const cons = [];
    for (let k = 0; k < R * C; k++) {
      if (given[k]) cons.push({ cells: [k], min: given[k] === YES ? 1 : 0, max: given[k] === YES ? 1 : 0 });
    }
    for (let k = 0; k < R * C; k++) {
      if (!light[k]) continue;
      const v = light[k] - 1;
      cons.push({ cells: boxOf(R, C, k), min: 0, max: 0, why: () => 'Ships never touch a lighthouse.' });
      const line = lineOf(R, C, k);
      cons.push({ cells: line, min: v, max: v, area: line, why: (x) => (x === YES ? `This lighthouse sees ${v} ship cells; they must fill the open cells.` : `This lighthouse already sees its ${v} ship cells. The rest is water.`) });
    }
    for (let r = 0; r < R - 1; r++) for (let c = 0; c < C - 1; c++) {
      const k = r * C + c;
      const why = () => 'Ships may not touch at a corner. This cell is water.';
      cons.push({ cells: [k, k + C + 1], min: 0, max: 1, why }, { cells: [k + 1, k + C], min: 0, max: 1, why });
    }
    const check = (s, done) => fleetOk(R, C, fleet, s, done);
    return { N: R * C, cons, check };
  }

  function placeFleet(n, fleet) {
    const ship = new Uint8Array(n * n);
    const free = (cells) => cells.every((k) => {
      const r = Math.floor(k / n), c = k % n;
      for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
        const nr = r + dr, nc = c + dc;
        if (nr >= 0 && nc >= 0 && nr < n && nc < n && ship[nr * n + nc]) return false;
      }
      return true;
    });
    for (const L of fleet) {
      let placed = false;
      for (let t = 0; t < 200 && !placed; t++) {
        const horiz = Math.random() < 0.5;
        const r = Math.floor(Math.random() * (horiz ? n : n - L + 1));
        const c = Math.floor(Math.random() * (horiz ? n - L + 1 : n));
        const cells = Array.from({ length: L }, (_, i) => (horiz ? r * n + c + i : (r + i) * n + c));
        if (free(cells)) { cells.forEach((k) => { ship[k] = 1; }); placed = true; }
      }
      if (!placed) return null;
    }
    return ship;
  }

  // Reveal cells where another answer differs, until unique.
  function addReveals(p, sol) {
    PuzzleShell.addGivens(p.given, sol, () => Binary.solve(model(p), 2, 20000), { skip: (k) => p.light[k], limit: sol.length });
  }

  function generate(n) {
    const fleet = fleetFor(n);
    let ship = null;
    while (!ship) ship = placeFleet(n, fleet);
    const sol = Uint8Array.from(ship, (x) => (x ? YES : NO));
    // Lighthouses on water cells away from all ships.
    const light = new Uint8Array(n * n);
    const spots = PuzzleShell.shuffle([...new Array(n * n).keys()].filter((k) => !boxOf(n, n, k).some((j) => ship[j])));
    for (const k of spots.slice(0, Math.round(n * n / 4))) light[k] = lineOf(n, n, k).reduce((v, j) => v + ship[j], 0) + 1;
    if (light.filter(Boolean).length < 3) return generate(n);
    const p = { R: n, C: n, light, fleet, given: new Uint8Array(n * n) };
    addReveals(p, sol);
    // Drop reveals that are not needed.
    for (const k of PuzzleShell.shuffle([...sol.keys()])) {
      if (!p.given[k]) continue;
      p.given[k] = 0;
      const res = Binary.solve(model(p), 2, 20000);
      if (res.solutions.length !== 1 || res.capped) p.given[k] = sol[k];
    }
    PuzzleShell.addClues(p.given, sol.map((v, k) => (p.light[k] ? 0 : v)));
    p.solution = sol;
    return p;
  }


  Binary.startGame({
    id: 'lighthouse-battleships',
    name: 'Lighthouse Battleships',
    rules: 'Find the hidden fleet (listed under the grid). Ships are straight lines of cells and never touch each other, ' +
      'not even at a corner. A lighthouse (orange circle with a number) tells how many ship cells lie in its row and its ' +
      'column together. Ships never touch a lighthouse, not even at a corner. Some cells may be revealed.',
    controls: 'Click a cell to mark a ship part, click again to mark water. Right click cycles the other way.',
    size: { min: 6, max: 15, def: 8 },
    solvedText: 'The lighthouses guided you home — nicely done.',
    generate,
    encode: (p) => ({ n: p.R, l: Array.from(p.light).join(','), g: Array.from(p.given).join('') }),
    decode(d) {
      const n = d?.n;
      if (!Number.isInteger(n) || n < 4 || n > 15) throw new Error('Invalid board size');
      const light = Uint8Array.from(String(d.l).split(','), Number);
      if (light.length !== n * n) throw new Error('Invalid lighthouses');
      if (typeof d.g !== 'string' || d.g.length !== n * n || !/^[012]+$/.test(d.g)) throw new Error('Invalid reveals');
      return { R: n, C: n, light, fleet: fleetFor(n), given: Uint8Array.from(d.g, Number) };
    },
    model,
    fixed: (p, k) => (p.light[k] ? NO : p.given[k]),
    draw(p, k, el) { if (p.light[k]) { el.classList.add('lh'); el.textContent = p.light[k] - 1; } },
    noun: 'ship part', noNoun: 'water cell',
    className: 'bs-board', yesClass: 'ship', noClass: 'water',
    below: (p) => 'Fleet: ' + p.fleet.map((L) => '■'.repeat(L)).join('  '),
  });

})();
