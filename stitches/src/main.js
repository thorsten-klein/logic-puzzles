// Stitches. Join every pair of neighbouring rooms with exactly one stitch:
// a short line between two cells that touch across the rooms' border. A
// cell holds at most one stitch end. A number at the edge tells how many
// stitch ends lie in that row or column.
// The Binary solver runs on candidate stitches (YES = stitch).

(() => {
  const { UNKNOWN, YES, NO } = Binary;

  function prepare(p) {
    const { n, room } = p;
    p.cands = [];
    for (let k = 0; k < n * n; k++) {
      const r = Math.floor(k / n), c = k % n;
      for (const j of [c < n - 1 ? k + 1 : -1, r < n - 1 ? k + n : -1]) if (j >= 0 && room[j] !== room[k]) p.cands.push([k, j]);
    }
    return p;
  }

  function model(p) {
    const { n, room, rowCnt, colCnt, cands } = p;
    const cons = [];
    // One stitch per pair of touching rooms.
    const pairs = new Map();
    cands.forEach(([a, b], i) => {
      const key = Math.min(room[a], room[b]) + ':' + Math.max(room[a], room[b]);
      if (!pairs.has(key)) pairs.set(key, []);
      pairs.get(key).push(i);
    });
    for (const cells of pairs.values()) cons.push({ cells, min: 1, max: 1, why: (v) => (v === YES ? 'These two rooms need one stitch, and only this place is left.' : 'These two rooms already have their stitch.') });
    // At most one stitch end per cell.
    const at = Array.from({ length: n * n }, () => []);
    cands.forEach(([a, b], i) => { at[a].push(i); at[b].push(i); });
    for (const cells of at) if (cells.length > 1) cons.push({ cells, min: 0, max: 1, why: () => 'A cell holds at most one stitch end.' });
    // Stitch ends per row and column (weighted: a stitch inside a row has two ends there).
    for (let i = 0; i < n; i++) {
      if (rowCnt[i] >= 0) {
        const cells = [], w = [];
        cands.forEach(([a, b], j) => { const e = (Math.floor(a / n) === i) + (Math.floor(b / n) === i); if (e) { cells.push(j); w.push(e); } });
        cons.push({ cells, w, min: rowCnt[i], max: rowCnt[i], why: () => `Row ${i + 1} needs ${rowCnt[i]} stitch ends.` });
      }
      if (colCnt[i] >= 0) {
        const cells = [], w = [];
        cands.forEach(([a, b], j) => { const e = (a % n === i) + (b % n === i); if (e) { cells.push(j); w.push(e); } });
        cons.push({ cells, w, min: colCnt[i], max: colCnt[i], why: () => `Column ${i + 1} needs ${colCnt[i]} stitch ends.` });
      }
    }
    return { N: cands.length, cons };
  }

  function generate(n) {
    const deadline = PuzzleShell.makeUntil(8000);
    while (Date.now() < deadline) {
      const N = n * n;
      const seeds = PuzzleShell.shuffle([...new Array(N).keys()]).slice(0, Math.round(N / 5));
      const room = PuzzleShell.growRegions(n, n, seeds.map((k) => [k]));
      const p = prepare({ n, room, rowCnt: new Int8Array(n).fill(-1), colCnt: new Int8Array(n).fill(-1) });
      const sol = Binary.randomFill(model(p), 0.5, 20);
      if (!sol) continue;
      p.rowCnt = new Int8Array(n);
      p.colCnt = new Int8Array(n);
      sol.forEach((v, i) => {
        if (v !== YES) return;
        for (const k of p.cands[i]) { p.rowCnt[Math.floor(k / n)]++; p.colCnt[k % n]++; }
      });
      const unique = () => Binary.isUnique(model(p));
      if (!unique()) continue;
      const rows = p.rowCnt.slice(), cols = p.colCnt.slice();
      for (const [arr, i] of PuzzleShell.shuffle([...new Array(n).keys()].flatMap((i) => [[p.rowCnt, i], [p.colCnt, i]]))) {
        const keep = arr[i];
        arr[i] = -1;
        if (!unique()) arr[i] = keep;
      }
      PuzzleShell.addClues(p.rowCnt, rows, p.colCnt, cols, PuzzleShell.FILLED);
      p.solution = sol;
      return p;
    }
    return null;
  }

  const NS = 'http://www.w3.org/2000/svg';
  const el = (name, attrs, parent) => {
    const e = document.createElementNS(NS, name);
    for (const a in attrs) e.setAttribute(a, attrs[a]);
    if (parent) parent.appendChild(e);
    return e;
  };

  // Grid and room walls.
  function drawWalls(g, n, room, o, s) {
    const cls = (a, b) => (room[a] === room[b] ? 'gx-grid' : 'gx-wall');
    const line = (x1, y1, x2, y2, a, b) => el('line', { x1: o + x1 * s, y1: o + y1 * s, x2: o + x2 * s, y2: o + y2 * s, class: cls(a, b) }, g);
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
      const k = r * n + c;
      if (c < n - 1) line(c + 1, r, c + 1, r + 1, k, k + 1);
      if (r < n - 1) line(c, r + 1, c + 1, r + 1, k, k + n);
    }
  }

  // Result marks of a stitch: ok, bad (wrong, or marked "no"), or miss
  // (not entered yet).
  function stitchClass(mine, want, result) {
    if (!result) return '';
    if (mine === YES) return want === YES ? ' ok' : ' bad';
    if (want !== YES) return '';
    return mine ? ' bad' : ' miss';
  }

  // The stitch from (x1, y1) to (x2, y2), or a cross when marked "no".
  function drawStitch(g, pos, v, cls, show, result, s) {
    const { x1, y1, x2, y2 } = pos;
    if (show) {
      el('line', { x1, y1, x2, y2, class: 'sti-line' + cls }, g);
      el('circle', { cx: x1, cy: y1, r: s * 0.12, class: 'sti-end' + cls }, g);
      el('circle', { cx: x2, cy: y2, r: s * 0.12, class: 'sti-end' + cls }, g);
    } else if (v === NO && !result) {
      const cx = (x1 + x2) / 2, cy = (y1 + y2) / 2, d = s * 0.09;
      el('path', { d: `M${cx - d} ${cy - d}L${cx + d} ${cy + d}M${cx + d} ${cy - d}L${cx - d} ${cy + d}`, class: 'lp-cross' }, g);
    }
  }

  // A wide hit line: click cycles forward, right click backward.
  function addStitchInput(g, pos, s, cycle) {
    const hit = el('line', { ...pos, class: 'gx-hit', 'stroke-width': s * 0.4 }, g);
    hit.addEventListener('click', () => cycle(false));
    hit.addEventListener('contextmenu', (ev) => { ev.preventDefault(); cycle(true); });
  }

  // Row and column numbers. On the playing board a number turns green
  // when its line has exactly that many stitch ends so far.
  function drawCounts(g, p, state, result, s) {
    const { n, rowCnt, colCnt } = p;
    const rowsNow = new Array(n).fill(0), colsNow = new Array(n).fill(0);
    if (!result) state.forEach((v, i) => { if (v === YES) for (const k of p.cands[i]) { rowsNow[Math.floor(k / n)]++; colsNow[k % n]++; } });
    const count = (now, want, bar, x, y) => {
      if (want < 0) return;
      const done = !result && now === want;
      if (done) el('rect', { ...bar, class: 'clue-bar' }, g);
      el('text', { x, y, 'font-size': s * 0.42, class: 'pt-clue' + (done ? ' done' : '') }, g).textContent = want;
    };
    for (let i = 0; i < n; i++) {
      const col = { x: s + i * s + 4, y: s - 5, width: s - 8, height: 4 };
      const row = { x: s - 5, y: s + i * s + 4, width: 4, height: s - 8 };
      count(colsNow[i], colCnt[i], col, s + i * s + s / 2, s / 2);
      count(rowsNow[i], rowCnt[i], row, s / 2, s + i * s + s / 2);
    }
  }

  function render(p, state, opts = {}) {
    const { n, room, cands, solution } = p;
    const { readonly, result, hint, onChange } = opts;
    const s = Math.max(26, Math.min(44, Math.floor((Math.min(window.innerWidth, 900) - 40) / (n + 1))));
    const W = (n + 1) * s;
    const svg = el('svg', { width: W + 4, height: W + 4, class: 'gx-board pt-board' + (readonly ? ' readonly' : '') });
    svg.hintGrid = { R: n, C: n, s, x: 2 + s, y: 2 + s };
    const g = el('g', { transform: 'translate(2 2)' }, svg);
    const ox = s, oy = s;
    el('rect', { x: ox, y: oy, width: n * s, height: n * s, class: 'gx-bg' }, g);
    drawWalls(g, n, room, ox, s);
    el('rect', { x: ox, y: oy, width: n * s, height: n * s, class: 'gx-frame' }, g);
    const xy = (k) => [ox + (k % n) * s + s / 2, oy + Math.floor(k / n) * s + s / 2];
    const hintSet = new Set(hint ? hint.cells : []);
    cands.forEach(([a, b], i) => {
      const [x1, y1] = xy(a), [x2, y2] = xy(b);
      const pos = { x1, y1, x2, y2 };
      const v = result ? solution[i] : state[i];
      let cls = stitchClass(state[i], solution[i], result);
      if (hintSet.has(i)) cls += ' hint';
      // The answer's stitches; on the result view also wrong ones (red).
      // A hinted stitch shows in the hint colour, also before it is drawn.
      drawStitch(g, pos, v, cls, v === YES || cls.includes('bad') || hintSet.has(i), result, s);
      if (!readonly) addStitchInput(g, pos, s, (back) => {
        const order = back ? [UNKNOWN, NO, YES] : [UNKNOWN, YES, NO];
        state[i] = order[(order.indexOf(state[i]) + 1) % 3];
        onChange();
      });
    });
    drawCounts(g, p, state, result, s);
    return svg;
  }

  // Hints: rule steps, then tries ("Suppose ... then a rule breaks").
  // A step names the pair of cells, like "B2–B3".
  function hints(p, state) {
    const name = (i) => p.cands[i].map((k) => PuzzleShell.cellName(k, p.n)).join('–');
    return Binary.hints(model(p), state, p.solution, 'stitch', 'cross', name);
  }

  PuzzleShell.start({
    id: 'stitches',
    name: 'Stitches',
    rules: 'Join every pair of neighbouring rooms with exactly one stitch: a short line between two cells that touch ' +
      'across the rooms\' border. A cell holds at most one stitch end. A number at the edge tells how many stitch ends ' +
      'lie in that row or column.',
    controls: 'Click between two cells of different rooms to place a stitch, again for a cross, again to clear. Right click cycles back.',
    size: { min: 4, max: 8, def: 6 },
    solvedText: 'Neatly sewn — nicely done.',
    generate,
    encode: (p) => ({ n: p.n, g: Array.from(p.room, (v) => v.toString(36).padStart(2, '0')).join(''), r: Array.from(p.rowCnt).join(','), c: Array.from(p.colCnt).join(',') }),
    decode(d) {
      const n = d?.n;
      if (!Number.isInteger(n) || n < 3 || n > 12) throw new Error('Invalid board size');
      if (typeof d.g !== 'string' || d.g.length !== 2 * n * n) throw new Error('Invalid rooms');
      const room = Int32Array.from({ length: n * n }, (_, k) => Number.parseInt(d.g.slice(2 * k, 2 * k + 2), 36));
      const p = prepare({ n, room, rowCnt: Int8Array.from(String(d.r).split(','), Number), colCnt: Int8Array.from(String(d.c).split(','), Number) });
      const m = model(p);
      const t = Binary.logicSolve(m);
      if (t && !t.includes(UNKNOWN)) { p.solution = t; return p; }
      const res = Binary.solve(m, 2, 50000, t || undefined);
      if (res.solutions.length !== 1) throw new Error('Puzzle has no unique solution');
      p.solution = res.solutions[0];
      return p;
    },
    newState: (p) => new Uint8Array(p.cands.length),
    saveState: (s) => Array.from(s).join(''),
    loadState(p, v) {
      const s = new Uint8Array(p.cands.length);
      if (typeof v === 'string' && v.length === s.length) for (let i = 0; i < s.length; i++) s[i] = Number(v[i]) % 3;
      return s;
    },
    render,
    check: (p, s) => s.every((v, i) => (v === YES) === (p.solution[i] === YES)),
    hints,
    applyHint(p, s, h) { for (const i of h.cells) s[i] = h.v; },
  });
})();
