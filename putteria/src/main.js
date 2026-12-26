// Putteria. Put one number in each region, equal to the region's size.
// The same number never appears twice in a row or column, and numbered
// cells never touch by a side. Crossed cells hold no number.
// Built on the shared Binary game page (YES = number placed).

(() => {
  const { UNKNOWN, YES, NO } = Binary;

  function groups(region) {
    const out = [];
    region.forEach((g, k) => { out[g] ??= []; out[g].push(k); });
    return out;
  }

  // Cells of a line that share a region size: at most one number each.
  function sizeRule(cells, size, name, cons) {
    const bySize = new Map();
    for (const k of cells) {
      if (!bySize.has(size(k))) bySize.set(size(k), []);
      bySize.get(size(k)).push(k);
    }
    for (const [v, same] of bySize) if (same.length > 1) cons.push({ cells: same, min: 0, max: 1, area: same, why: () => `${name} already has a ${v}.` });
  }

  function model(p) {
    const { R, C, region, cross } = p;
    const list = groups(region);
    const size = (k) => list[region[k]].length;
    const cons = [];
    for (let k = 0; k < R * C; k++) if (cross[k]) cons.push({ cells: [k], min: 0, max: 0, why: () => 'A crossed cell holds no number.' });
    list.forEach((cells) => cons.push({ cells, min: 1, max: 1, area: cells,
      why: (v) => (v === YES ? 'This region needs its number, and only this cell is left.' : 'This region already has its number.') }));
    const why = () => 'Numbers never touch by a side.';
    for (let k = 0; k < R * C; k++) {
      if (k % C < C - 1) cons.push({ cells: [k, k + 1], min: 0, max: 1, why });
      if (k + C < R * C) cons.push({ cells: [k, k + C], min: 0, max: 1, why });
    }
    // One of each number per row and column.
    for (let i = 0; i < R; i++) sizeRule(Array.from({ length: C }, (_, c) => i * C + c), size, `Row ${i + 1}`, cons);
    for (let i = 0; i < C; i++) sizeRule(Array.from({ length: R }, (_, r) => r * C + i), size, `Column ${i + 1}`, cons);
    return { N: R * C, cons };
  }

  // Add crosses until logic alone solves it.
  function addCrosses(p, sol) {
    for (let left = sol.length; left > 0; left--) {
      const s = Binary.logicSolve(model(p));
      if (s && !s.includes(UNKNOWN)) return;
      const open = [...sol.keys()].filter((k) => s?.[k] === UNKNOWN && sol[k] === NO);
      if (!open.length) return;
      p.cross[open[Math.floor(Math.random() * open.length)]] = 1;
    }
  }

  function generate(n) {
    const deadline = PuzzleShell.makeUntil(6000);
    while (Date.now() < deadline) {
      const R = n, C = n;
      const seeds = PuzzleShell.shuffle([...new Array(R * C).keys()]).slice(0, Math.round((R * C) / 3.5));
      const region = PuzzleShell.growRegions(R, C, seeds.map((k) => [k]));
      if (groups(region).some((cells) => cells.length > n)) continue;
      const p = { R, C, region, cross: new Uint8Array(R * C) };
      const sol = Binary.randomFill(model(p), 0.3, 5);
      if (!sol) continue;
      addCrosses(p, sol);
      const s = Binary.logicSolve(model(p));
      if (!s || s.includes(UNKNOWN) || !s.every((v, k) => v === sol[k])) continue;
      Binary.thinClues(p.cross, 0, () => model(p));
      p.solution = sol;
      return p;
    }
    return null;
  }

  Binary.startGame({
    id: 'putteria',
    name: 'Putteria',
    rules: 'Put one number in each region, equal to the number of cells in that region. The same number never appears ' +
      'twice in a row or column. Numbered cells never touch by a side. Crossed cells hold no number.',
    controls: 'Click a cell to place its region\'s number, click again to mark it empty. Right click cycles the other way.',
    size: { min: 5, max: 9, def: 7 },
    solvedText: 'Every region numbered — nicely done.',
    generate,
    encode: (p) => ({ r: p.R, c: p.C, g: Array.from(p.region, (v) => v.toString(36).padStart(2, '0')).join(''), x: Array.from(p.cross).join('') }),
    decode(d) {
      const R = d?.r, C = d?.c;
      if (![R, C].every((x) => Number.isInteger(x) && x >= 3 && x <= 20)) throw new Error('Invalid board size');
      if (typeof d.g !== 'string' || d.g.length !== 2 * R * C) throw new Error('Invalid regions');
      if (typeof d.x !== 'string' || d.x.length !== R * C || !/^[01]+$/.test(d.x)) throw new Error('Invalid crosses');
      return { R, C, region: Int32Array.from({ length: R * C }, (_, k) => Number.parseInt(d.g.slice(2 * k, 2 * k + 2), 36)), cross: Uint8Array.from(d.x, Number) };
    },
    model,
    fixed: (p, k) => (p.cross[k] ? NO : 0),
    draw(p, k, el, v) {
      PuzzleShell.regionBorders(el, k, p.region, p.R, p.C);
      if (!p.sizes) p.sizes = groups(p.region).map((c) => c.length);
      if (p.cross[k]) el.classList.add('cross');
      else if (v === YES) el.textContent = p.sizes[p.region[k]];
    },
    noun: 'number', noNoun: 'empty cell',
    className: 'pz-regions pu-board', yesClass: 'num', noClass: 'dot',
  });
})();
