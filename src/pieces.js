// Shared engine for "split the grid into pieces" puzzles where every
// piece holds exactly one clue cell (Yonmasu, Neighbours, ...). A piece
// is a sorted list of connected cells. Exposes the global `Pieces`.
//
// Game config:
//   sizeOf(p, k)       piece size for the clue at k
//   shapes(p, k)       optional instead of sizeOf: all allowed pieces (sorted cell lists) for the clue at k
//   fits(p, k, cells)  optional extra test for a piece of the clue at k
//   final(p, pieces)   optional whole-board check of a full solution
//   split(R, C)        random partition: list of pieces (generator)
//   clueFor(p, cells)  -> [k, code] clue to place for a piece
//   clueText(code)     text drawn in a clue cell
//   partial            cells may stay outside all pieces
//   blocked(p, k)      optional: cell k can never be in a piece
//   moveClue(p, from, to) optional: move a clue (generator uniqueness fix)
//   encodeExtra / decodeExtra(p, x) optional extra share data
//   cellText(p, k)     optional text for non-clue cells

const Pieces = (() => {
  const key = (cells) => cells.join(',');

  function neighbours(R, C, k) {
    const r = Math.floor(k / C), c = k % C, out = [];
    if (r > 0) out.push(k - C);
    if (r < R - 1) out.push(k + C);
    if (c > 0) out.push(k - 1);
    if (c < C - 1) out.push(k + 1);
    return out;
  }

  function options(cfg, p, k) {
    if (cfg.shapes) {
      const ok = (j) => j === k || (!p.clues[j] && !(cfg.blocked?.(p, j)));
      return cfg.shapes(p, k).filter((cells) => cells.every(ok));
    }
    const size = cfg.sizeOf(p, k);
    const list = enumerate(p.R, p.C, k, size, (j) => j === k || (!p.clues[j] && !(cfg.blocked?.(p, j))));
    return cfg.fits ? list.filter((cells) => cfg.fits(p, k, cells)) : list;
  }

  // Connected sets of `size` containing k (deduplicated).
  function enumerate(R, C, k, size, ok) {
    const out = new Map();
    const seen = new Set();
    const rec = (set) => {
      const sk = key(set.slice().sort((a, b) => a - b));
      if (seen.has(sk)) return;
      seen.add(sk);
      if (set.length === size) { out.set(sk, set.slice().sort((a, b) => a - b)); return; }
      const front = new Set();
      for (const x of set) for (const j of neighbours(R, C, x)) if (!set.includes(j) && ok(j)) front.add(j);
      for (const j of front) { set.push(j); rec(set); set.pop(); }
    };
    rec([k]);
    return [...out.values()];
  }

  function init(cfg, p) {
    const clueCells = [];
    for (let k = 0; k < p.R * p.C; k++) if (p.clues[k]) clueCells.push(k);
    return { clueCells, opts: clueCells.map((k) => options(cfg, p, k)), chosen: clueCells.map(() => null) };
  }

  const clash = (a, b) => a.some((x) => b.includes(x));

  function choose(st, i, cells) {
    st.chosen[i] = cells;
    st.opts[i] = [cells];
    for (let j = 0; j < st.opts.length; j++) if (j !== i) st.opts[j] = st.opts[j].filter((o) => !clash(o, cells));
  }

  // One logic step (see Rects): a clue with one piece left, or a cell
  // only one clue can cover. Returns a move, null, or { fail, clue | cell }
  // when the board breaks (no option left).
  function step(p, st) {
    for (let i = 0; i < st.opts.length; i++) {
      if (!st.opts[i].length) return { fail: true, clue: i };
      if (!st.chosen[i] && st.opts[i].length === 1) return { i, cells: st.opts[i][0], why: 'one' };
    }
    return onlyCover(p, st) || sharedCells(st);
  }

  // Notes why the options of clue i that are not in keep go (for the
  // details of a hint).
  function note(st, i, keep, why) {
    st.notes ??= new Map();
    for (const x of st.opts[i]) if (!keep.includes(x)) st.notes.set(`${i}:${key(x)}`, why);
  }

  // Every piece left for a clue covers some cell: that cell is the clue's,
  // so other clues lose their pieces that use it.
  function sharedCells(st) {
    for (let i = 0; i < st.opts.length; i++) {
      if (st.chosen[i] || !st.opts[i].length) continue;
      const shared = st.opts[i][0].filter((k) => st.opts[i].every((cells) => cells.includes(k)));
      let cut = false;
      for (let j = 0; j < st.opts.length; j++) {
        if (j === i) continue;
        const keep = st.opts[j].filter((cells) => !clash(cells, shared));
        if (keep.length < st.opts[j].length) { note(st, j, keep, 'another clue needs one of these cells'); st.opts[j] = keep; cut = true; }
      }
      if (cut) return { i, narrowed: true };
    }
    return null;
  }

  // A cell that only one clue can cover: that clue's piece covers it.
  function onlyCover(p, st) {
    const N = p.R * p.C;
    const who = Array.from({ length: N }, () => new Set());
    st.opts.forEach((list, i) => list.forEach((cells) => { for (const j of cells) who[j].add(i); }));
    for (let j = 0; j < N; j++) {
      if (!who[j].size) { if (p.partial) { continue; } return { fail: true, cell: j }; }
      // In partial games a cell may stay empty, so no "only cover" step.
      if (who[j].size !== 1 || p.partial) continue;
      const i = [...who[j]][0];
      if (st.chosen[i]) continue;
      const keep = st.opts[i].filter((cells) => cells.includes(j));
      if (keep.length < st.opts[i].length) {
        if (keep.length === 1) return { i, cells: keep[0], why: 'cell', cell: j };
        note(st, i, keep, `then nothing can cover ${PuzzleShell.cellName(j, p.C)}`);
        st.opts[i] = keep;
        return { i, narrowed: true };
      }
    }
    return null;
  }

  // Like settle; returns why the board breaks ('' if it does not).
  function settleWhy(cfg, p, st) {
    const name = (k) => PuzzleShell.cellName(k, p.C);
    const why = runSteps(p, st, name);
    if (why) return why;
    const cut = p.partial ? -1 : cutOff(p, st);
    if (cut >= 0) return `the open area at ${name(cut)} can not be split into whole pieces`;
    return ruleWhy(cfg, p, st);
  }

  // Single steps until none is left. Returns why the board breaks, or ''.
  function runSteps(p, st, name) {
    for (;;) {
      const m = step(p, st);
      if (!m) return '';
      if (m.fail) {
        return m.clue === undefined ? `no piece can cover ${name(m.cell)}` : `the clue at ${name(st.clueCells[m.clue])} has no piece left`;
      }
      if (m.cells) choose(st, m.i, m.cells);
    }
  }

  // The game's own rule: cfg.final for all pieces, cfg.partialOk for some
  // of them (the rest open). Returns why it breaks, or ''.
  function ruleWhy(cfg, p, st) {
    const chosen = st.chosen.filter(Boolean);
    const check = chosen.length === st.chosen.length ? cfg.final : cfg.partialOk;
    return check && !check(p, chosen) ? cfg.finalWhy || 'the pieces break a rule' : '';
  }

  // An open area (cells no chosen piece covers) must fit the pieces of
  // the clues in it: their sizes add up to its size. Returns a cell of an
  // area that does not fit, or -1.
  function cutOff(p, st) {
    const N = p.R * p.C, area = new Int32Array(N).fill(-1);
    for (const cells of st.chosen) if (cells) for (const k of cells) area[k] = -2;
    const clueAt = new Map(st.clueCells.map((k, i) => [k, i]));
    for (let s = 0; s < N; s++) {
      if (area[s] === -1 && !areaFits(p, st, area, s, clueAt)) return s;
    }
    return -1;
  }

  // Marks the open area at cell s; true if its size fits its clues.
  function areaFits(p, st, area, s, clueAt) {
    let size = 0, lo = 0, hi = 0;
    const todo = [s];
    area[s] = s;
    while (todo.length) {
      const k = todo.pop();
      size++;
      const i = clueAt.get(k);
      if (i !== undefined && !st.chosen[i]) {
        const lens = st.opts[i].map((c) => c.length);
        lo += Math.min(...lens);
        hi += Math.max(...lens);
      }
      for (const j of neighbours(p.R, p.C, k)) {
        if (area[j] === -1) {
          area[j] = s;
          todo.push(j);
        }
      }
    }
    return size >= lo && size <= hi;
  }

  const copyState = (st) => ({ clueCells: st.clueCells, opts: st.opts.map((o) => o.slice()), chosen: st.chosen.slice() });

  // Suppose a clue with few pieces left takes one: if the board then
  // breaks, that piece goes. Returns the try's text, or ''.
  function tryPiece(cfg, p, st) {
    const name = (k) => PuzzleShell.cellName(k, p.C);
    // cfg.tryMax: try clues with up to this many pieces left (default 6).
    for (let n = 2; n <= (cfg.tryMax || 6); n++) {
      for (let i = 0; i < st.opts.length; i++) {
        if (st.chosen[i] || st.opts[i].length !== n) continue;
        const text = tryClue(cfg, p, st, i, name);
        if (text) return text;
      }
    }
    return tryCell(cfg, p, st);
  }

  // Tries each piece left for clue i. Returns the text of the first one
  // that breaks the board (and drops it), or ''.
  function tryClue(cfg, p, st, i, name) {
    for (const cells of st.opts[i]) {
      const copy = copyState(st);
      choose(copy, i, cells);
      const why = settleWhy(cfg, p, copy);
      if (!why) continue;
      const keep = st.opts[i].filter((c) => c !== cells);
      note(st, i, keep, `then ${why}`);
      st.opts[i] = keep;
      const list = cells.slice().sort((a, b) => a - b).map(name).join(', ');
      return `Suppose the piece of the clue at ${name(st.clueCells[i])} is ${list}. Then ${why}. So it is not.`;
    }
    return '';
  }

  // Suppose an open cell that 2 clues can reach belongs to one of them:
  // if the board then breaks, it belongs to the other.
  function tryCell(cfg, p, st) {
    if (p.partial) return '';
    const name = (k) => PuzzleShell.cellName(k, p.C);
    const who = owners(p, st);
    for (let k = 0; k < who.length; k++) {
      if (who[k].length !== 2) continue;
      for (const i of who[k]) {
        const j = who[k].find((x) => x !== i);
        const copy = copyState(st);
        copy.opts[i] = copy.opts[i].filter((cells) => cells.includes(k));
        copy.opts[j] = copy.opts[j].filter((cells) => !cells.includes(k));
        const why = settleWhy(cfg, p, copy);
        if (!why) continue;
        const keep = st.opts[i].filter((cells) => !cells.includes(k));
        note(st, i, keep, `${name(k)} belongs to another clue`);
        st.opts[i] = keep;
        return `Suppose ${name(k)} belongs to the clue at ${name(st.clueCells[i])}. Then ${why}. So it does not.`;
      }
    }
    return '';
  }

  // Per cell: the open clues that can still reach it.
  function owners(p, st) {
    const who = Array.from({ length: p.R * p.C }, () => []);
    st.opts.forEach((list, i) => {
      if (st.chosen[i]) return;
      const seen = new Set();
      for (const cells of list) for (const k of cells) seen.add(k);
      for (const k of seen) who[k].push(i);
    });
    return who;
  }

  // The next piece a person can find, with its reason (short: the tries,
  // at most 3 shown, then the deciding line), or null.
  function logicMove(cfg, p, st) {
    const tries = [];
    for (let guard = 0; guard < 500; guard++) {
      const m = step(p, st);
      if (m?.fail) return null;
      if (m?.cells) {
        const line = m.why === 'one' ? 'This clue fits in only one piece.' : 'Only one clue can reach the marked cell, and only with this piece.';
        return { ...m, reason: [...tries.slice(-3), line].join('\n') };
      }
      if (m) continue;
      const t = tryPiece(cfg, p, st);
      if (!t) return null;
      tries.push(t);
    }
    return null;
  }

  // The pieces logic moves alone find, or null if they get stuck. Each
  // move is sure, so such an answer is the only one.
  function byLogic(cfg, p) {
    const st = init(cfg, p);
    for (let guard = 0; guard < 500; guard++) {
      if (st.chosen.every(Boolean)) return !cfg.final || cfg.final(p, st.chosen) ? st.chosen : null;
      const m = logicMove(cfg, p, st);
      if (!m) return null;
      choose(st, m.i, m.cells);
    }
    return null;
  }

  function count(cfg, p, stopAt = 2, maxNodes = 20000) {
    let found = 0, first = null, nodes = 0;
    const all = [];
    (function rec(st) {
      if (found >= stopAt || ++nodes > maxNodes) return;
      if (settleWhy(cfg, p, st)) return;
      let i = -1, best = 1e9;
      st.chosen.forEach((x, j) => { if (!x && st.opts[j].length < best) { best = st.opts[j].length; i = j; } });
      if (i < 0) {
        if (cfg.final && !cfg.final(p, st.chosen)) return;
        if (!found) first = st.chosen.slice();
        all.push(st.chosen.slice());
        found++;
        return;
      }
      for (const cells of st.opts[i]) {
        const copy = { clueCells: st.clueCells, opts: st.opts.map((o) => o.slice()), chosen: st.chosen.slice() };
        choose(copy, i, cells);
        rec(copy);
      }
    })(init(cfg, p));
    return { count: found, first, all, capped: nodes > maxNodes };
  }

  // Random partition into pieces of the given size (backtracking).
  function randomTiling(R, C, sizeFn) {
    const N = R * C;
    const owner = new Int32Array(N).fill(-1);
    const pieces = [];
    let nodes = 0;
    const rec = (k) => {
      while (k < N && owner[k] >= 0) k++;
      if (k === N) return true;
      if (++nodes > 3000) return false;
      const size = sizeFn();
      const opts = PuzzleShell.shuffle(enumerate(R, C, k, size, (j) => owner[j] < 0 && j >= k)).slice(0, 6);
      for (const cells of opts) {
        for (const j of cells) owner[j] = pieces.length;
        pieces.push(cells);
        if (rec(k + 1)) return true;
        pieces.pop();
        for (const j of cells) owner[j] = -1;
      }
      return false;
    };
    return rec(0) ? pieces : null;
  }

  function isSolved(cfg, p, pieces) {
    const cnt = new Int32Array(p.R * p.C);
    for (const cells of pieces) for (const k of cells) cnt[k]++;
    if (cnt.some((x) => x > 1 || (x === 0 && !cfg.partial))) return false;
    if (!pieces.every((cells) => pieceOk(cfg, p, cells))) return false;
    return !cfg.final || cfg.final(p, pieces);
  }

  // One clue per piece, the right shape or size, connected.
  function pieceOk(cfg, p, cells) {
    const cl = cells.filter((k) => p.clues[k]);
    if (cl.length !== 1) return false;
    const shapeOk = cfg.shapes ? cfg.shapes(p, cl[0]).some((sh) => key(sh) === key(cells)) : cells.length === cfg.sizeOf(p, cl[0]);
    if (!shapeOk) return false;
    if (cfg.fits && !cfg.fits(p, cl[0], cells)) return false;
    return connected(p, cells);
  }

  function connected(p, cells) {
    const set = new Set(cells);
    const seen = new Set([cells[0]]);
    const stack = [cells[0]];
    while (stack.length) {
      const k = stack.pop();
      for (const j of neighbours(p.R, p.C, k)) if (set.has(j) && !seen.has(j)) { seen.add(j); stack.push(j); }
    }
    return seen.size === cells.length;
  }

  // The long text for a move: why the other places of the clue fail.
  function moveDetails(cfg, p, st, m) {
    const at = st.clueCells[m.i], name = (k) => PuzzleShell.cellName(k, p.C);
    const others = options(cfg, p, at).filter((x) => key(x) !== key(m.cells));
    const why = (x) => {
      const taken = x.find((k) => st.chosen.some((c) => c && c.includes(k)));
      if (taken !== undefined) return `${name(taken)} is already taken`;
      if (m.cell !== undefined && !x.includes(m.cell)) return `then nothing can cover ${name(m.cell)}`;
      return st.notes?.get(`${m.i}:${key(x)}`) ?? '';
    };
    return PuzzleShell.placeDetails(name(at), m.cells.map(name).join(' '), others.map((x) => [x.map(name).join(' '), why(x)]));
  }

  function hints(cfg, p, pieces) {
    const good = new Set(p.solution.map(key));
    for (let i = 0; i < pieces.length; i++) {
      if (!good.has(key(pieces[i]))) return [{ remove: i, cells: pieces[i], reason: 'This piece is wrong.' }];
    }
    const st = init(cfg, p);
    const placed = new Set(pieces.map(key));
    p.solution.forEach((cells, i) => { if (placed.has(key(cells))) choose(st, i, cells); });
    const m = logicMove(cfg, p, st);
    if (m) return [{ add: m.cells, cells: m.cells, mark: m.cell, reason: m.reason, details: moveDetails(cfg, p, st, m) }];
    const missing = p.solution.find((c) => !placed.has(key(c)));
    return missing ? [{ add: missing, cells: missing, reason: 'No simple step is left. Here is one piece.' }] : [];
  }

  // Board: drag across cells to paint a piece; click a piece to remove it.
  function render(cfg, p, pieces, opts = {}) {
    const { R, C, clues, solution } = p;
    const { readonly, result, hint, onChange } = opts;
    const shown = result ? solution : pieces;
    const id = new Int32Array(R * C).fill(-1);
    shown.forEach((cells, i) => { for (const k of cells) id[k] = i; });
    const good = new Set(solution.map(key));
    const hintCells = new Set(hint ? hint.cells : []);
    const borderIds = Int32Array.from(id, (v, j) => (v < 0 ? -2 - j : v));
    const board = PuzzleShell.gridBoard({
      rows: R, cols: C, cellPx: PuzzleShell.fitCell(C, 40), className: `pz-board pz-regions pc-board ${cfg.className || ''}`, readonly,
      renderCell(k, el) {
        if (clues[k]) el.textContent = cfg.clueText(clues[k], p, k);
        else if (cfg.cellText) el.textContent = cfg.cellText(p, k);
        if (cfg.decorate) cfg.decorate(p, k, el);
        if (id[k] >= 0) {
          el.style.background = PuzzleShell.TINTS[id[k] % PuzzleShell.TINTS.length];
          PuzzleShell.regionBorders(el, k, borderIds, R, C);
          if (result && pieces.some((c) => good.has(key(c)) && c.includes(k))) el.classList.add('ok');
        }
        // An answer cell the player has not put in any piece yet.
        if (result && id[k] >= 0 && !pieces.some((c) => c.includes(k))) el.classList.add('miss');
        // A piece of the player that is not in the answer.
        if (result && pieces.some((c) => !good.has(key(c)) && c.includes(k))) el.classList.add('bad');
        if (hintCells.has(k)) el.classList.add('hint');
        if (hint && hint.mark === k) el.classList.add('hint-clue');
      },
    });
    if (readonly) return board;
    let path = null;
    const cellAt = (ev) => {
      const el = document.elementFromPoint(ev.clientX, ev.clientY);
      return el?.closest('.pc-board') === board && el.dataset.k !== undefined ? Number(el.dataset.k) : null;
    };
    board.addEventListener('pointerdown', (ev) => {
      const k = cellAt(ev);
      if (k === null) return;
      ev.preventDefault();
      path = [k];
      board.setPointerCapture(ev.pointerId);
      board.children[k].classList.add('drag');
    });
    board.addEventListener('pointermove', (ev) => {
      if (!path) return;
      const k = cellAt(ev);
      if (k === null || path.includes(k)) return;
      if (!path.some((x) => neighbours(R, C, x).includes(k))) return;
      path.push(k);
      board.children[k].classList.add('drag');
    });
    board.addEventListener('pointerup', () => {
      if (!path) return;
      const cells = path.slice().sort((a, b) => a - b);
      path = null;
      if (cells.length === 1 && id[cells[0]] >= 0) {
        pieces.splice(id[cells[0]], 1);
      } else {
        for (let i = pieces.length - 1; i >= 0; i--) if (clash(pieces[i], cells)) pieces.splice(i, 1);
        pieces.push(cells);
      }
      onChange();
    });
    board.addEventListener('contextmenu', (ev) => {
      ev.preventDefault();
      const k = cellAt(ev);
      if (k !== null && id[k] >= 0) { pieces.splice(id[k], 1); onChange(); }
    });
    return board;
  }

  function generate(cfg, n) {
    const deadline = PuzzleShell.makeUntil(8000);
    while (Date.now() < deadline) {
      const p = generateOnce(cfg, n, deadline);
      if (p) return p;
    }
    return null;
  }

  // One try: pieces, clues, then clue moves until the answer is unique.
  function generateOnce(cfg, n, deadline) {
    const R = n, C = n;
    const pieces = cfg.split(R, C);
    if (!pieces) return null;
    const p = { R, C, clues: new Int8Array(R * C), partial: !!cfg.partial };
    for (const cells of pieces) {
      const [k, code] = cfg.clueFor(p, cells, pieces);
      p.clues[k] = code;
    }
    if (cfg.prepare) cfg.prepare(p, pieces);
    if (cfg.final && !cfg.final(p, pieces)) return null;
    // Logic finds the answer: it is the only one. No search needed.
    const solved = () => {
      const answer = byLogic(cfg, p);
      if (answer) p.solution = answer;
      return !!answer;
    };
    if (solved()) return p;
    const unique = fixUnique(cfg, p, pieces, deadline, solved);
    if (unique === 'solved') return p;
    if (!unique) return null;
    if (solved()) return p;
    return helpLogic(cfg, p, pieces, solved) ? p : null;
  }

  function moveClue(cfg, p, from, to) {
    if (cfg.moveClue) cfg.moveClue(p, from, to);
    else {
      p.clues[to] = p.clues[from];
      p.clues[from] = 0;
    }
  }

  // Another answer: move a clue inside its true piece to a cell the
  // wrong piece does not cover. The wrong piece then loses its clue.
  // Returns 'solved' (logic solves it), 'unique' (one answer) or ''.
  function fixUnique(cfg, p, pieces, deadline, solved) {
    let res = count(cfg, p, 2, 20000);
    for (let tries = 0; res.count > 1 && !res.capped && tries < 40 && Date.now() < deadline; tries++) {
      const moves = clueMoves(p, pieces, res.all);
      if (!moves.length) break;
      const [from, to] = moves[Math.floor(Math.random() * moves.length)];
      moveClue(cfg, p, from, to);
      if (solved()) return 'solved';
      res = count(cfg, p, 2, 20000);
    }
    return res.count === 1 && !res.capped ? 'unique' : '';
  }

  // Logic is stuck: move clues inside their pieces, or (cfg.sharpen)
  // make a clue tell more, until logic solves the board.
  function helpLogic(cfg, p, pieces, solved) {
    for (let tries = 0; tries < 40; tries++) {
      const cells = pieces[Math.floor(Math.random() * pieces.length)];
      const from = cells.find((k) => p.clues[k]), to = cells[Math.floor(Math.random() * cells.length)];
      if (from === undefined || p.clues[to]) continue;
      moveClue(cfg, p, from, to);
      if (solved()) return true;
    }
    while (cfg.sharpen?.(p, pieces)) if (solved()) return true;
    return false;
  }

  // Clue moves [from, to] that rule out a wrong piece of another answer.
  function clueMoves(p, pieces, answers) {
    const truth = new Set(pieces.map(key));
    const other = answers.find((sol) => sol.some((c) => !truth.has(key(c))));
    const moves = [];
    for (const wrong of other.filter((c) => !truth.has(key(c)))) {
      for (const k of wrong.filter((j) => p.clues[j])) {
        const mine = pieces.find((c) => c.includes(k));
        for (const j of mine) if (!wrong.includes(j) && !p.clues[j]) moves.push([k, j]);
      }
    }
    return moves;
  }

  function startGame(cfg) {
    PuzzleShell.start({
      id: cfg.id, name: cfg.name, rules: cfg.rules, size: cfg.size, solvedText: cfg.solvedText,
      controls: 'Drag across cells to draw a piece. Click or right click a piece to remove it.',
      generate: (n) => generate(cfg, cfg.generateSize ? cfg.generateSize(n) : n),
      encode: (p) => ({ r: p.R, c: p.C, g: Array.from(p.clues, (v) => v.toString(36)).join(''), x: cfg.encodeExtra ? cfg.encodeExtra(p) : undefined }),
      decode(d) {
        const R = d?.r, C = d?.c;
        if (![R, C].every((x) => Number.isInteger(x) && x >= 2 && x <= 20)) throw new Error('Invalid board size');
        if (typeof d.g !== 'string' || d.g.length !== R * C) throw new Error('Invalid clues');
        const p = { R, C, clues: Int8Array.from(d.g, (ch) => Number.parseInt(ch, 36)), partial: !!cfg.partial };
        if (cfg.decodeExtra) cfg.decodeExtra(p, d.x);
        if (cfg.prepare) cfg.prepare(p);
        const res = count(cfg, p, 2, 50000);
        if (res.count !== 1) throw new Error('Puzzle has no unique solution');
        p.solution = res.first;
        return p;
      },
      newState: () => [],
      saveState: (s) => s,
      loadState: (p, v) => (Array.isArray(v) ? v.filter((c) => Array.isArray(c) && c.length) : []),
      render: (p, s, opts) => render(cfg, p, s, opts),
      check: (p, s) => isSolved(cfg, p, s),
      hints: (p, s) => hints(cfg, p, s),
      applyHint(p, s, h) {
        if (h.remove !== undefined) s.splice(h.remove, 1);
        if (h.add) s.push(h.add);
      },
    });
  }

  return { enumerate, neighbours, randomTiling, count, generate, startGame };
})();
