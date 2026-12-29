// Shared engine for puzzles where pieces slide in straight lines
// (Satogaeri, Rectslider, Kaero). Exposes the global `Moves`.
//
// A puzzle p has { R, C, pieces: [{ k, num, label }], room? } where k is
// the start cell, num the exact distance (-1 = any, 0 = stays) and label
// an optional letter. A move is the end cell. The track of a move is
// every cell from start to end. Tracks of different pieces never share a
// cell (so pieces never cross, pass or land on each other).
//
// cfg for startGame:
//   id, name, rules, size, solvedText, generate(n) -> p (with solution:
//   end cell per piece), encodeExtra / decodeExtra, partial(p, ends, done)
//   -> false if broken (ends: end cell or -1 per piece), pieceText(p, i),
//   cellClass(p, k) / cellText(p, k) optional, dark: true for black pieces,
//   noun ("circle") for hint texts, deduce(p, ways, api) optional: game
//   rules for hints. ways[i] lists the tracks { end, cells } piece i can
//   still take; api.strike(i, test, reason) removes the ways that match
//   (true if any), api.bad(reason) reports a broken board, api.at(i)
//   names a piece. deduce returns true when it changed something.

const Moves = (() => {
  // All tracks for piece i: [{ end, cells }].
  function options(p, i) {
    const { R, C, pieces } = p;
    const { k, num } = pieces[i];
    const r0 = Math.floor(k / C), c0 = k % C;
    const out = [];
    if (num <= 0) out.push({ end: k, cells: [k] });
    if (num === 0) return out;
    for (const [dr, dc] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
      const cells = [k];
      for (let d = 1; ; d++) {
        const r = r0 + dr * d, c = c0 + dc * d;
        if (r < 0 || c < 0 || r >= R || c >= C) break;
        cells.push(r * C + c);
        if (num < 0 || d === num) out.push({ end: r * C + c, cells: cells.slice() });
        if (num > 0 && d >= num) break;
      }
    }
    return out;
  }

  // Search: end cell per piece. partial(p, ends, done) prunes.
  function solve(p, partial, stopAt = 2, maxNodes = 100000, random = false) {
    const P = p.pieces.length;
    const used = new Int32Array(p.R * p.C).fill(-1);
    p.pieces.forEach((q, i) => { used[q.k] = i; });
    const opts = p.pieces.map((_, i) => options(p, i));
    const order = [...new Array(P).keys()].sort((a, b) => opts[a].length - opts[b].length);
    const ends = new Int32Array(P).fill(-1);
    const out = [];
    let nodes = 0;
    (function rec(t) {
      if (out.length >= stopAt || ++nodes > maxNodes) return;
      if (t === P) { if (partial(p, ends, true) !== false) { out.push(Int32Array.from(ends)); } return; }
      const i = order[t];
      for (const o of random ? PuzzleShell.shuffle(opts[i].slice()) : opts[i]) {
        if (o.cells.some((x) => used[x] >= 0 && used[x] !== i)) continue;
        o.cells.forEach((x) => { used[x] = i; });
        ends[i] = o.end;
        if (partial(p, ends, false) !== false) rec(t + 1);
        ends[i] = -1;
        o.cells.forEach((x) => { if (x !== p.pieces[i].k) used[x] = -1; });
        used[p.pieces[i].k] = i;
      }
    })(0);
    return { solutions: out, capped: nodes > maxNodes };
  }

  // For generators on an n×n board. A straight free track of d cells from
  // end in direction (dr, dc); null if it is blocked.
  function freeTrack(n, used, end, d, [dr, dc]) {
    const r0 = Math.floor(end / n), c0 = end % n;
    const track = [];
    for (let i = 1; i <= d; i++) {
      const r = r0 + dr * i, c = c0 + dc * i;
      if (r < 0 || c < 0 || r >= n || c >= n || used[r * n + c]) return null;
      track.push(r * n + c);
    }
    return track;
  }

  // A start for a piece that slides to `end`: { k, d } with d steps (0 with
  // chance `stay`, else 1 to 3). Marks the track in used; null if none fits.
  function placeOne(n, used, end, stay) {
    for (let t = 0; t < 20; t++) {
      const d = Math.random() < stay ? 0 : 1 + Math.floor(Math.random() * 3);
      const track = freeTrack(n, used, end, d, [[-1, 0], [1, 0], [0, -1], [0, 1]][Math.floor(Math.random() * 4)]);
      if (!track) continue;
      track.forEach((x) => { used[x] = 1; });
      return { k: d ? track[d - 1] : end, d };
    }
    return null;
  }

  // Starts for pieces that slide to each of `ends`; null if one does not fit.
  function placeTracks(n, used, ends, stay) {
    const out = [];
    for (const end of ends) {
      const one = placeOne(n, used, end, stay);
      if (!one) return null;
      out.push(one);
    }
    return out;
  }

  // Track cells of piece i when it ends at `end` (or null if not in line).
  function track(p, i, end) {
    const { C } = p;
    const k = p.pieces[i].k;
    const r0 = Math.floor(k / C), c0 = k % C, r1 = Math.floor(end / C), c1 = end % C;
    if (r0 !== r1 && c0 !== c1) return null;
    const cells = [];
    const dr = Math.sign(r1 - r0), dc = Math.sign(c1 - c0);
    for (let r = r0, c = c0; ; r += dr, c += dc) { cells.push(r * C + c); if (r === r1 && c === c1) break; }
    return cells;
  }

  // --- Hints from the board ------------------------------------------
  // Each piece keeps a list of ways (tracks) it can still take. Rules
  // strike ways out; a piece with one way left must take it. A game adds
  // its own rules with cfg.deduce(p, ways, api) (see `api` below).

  const nameOf = (p, k) => PuzzleShell.cellName(k, p.C);

  // Ways per piece on board s. A moved piece keeps the way it took.
  function waysOf(p, s) {
    const starts = new Set(p.pieces.map((q) => q.k));
    return p.pieces.map((q, i) => {
      if (s[i] !== q.k) return [{ end: s[i], cells: track(p, i, s[i]) }];
      return options(p, i).filter((o) => o.cells.every((x) => x === q.k || !starts.has(x)));
    });
  }

  // "stay", "go to B2 or C3", "stay or go to B2" for the ways `out`.
  function goesText(p, i, out) {
    const stay = out.some((w) => w.end === p.pieces[i].k);
    const to = out.filter((w) => w.end !== p.pieces[i].k).map((w) => nameOf(p, w.end));
    const list = to.length > 1 ? `${to.slice(0, -1).join(', ')} or ${to.at(-1)}` : to[0];
    if (!stay) return `go to ${list}`;
    return to.length ? `stay or go to ${list}` : 'stay';
  }

  // The tools the rules use to strike ways (see cfg.deduce). `state.bad`
  // gets the reason when the board breaks.
  function rulesApi(cfg, p, ways, log, state) {
    const at = (i) => `the ${cfg.noun} at ${nameOf(p, p.pieces[i].k)}`;
    return {
      at,
      // Strikes the ways of piece i that match `test`; true if any.
      // `deps`: the pieces this reason rests on (all, if not given).
      strike(i, test, reason, deps = null) {
        const out = ways[i].filter(test);
        if (!out.length) return false;
        ways[i] = ways[i].filter((w) => !test(w));
        log.push({ who: i, deps, lines: [`${at(i).replace(/^t/, 'T')} can not ${goesText(p, i, out)}: ${reason}`] });
        if (!ways[i].length) state.bad = `Now ${at(i)} has no way left.`;
        return true;
      },
      bad(reason) { state.bad = reason; return true; },
    };
  }

  // Tracks never share a cell: a cell that every way of piece i uses is
  // closed to the others. True when a way was struck.
  function trackStep(p, ways, api, state) {
    for (let i = 0; i < ways.length && !state.bad; i++) {
      if (trackOf(p, ways, api, i)) return true;
    }
    return false;
  }

  // The cells every way of piece i uses are closed to the other pieces.
  // True when a way was struck.
  function trackOf(p, ways, api, i) {
    const core = new Set(ways[i][0].cells.filter((x) => ways[i].every((w) => w.cells.includes(x))));
    for (let j = 0; j < ways.length; j++) {
      const x = j === i ? undefined : ways[j].flatMap((w) => w.cells).find((y) => core.has(y));
      if (x === undefined) continue;
      const why = ways[i].length === 1 ? `it would cross the track of ${api.at(i)}.` : `every way of ${api.at(i)} uses ${nameOf(p, x)}.`;
      if (api.strike(j, (w) => w.cells.some((y) => core.has(y)), why, [i])) return true;
    }
    return false;
  }

  // Applies the rules until nothing changes, or until stop(ways) is true.
  // Lines of text go to `log`. Returns a reason if the board broke, else ''.
  function settle(cfg, p, ways, log, stop = () => false) {
    const state = { bad: '' };
    const api = rulesApi(cfg, p, ways, log, state);
    for (let round = 0; round < 500; round++) {
      if (state.bad || stop(ways)) return state.bad;
      let changed = trackStep(p, ways, api, state);
      if (state.bad) return state.bad;
      if (!changed && cfg.deduce) changed = cfg.deduce(p, ways, api);
      if (state.bad || !changed) return state.bad;
    }
    return state.bad;
  }

  // A piece that has one way left and is not there yet on board s.
  const forcedOf = (p, s, ways) => ways.findIndex((w, i) => w.length === 1 && w[0].end !== s[i]);

  // Keeps the last lines of a long chain.
  const tail = (lines, n) => (lines.length > n ? [`(${lines.length - n} steps before)`, ...lines.slice(-n)] : lines);

  // The lines of a hint about piece i, short: the tries the step rests
  // on (at most 3), then the line that settles piece i.
  function needed(log, i) {
    const want = new Set([i]);
    let all = false;
    const used = [];
    for (let t = log.length - 1; t >= 0; t--) {
      const e = log[t];
      if (!all && !want.has(e.who)) continue;
      used.unshift(e);
      if (!e.deps) all = true;
      else for (const j of e.deps) want.add(j);
    }
    const last = [...used].reverse().find((e) => e.who === i && !e.tried);
    const tries = used.filter((e) => e.tried).slice(-3);
    return [...tries, last].filter(Boolean).flatMap((e) => e.lines);
  }

  // Why piece i has only one way at the start: the edge and other pieces.
  function startWhy(cfg, p, i) {
    const q = p.pieces[i];
    if (q.num === 0) return '';
    const cells = q.num === 1 ? 'cell' : 'cells';
    const moves = q.num > 0 ? `It moves exactly ${q.num} ${cells}` : 'It moves in a straight line';
    return `${moves}, and the edge and the other ${cfg.noun}s block every other way.`;
  }
  // Try each way of a piece: if it breaks the rules, strike it and log
  // why. Returns true, false (no try fails) or null (out of time).
  function tryWay(cfg, p, ways, log, until) {
    const order = [...ways.keys()].filter((i) => ways[i].length > 1).sort((a, b) => ways[a].length - ways[b].length);
    for (const i of order) {
      for (const w of ways[i]) {
        if (Date.now() > until) return null;
        const copy = ways.map((x) => x.slice());
        copy[i] = [w];
        const lines = [];
        const bad = settle(cfg, p, copy, lines);
        if (!bad) continue;
        const goes = w.end === p.pieces[i].k ? 'stays' : `goes to ${nameOf(p, w.end)}`;
        const chain = lines.flatMap((e) => e.lines);
        log.push({ who: i, deps: null, tried: true, lines: [`Suppose the ${cfg.noun} at ${nameOf(p, p.pieces[i].k)} ${goes}. Then:`, ...tail(chain, 6), bad, 'So it can not.'] });
        ways[i] = ways[i].filter((x) => x !== w);
        return true;
      }
    }
    return false;
  }

  // The next move with its reason, or null.
  function logicStep(cfg, p, s, limitMs = 3000) {
    const until = Date.now() + limitMs;
    const ways = waysOf(p, s);
    const log = [];
    const done = (w) => forcedOf(p, s, w) >= 0;
    if (settle(cfg, p, ways, log, done)) return null;
    for (let round = 0; round < 20 && !done(ways); round++) {
      if (!tryWay(cfg, p, ways, log, until) || settle(cfg, p, ways, log, done)) return null;
    }
    const i = forcedOf(p, s, ways);
    if (i < 0) return null;
    const end = ways[i][0].end;
    const goes = end === p.pieces[i].k ? 'stays where it is' : `goes to ${nameOf(p, end)}`;
    const lines = needed(log, i);
    const piece = `${cfg.noun} at ${nameOf(p, p.pieces[i].k)} ${goes}.`;
    if (!lines.length) return { i, end, reason: `The ${piece} ${startWhy(cfg, p, i)}`.trim() };
    return { i, end, reason: [...tail(lines, 12), `So the ${piece}`].join('\n') };
  }

  const NS = 'http://www.w3.org/2000/svg';
  const el = (name, attrs, parent) => {
    const e = document.createElementNS(NS, name);
    for (const a in attrs) e.setAttribute(a, attrs[a]);
    if (parent) parent.appendChild(e);
    return e;
  };

  let selected = -1;

  // Cell colours (cfg.cellClass), room walls and grid lines, the frame.
  function drawGrid(cfg, p, g, s) {
    const { R, C, room } = p;
    for (let k = 0; k < R * C; k++) {
      const cls = cfg.cellClass ? cfg.cellClass(p, k) : '';
      if (cls) el('rect', { x: (k % C) * s, y: Math.floor(k / C) * s, width: s, height: s, class: cls }, g);
    }
    const line = (a, b) => (room && room[a] !== room[b] ? 'gx-wall' : 'gx-grid');
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
      const k = r * C + c;
      if (c < C - 1) el('line', { x1: (c + 1) * s, y1: r * s, x2: (c + 1) * s, y2: (r + 1) * s, class: line(k, k + 1) }, g);
      if (r < R - 1) el('line', { x1: c * s, y1: (r + 1) * s, x2: (c + 1) * s, y2: (r + 1) * s, class: line(k, k + C) }, g);
    }
    el('rect', { x: 0, y: 0, width: C * s, height: R * s, class: 'gx-frame', fill: 'none' }, g);
  }

  function render(cfg, p, ends, opts = {}) {
    const { R, C, pieces, solution } = p;
    const { readonly, result, hint, onChange } = opts;
    const s = Math.max(28, Math.min(48, Math.floor((Math.min(window.innerWidth, 900) - 40) / C)));
    const svg = el('svg', { width: C * s + 4, height: R * s + 4, class: 'gx-board pt-board mv-board' + (readonly ? ' readonly' : '') });
    svg.hintGrid = { R, C, s, x: 2, y: 2 };
    const g = el('g', { transform: 'translate(2 2)' }, svg);
    el('rect', { x: 0, y: 0, width: C * s, height: R * s, class: 'gx-bg' }, g);
    drawGrid(cfg, p, g, s);
    const xy = (k) => [(k % C) * s + s / 2, Math.floor(k / C) * s + s / 2];
    if (cfg.cellText) for (let k = 0; k < R * C; k++) {
      const t = cfg.cellText(p, k);
      if (t) { const [x, y] = xy(k); el('text', { x, y, 'font-size': s * 0.36, class: 'pt-clue mv-cell-text' }, g).textContent = t; }
    }
    const shown = result ? solution : ends;
    const hintSet = new Set(hint ? hint.cells : []);
    // Class of piece i: dark or light, result mark, selected, hint.
    const pieceClass = (i, q) => {
      let cls = cfg.dark ? 'mv-piece dark' : 'mv-piece';
      if (result) cls += ' ' + PuzzleShell.resultClass(ends[i], solution[i], ends[i] !== q.k);
      if (!result && i === selected && !readonly) cls += ' sel';
      return hintSet.has(i) ? cls + ' hint' : cls;
    };
    pieces.forEach((q, i) => {
      const end = shown[i];
      const [x0, y0] = xy(q.k), [x1, y1] = xy(end);
      if (end !== q.k) {
        el('line', { x1: x0, y1: y0, x2: x1, y2: y1, class: 'mv-track' }, g);
        el('circle', { cx: x0, cy: y0, r: s * 0.12, class: 'mv-start' }, g);
      }
      const cls = pieceClass(i, q);
      if (cfg.dark) el('rect', { x: x1 - s * 0.4, y: y1 - s * 0.4, width: s * 0.8, height: s * 0.8, rx: s * 0.08, class: cls }, g);
      else el('circle', { cx: x1, cy: y1, r: s * 0.34, class: cls }, g);
      const t = cfg.pieceText(p, i);
      if (t) el('text', { x: x1, y: y1, 'font-size': s * 0.4, class: cfg.dark ? 'pt-clue mv-text light' : 'pt-clue mv-text' }, g).textContent = t;
    });
    // Click a piece (at its start or its end) to pick it; then click a
    // cell in line to move it there.
    const clickCell = (k) => {
      const at = pieces.findIndex((q, i) => ends[i] === k);
      const from = pieces.findIndex((q) => q.k === k);
      if (selected >= 0 && track(p, selected, k) && (at < 0 || at === selected)) {
        ends[selected] = k;
        selected = -1;
      } else if (at >= 0) selected = at;
      else selected = from >= 0 ? from : -1;
      onChange();
    };
    // Right click: the piece at k goes back to its start.
    const backCell = (k) => {
      const at = pieces.findIndex((q, i) => ends[i] === k);
      if (at >= 0) { ends[at] = pieces[at].k; selected = -1; onChange(); }
    };
    if (!readonly && !result) {
      for (let k = 0; k < R * C; k++) {
        const hit = el('rect', { x: (k % C) * s, y: Math.floor(k / C) * s, width: s, height: s, fill: 'transparent' }, g);
        hit.style.cursor = 'pointer';
        hit.addEventListener('click', () => clickCell(k));
        hit.addEventListener('contextmenu', (ev) => { ev.preventDefault(); backCell(k); });
      }
    }
    return svg;
  }

  function startGame(cfg) {
    const partial = (p, ends, done) => cfg.partial(p, ends, done);
    PuzzleShell.start({
      id: cfg.id, name: cfg.name, rules: cfg.rules, size: cfg.size, solvedText: cfg.solvedText,
      controls: 'Click a piece, then click a cell in the same row or column to move it there. Right click a moved piece to send it back.',
      generate: cfg.generate,
      encode: (p) => ({ r: p.R, c: p.C, p: p.pieces.map((q) => [q.k, q.num, q.label || 0]), x: cfg.encodeExtra ? cfg.encodeExtra(p) : undefined }),
      decode(d) {
        const R = d?.r, C = d?.c;
        if (![R, C].every((x) => Number.isInteger(x) && x >= 3 && x <= 16)) throw new Error('Invalid board size');
        if (!Array.isArray(d.p)) throw new Error('Invalid pieces');
        const pieces = d.p.map((q) => {
          if (!Array.isArray(q) || !Number.isInteger(q[0]) || q[0] < 0 || q[0] >= R * C) throw new Error('Invalid piece');
          return { k: q[0], num: Number(q[1]), label: Number(q[2]) || 0 };
        });
        const p = { R, C, pieces };
        if (cfg.decodeExtra) cfg.decodeExtra(p, d.x);
        const res = solve(p, partial, 2, 400000);
        if (res.solutions.length !== 1) throw new Error('Puzzle has no unique solution');
        p.solution = res.solutions[0];
        return p;
      },
      newState: (p) => Int32Array.from(p.pieces, (q) => q.k),
      saveState: (s) => Array.from(s).join(','),
      loadState(p, v) {
        const s = Int32Array.from(p.pieces, (q) => q.k);
        const parts = typeof v === 'string' ? v.split(',') : [];
        if (parts.length === s.length) parts.forEach((x, i) => { const e = Number(x); if (e >= 0 && e < p.R * p.C && track(p, i, e)) s[i] = e; });
        return s;
      },
      render: (p, s, opts) => render(cfg, p, s, opts),
      check: (p, s) => s.every((e, i) => e === p.solution[i]),
      hints(p, s) {
        const wrong = s.findIndex((e, j) => e !== p.pieces[j].k && e !== p.solution[j]);
        if (wrong >= 0) return [{ cells: [wrong], v: p.pieces[wrong].k, reason: 'This piece is in the wrong place.' }];
        const step = logicStep(cfg, p, s);
        if (step) return [{ cells: [step.i], v: step.end, reason: step.reason }];
        const i = s.findIndex((e, j) => e !== p.solution[j]);
        if (i < 0) return [];
        return [{ cells: [i], v: p.solution[i], reason: 'No simple step is shown here. This piece goes to the marked place.' }];
      },
      applyHint(p, s, h) { for (const i of h.cells) s[i] = h.v; },
    });
  }

  return { options, solve, track, placeTracks, startGame };
})();
