// Kin-Kon-Kan. Put exactly one mirror (/ or \) in each room. A beam sent
// in at a lettered edge spot comes out at the spot with the same letter,
// and the number tells how many mirrors it bounces off on the way. Every
// mirror bounces at least one of these beams.
// p.clues: per edge spot (top 0..n-1, bottom n.., left 2n.., right 3n..)
// null or [letter index, bounces]. Cells: 0 none, 1 '/', 2 '\'.

(() => {
  const LET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

  function entry(n, pos) {
    const side = Math.floor(pos / n), i = pos % n;
    if (side === 0) return [0, i, 1, 0];
    if (side === 1) return [n - 1, i, -1, 0];
    if (side === 2) return [i, 0, 0, 1];
    return [i, n - 1, 0, -1];
  }
  // Follow a beam. known(k) false: stop with null. Returns { exit, bounces, hit }.
  function trace(n, mir, known, pos) {
    let [r, c, dr, dc] = entry(n, pos);
    let bounces = 0;
    const hit = [];
    // A beam from the edge always leaves again (its path can be walked
    // back), so this loop ends.
    for (;;) {
      if (r < 0) return { exit: c, bounces, hit };
      if (r >= n) return { exit: n + c, bounces, hit };
      if (c < 0) return { exit: 2 * n + r, bounces, hit };
      if (c >= n) return { exit: 3 * n + r, bounces, hit };
      const k = r * n + c;
      if (!known(k)) return null;
      if (mir[k] === 1) { [dr, dc] = [-dc, -dr]; bounces++; hit.push(k); }
      else if (mir[k] === 2) { [dr, dc] = [dc, dr]; bounces++; hit.push(k); }
      r += dr; c += dc;
    }
  }

  function prepare(p) {
    p.rooms = [];
    p.room.forEach((g, k) => { p.rooms[g] ??= []; p.rooms[g].push(k); });
    p.partner = new Int32Array(4 * p.n).fill(-1);
    p.clues.forEach((x, i) => {
      if (!x) return;
      p.clues.forEach((y, j) => { if (j !== i && y && y[0] === x[0]) p.partner[i] = j; });
    });
    return p;
  }

  function solve(p, stopAt = 2, maxNodes = 200000) {
    const { n, room, rooms, clues, partner } = p;
    const mir = new Uint8Array(n * n);
    const done = new Uint8Array(rooms.length);
    const out = [];
    let nodes = 0;
    const ok = (all) => {
      const known = (k) => done[room[k]];
      const hits = new Set();
      for (let i = 0; i < 4 * n; i++) {
        if (!clues[i] || partner[i] < i) continue;
        const t = trace(n, mir, known, i);
        if (!t) continue;
        if (t.exit !== partner[i] || t.bounces !== clues[i][1]) return false;
        t.hit.forEach((k) => hits.add(k));
      }
      if (all) for (let k = 0; k < n * n; k++) if (mir[k] && !hits.has(k)) return false;
      return true;
    };
    (function rec(g) {
      if (out.length >= stopAt || ++nodes > maxNodes) return;
      if (g === rooms.length) { if (ok(true)) { out.push(Uint8Array.from(mir)); } return; }
      for (const k of rooms[g]) for (const v of [1, 2]) {
        mir[k] = v;
        done[g] = 1;
        if (ok(false)) rec(g + 1);
        done[g] = 0;
        mir[k] = 0;
      }
    })(0);
    return { solutions: out, capped: nodes > maxNodes };
  }

  // All beams with at least one bounce, each pair once: [in, out, bounces].
  function beams(n, mir) {
    const pairs = [];
    for (let i = 0; i < 4 * n; i++) {
      const t = trace(n, mir, () => true, i);
      if (t && t.exit >= i && t.bounces) pairs.push([i, t.exit, t.bounces]);
    }
    return pairs;
  }

  // Every room has a mirror that one of the beams hits.
  function allHit(n, mir, rooms, list) {
    const h = new Set();
    for (const [a] of list) trace(n, mir, () => true, a).hit.forEach((k) => h.add(k));
    return rooms.every((cells) => cells.some((k) => mir[k] && h.has(k)));
  }

  // Drops beams while ok(list) holds; returns the kept list.
  function dropBeams(pairs, ok, deadline) {
    let list = pairs;
    for (const pr of PuzzleShell.shuffle(pairs.slice())) {
      const t = list.filter((x) => x !== pr);
      if (ok(t)) list = t;
      if (Date.now() > deadline + 3000) break;
    }
    return list;
  }

  function generate(n) {
    const deadline = PuzzleShell.makeUntil(8000);
    while (Date.now() < deadline) {
      const N = n * n;
      const seeds = PuzzleShell.shuffle([...new Array(N).keys()]).slice(0, Math.round(N / 5));
      const room = PuzzleShell.growRegions(n, n, seeds.map((k) => [k]));
      const rooms = [];
      room.forEach((g, k) => { rooms[g] ??= []; rooms[g].push(k); });
      const mir = new Uint8Array(N);
      for (const cells of rooms) mir[cells[Math.floor(Math.random() * cells.length)]] = 1 + Math.floor(Math.random() * 2);
      const pairs = beams(n, mir);
      if (!allHit(n, mir, rooms, pairs)) continue;
      const make = (list) => {
        const clues = new Array(4 * n).fill(null);
        list.forEach(([a, b, m], i) => { clues[a] = [i, m]; clues[b] = [i, m]; });
        return prepare({ n, room, clues });
      };
      const unique = (l) => { const r = solve(make(l), 2, 20000); return r.solutions.length === 1 && !r.capped; };
      if (!unique(pairs)) continue;
      const list = dropBeams(pairs, (t) => allHit(n, mir, rooms, t) && unique(t) && PuzzleShell.staysEasy(Object.assign(make(t), { solution: mir })), deadline);
      // Letters in reading order around the board.
      list.sort((a, b) => a[0] - b[0]);
      const p = make(list);
      PuzzleShell.giveBack(pairs.filter((x) => !list.includes(x)).map((x) => () => {
        list.push(x);
        list.sort((a, b) => a[0] - b[0]);
        p.clues = make(list).clues;
      }));
      p.solution = mir;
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

  // Room walls and grid lines between cells.
  function drawWalls(g, n, room, o, s) {
    const cls = (a, b) => (room[a] === room[b] ? 'gx-grid' : 'gx-wall');
    const line = (x1, y1, x2, y2, a, b) => el('line', { x1: o + x1 * s, y1: o + y1 * s, x2: o + x2 * s, y2: o + y2 * s, class: cls(a, b) }, g);
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
      const k = r * n + c;
      if (c < n - 1) line(c + 1, r, c + 1, r + 1, k, k + 1);
      if (r < n - 1) line(c, r + 1, c + 1, r + 1, k, k + n);
    }
  }

  // The mirror in the cell at (x, y), or on the result view a dot for a
  // wrong mirror. On the result view `check` holds the player's value
  // (mine) and the answer (want).
  function drawMirror(g, [x, y, s], v, check) {
    const d = s * 0.18;
    if (v) {
      const cls = check ? ' ' + PuzzleShell.resultClass(check.mine, check.want) : '';
      const [a, b] = v === 1 ? [[x + d, y + s - d], [x + s - d, y + d]] : [[x + d, y + d], [x + s - d, y + s - d]];
      el('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], class: 'kk-mirror' + cls }, g);
    } else if (check?.mine) {
      el('circle', { cx: x + s / 2, cy: y + s / 2, r: s * 0.1, class: 'kk-dot bad' }, g); // a mirror where none is
    }
  }

  // Click turns the mirror one way, right click the other way.
  function addCellInput(g, x, y, s, cycle) {
    const hit = el('rect', { x, y, width: s, height: s, fill: 'transparent' }, g);
    hit.style.cursor = 'pointer';
    hit.addEventListener('click', () => cycle(1));
    hit.addEventListener('contextmenu', (ev) => { ev.preventDefault(); cycle(2); });
  }

  // Edge labels.
  function drawLabels(g, n, clues, o, s) {
    clues.forEach((x, i) => {
      if (!x) return;
      const side = Math.floor(i / n), j = i % n;
      // Label spot by side: top, bottom, left, right.
      const [cx, cy] = [
        [o + j * s + s / 2, s / 2],
        [o + j * s + s / 2, o + n * s + s / 2],
        [s / 2, o + j * s + s / 2],
        [o + n * s + s / 2, o + j * s + s / 2],
      ][side];
      el('text', { x: cx, y: cy, 'font-size': s * 0.38, class: 'pt-clue kk-label' }, g).textContent = LET[x[0]] + x[1];
    });
  }

  function render(p, state, opts = {}) {
    const { n, room, clues, solution } = p;
    const { readonly, result, hint, onChange } = opts;
    const s = Math.max(28, Math.min(46, Math.floor((Math.min(window.innerWidth, 900) - 40) / (n + 2))));
    const W = (n + 2) * s;
    const svg = el('svg', { width: W, height: W, class: 'gx-board pt-board' + (readonly ? ' readonly' : '') });
    const g = el('g', {}, svg);
    const o = s;
    svg.hintGrid = { R: n, C: n, s, x: o, y: o };
    const hintSet = new Set(hint ? hint.cells : []);
    for (let k = 0; k < n * n; k++) {
      const x = o + (k % n) * s, y = o + Math.floor(k / n) * s;
      el('rect', { x, y, width: s, height: s, class: 'gx-bg kk-cell' + (hintSet.has(k) ? ' hint' : '') }, g);
    }
    drawWalls(g, n, room, o, s);
    el('rect', { x: o, y: o, width: n * s, height: n * s, class: 'gx-frame', fill: 'none' }, g);
    drawLabels(g, n, clues, o, s);
    for (let k = 0; k < n * n; k++) {
      const x = o + (k % n) * s, y = o + Math.floor(k / n) * s;
      drawMirror(g, [x, y, s], result ? solution[k] : state[k], result ? { mine: state[k], want: solution[k] } : null);
      if (!readonly) addCellInput(g, x, y, s, (step) => { state[k] = (state[k] + step) % 3; onChange(); });
    }
    return svg;
  }

  function hints(p, state) {
    for (let k = 0; k < state.length; k++) {
      if (state[k] && state[k] !== p.solution[k]) return [{ cells: [k], v: 0, reason: 'This mirror is wrong.' }];
    }
    const step = logicStep(p, state);
    if (step) return [{ cells: [step.k], v: step.v, reason: step.reason, details: step.details }];
    const k = p.solution.findIndex((v, i) => v && !state[i]);
    return k < 0 ? [] : [{ cells: [k], v: p.solution[k], reason: 'No simple step is left. This room\'s mirror is here.' }];
  }

  // Hints: each room is a unit with one mirror. Beams are traced as far
  // as the cells are known: a beam that ends at the wrong spot, or that
  // bounces too often, breaks the rules. In the hint search 3 = no mirror.
  const SAY = ['', 'a / mirror', String.raw`a \ mirror`, 'empty'];

  // Walks the beam sent in at spot i as far as the cells are known
  // (mir: 1 = /, 2 = \, else none). Returns the spot it leaves at (or
  // -1 when it runs into an unknown cell) and its bounces.
  function walkBeam(n, i, mir, known) {
    let [r, c, dr, dc] = entry(n, i);
    let b = 0;
    for (;;) {
      if (r < 0) return { out: c, b };
      if (r >= n) return { out: n + c, b };
      if (c < 0) return { out: 2 * n + r, b };
      if (c >= n) return { out: 3 * n + r, b };
      const k = r * n + c;
      if (!known(k)) return { out: -1, b };
      if (mir[k] === 1) { [dr, dc] = [-dc, -dr]; b++; } else if (mir[k] === 2) { [dr, dc] = [dc, dr]; b++; }
      r += dr; c += dc;
    }
  }

  function logicStep(p, state) {
    const { n, rooms, clues, partner } = p;
    const N = n * n;
    const cand = Array.from({ length: N }, (_, k) => (state[k] ? [state[k]] : [3, 1, 2]));
    const beamsOk = (get) => {
      const mir = Uint8Array.from({ length: N }, (_, k) => get(k) % 3);
      const known = (k) => get(k) > 0;
      for (let i = 0; i < 4 * n; i++) {
        if (!clues[i] || partner[i] < i) continue;
        const { out, b } = walkBeam(n, i, mir, known);
        if (b > clues[i][1]) return false;
        if (out >= 0 && (out !== partner[i] || b !== clues[i][1])) return false;
      }
      return true;
    };
    const units = rooms.map((cells) => ({
      name: `the room at ${PuzzleShell.cellName(cells[0], n)}`,
      cells,
      ok(get, full) {
        const m = cells.filter((k) => get(k) === 1 || get(k) === 2).length;
        if (m > 1 || (full && !m)) return false;
        return !full || beamsOk(get);
      },
    }));
    return PuzzleShell.unitHint({
      cand, units,
      name: (k) => PuzzleShell.cellName(k, n),
      say: (v) => SAY[v],
      want: (k, c) => c.length === 1 && c[0] !== 3 && !state[k],
    });
  }

  PuzzleShell.start({
    id: 'kin-kon-kan',
    name: 'Kin-Kon-Kan',
    rules: String.raw`Put exactly one mirror (/ or \) in each outlined room. A beam sent in at a lettered spot on the edge comes out ` +
      'at the other spot with the same letter, and the number tells how many mirrors it bounces off on the way. Every ' +
      'mirror bounces at least one of these beams.',
    controls: String.raw`Click a cell to cycle: /, \, empty. Right click cycles back.`,
    size: { min: 4, max: 7, def: 5 },
    solvedText: 'Every beam on target — nicely done.',
    generate,
    encode: (p) => ({ n: p.n, g: Array.from(p.room, (v) => v.toString(36).padStart(2, '0')).join(''),
      c: p.clues.map((x) => (x ? LET[x[0]] + x[1] : '')).join(',') }),
    decode(d) {
      const n = d?.n;
      if (!Number.isInteger(n) || n < 3 || n > 12) throw new Error('Invalid board size');
      if (typeof d.g !== 'string' || d.g.length !== 2 * n * n) throw new Error('Invalid rooms');
      const room = Int32Array.from({ length: n * n }, (_, k) => Number.parseInt(d.g.slice(2 * k, 2 * k + 2), 36));
      const parts = String(d.c).split(',');
      if (parts.length !== 4 * n) throw new Error('Invalid clues');
      const clues = parts.map((t) => (t ? [LET.indexOf(t[0]), Number(t.slice(1))] : null));
      const p = prepare({ n, room, clues });
      const res = solve(p, 2);
      if (res.solutions.length !== 1) throw new Error('Puzzle has no unique solution');
      p.solution = res.solutions[0];
      return p;
    },
    newState: (p) => new Uint8Array(p.n * p.n),
    saveState: (s) => Array.from(s).join(''),
    loadState(p, v) {
      const s = new Uint8Array(p.n * p.n);
      if (typeof v === 'string' && v.length === s.length) for (let k = 0; k < s.length; k++) s[k] = Number(v[k]) % 3;
      return s;
    },
    render,
    check: (p, s) => s.every((v, k) => v === p.solution[k]),
    hints,
    applyHint(p, s, h) { for (const k of h.cells) s[k] = h.v; },
  });
})();
