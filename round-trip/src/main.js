// Round Trip. Draw one loop through cell centres. It may cross itself
// (straight across), but never branches or shares a line. A number
// outside the grid is the length, in cells, of the first straight piece
// of the loop that runs along that row or column, seen from that side
// (0: no such piece). Pieces that only cross the row are not counted.
// State: edges as in the Loop engine (0 open, 1 line, 2 no line).
// Inside the code a cell has a shape: bits U 1, D 2, L 4, R 8 (15 is
// a crossing).

(() => {
  const { LINE, CROSS } = Loop;
  const U = 1, D = 2, L = 4, R = 8, EMPTY = 16;
  const SHAPES = [EMPTY, L | R, U | D, D | R, D | L, U | R, U | L, 15];
  const SHAPE_NAME = {
    [EMPTY]: 'empty', [L | R]: 'a line from left to right', [U | D]: 'a line from top to bottom',
    [D | R]: 'a turn down and right', [D | L]: 'a turn down and left', [U | R]: 'a turn up and right',
    [U | L]: 'a turn up and left', 15: 'a crossing',
  };
  const bits = (v) => (v === EMPTY ? 0 : v);

  // --- Shapes and clues ----------------------------------------------

  // Lengths of the straight pieces along row r (flag D: column r).
  function pieces(n, t, i, col) {
    const at = (j) => bits(t[col ? j * n + i : i * n + j]), go = col ? D : R, out = [];
    let j = 0;
    while (j < n) {
      if (at(j) & go) {
        let e = j;
        while (at(e) & go) e++;
        out.push(e - j + 1);
        j = e;
      }
      j++;
    }
    return out;
  }

  // Clues: left, right, top, bottom (length n each).
  function cluesOf(n, t) {
    const c = { l: [], r: [], t: [], b: [] };
    for (let i = 0; i < n; i++) {
      const row = pieces(n, t, i, false), col = pieces(n, t, i, true);
      c.l.push(row[0] || 0); c.r.push(row.at(-1) || 0);
      c.t.push(col[0] || 0); c.b.push(col.at(-1) || 0);
    }
    return c;
  }

  // One loop: following it from a line comes back after using every line.
  function oneLoop(n, t) {
    const start = t.findIndex((v) => bits(v));
    if (start < 0) return false;
    const step = { [U]: -n, [D]: n, [L]: -1, [R]: 1 }, back = { [U]: D, [D]: U, [L]: R, [R]: L };
    const first = [U, D, L, R].find((b) => t[start] & b);
    let k = start, d = first, count = 0;
    const lines = t.reduce((x, v) => x + ((bits(v) & R) ? 1 : 0) + ((bits(v) & D) ? 1 : 0), 0);
    do {
      k += step[d];
      count++;
      if (bits(t[k]) !== 15) d = [U, D, L, R].find((b) => (t[k] & b) && b !== back[d]);
    } while (!(k === start && d === first) && count <= lines);
    return count === lines;
  }

  // A random loop with at least one crossing over about half the board.
  function randomLoop(n) {
    const DR = { [U]: -1, [D]: 1, [L]: 0, [R]: 0 }, DC = { [U]: 0, [D]: 0, [L]: -1, [R]: 1 }, back = { [U]: D, [D]: U, [L]: R, [R]: L };
    for (;;) {
      const t = walk(n, DR, DC, back);
      if (t && t.filter(Boolean).length >= n * n * 0.45 && t.includes(15)) return Uint8Array.from(t, (v) => v || EMPTY);
    }
  }

  // One random walk that comes back to its start, or null.
  function walk(n, DR, DC, back) {
    const t = new Uint8Array(n * n);
    const sr = Math.floor(Math.random() * n), sc = Math.floor(Math.random() * n);
    let r = sr, c = sc, d = [U, D, L, R][Math.floor(Math.random() * 4)];
    t[r * n + c] = d;
    // Each cell takes the walk at most twice, so it ends.
    for (;;) {
      r += DR[d]; c += DC[d];
      if (r < 0 || c < 0 || r >= n || c >= n) return null;
      const k = r * n + c;
      if (r === sr && c === sc) { t[k] |= back[d]; return [L | R, U | D, D | R, D | L, U | R, U | L].includes(t[k]) ? t : null; }
      d = enter(t, k, d, back);
      if (!d) return null;
    }
  }

  // The walk enters cell k going d: it crosses a straight line there, or
  // goes on straight or turns at random. Returns the new direction, or
  // 0 if the cell is taken.
  function enter(t, k, d, back) {
    const upDown = d === U || d === D;
    if (t[k]) {
      if (t[k] !== (upDown ? L | R : U | D)) return 0;
      t[k] = 15;
      return d;
    }
    const turn = upDown ? [L, R] : [U, D];
    const next = Math.random() < 0.5 ? d : turn[Math.floor(Math.random() * 2)];
    t[k] = back[d] | next;
    return next;
  }

  // --- Solver --------------------------------------------------------

  // The first piece seen from the start of a row, as far as it is known
  // (cells in order): its length if it is known, -1 if not yet known.
  function firstPiece(vals, go) {
    let j = 0;
    while (j < vals.length && vals[j] && !(bits(vals[j]) & go)) j++;
    if (j === vals.length) return 0;
    if (!vals[j]) return -1;
    let e = j;
    while (e < vals.length && vals[e] && (bits(vals[e]) & go)) e++;
    if (e === vals.length || !vals[e]) return -1;
    return e - j + 1;
  }

  // Counts answers (shapes per cell) up to stopAt. Clues of -1 are
  // not given.
  function solve(p, stopAt = 2, maxNodes = 2000000) {
    const { n, clues } = p, N = n * n, t = new Uint8Array(N), solutions = [];
    let nodes = 0;
    const rowOk = (r) => {
      const row = Array.from(t.subarray(r * n, r * n + n));
      return fits(firstPiece(row, R), clues.l[r]) && fits(firstPiece(row.slice().reverse(), L), clues.r[r]);
    };
    const colOk = (c, last) => {
      const col = Array.from({ length: n }, (_, r) => t[r * n + c]);
      if (!fits(firstPiece(col, D), clues.t[c])) return false;
      return !last || fits(firstPiece(col.slice().reverse(), U), clues.b[c]);
    };
    const rec = (k) => {
      if (solutions.length >= stopAt || ++nodes > maxNodes) return;
      if (k === N) {
        if (oneLoop(n, t)) solutions.push(Uint8Array.from(t));
        return;
      }
      const r = Math.floor(k / n), c = k % n;
      for (const o of shapesAt(n, t, k)) {
        t[k] = o;
        if (c === n - 1 && (!rowOk(r) || !Array.from({ length: n }, (_, x) => x).every((x) => colOk(x, r === n - 1)))) continue;
        rec(k + 1);
      }
      t[k] = 0;
    };
    rec(0);
    return { solutions, capped: nodes > maxNodes };
  }

  // A known first piece fits a clue (-1: no clue); unknown always fits.
  const fits = (seen, clue) => clue < 0 || seen < 0 || seen === clue;

  // The two shapes that fit the cells left of and above cell k.
  function shapesAt(n, t, k) {
    const r = Math.floor(k / n), c = k % n;
    const left = c > 0 && (bits(t[k - 1]) & R), up = r > 0 && (bits(t[k - n]) & D);
    let opts;
    if (left && up) opts = [U | L, 15];
    else if (left) opts = [L | R, L | D];
    else if (up) opts = [U | D, U | R];
    else opts = [EMPTY, D | R];
    return opts.filter((o) => !((bits(o) & R) && c === n - 1) && !((bits(o) & D) && r === n - 1));
  }

  // --- Making a board ------------------------------------------------

  // Null when it takes too long.
  function generate(n) {
    let found = null;
    for (const stop = PuzzleShell.makeUntil(20000, 0); !found && Date.now() < stop;) {
      const t = randomLoop(n);
      const p = { n, R: n, C: n, clues: cluesOf(n, t), shapes: t, g: Loop.grid(n, n) };
      p.solution = edgesOf(p, t);
      if (logicSolve(p, 800)) { thinClues(p); found = p; }
    }
    return found;
  }

  // Fewer clues while the hints still solve the board. A slow check
  // counts as a fail: the clue stays.
  function thinClues(p) {
    const { clues } = p, until = Date.now() + 2000;
    const sides = ['l', 'r', 't', 'b'], shown = sides.map((x) => clues[x].slice());
    for (const [side, i] of PuzzleShell.shuffle(['l', 'r', 't', 'b'].flatMap((x) => clues[x].map((_, j) => [x, j])))) {
      if (Date.now() > until) break;
      const keep = clues[side][i];
      clues[side][i] = -1;
      if (!logicSolve(p, 300)) clues[side][i] = keep;
    }
    PuzzleShell.addClues(...sides.flatMap((x, i) => [clues[x], shown[i]]), PuzzleShell.FILLED);
  }

  // Edge states of an answer given as shapes.
  function edgesOf(p, t) {
    const s = new Int8Array(p.g.E).fill(CROSS);
    for (let k = 0; k < p.n * p.n; k++) {
      const [, down, , right] = p.g.cellEdges[k];
      if (right >= 0 && (bits(t[k]) & R)) s[right] = LINE;
      if (down >= 0 && (bits(t[k]) & D)) s[down] = LINE;
    }
    return s;
  }

  // --- Hints ---------------------------------------------------------

  // Shapes a cell can still have, by the edges drawn around it.
  function candidates(p, s, k) {
    const es = p.g.cellEdges[k], dirs = [U, D, L, R];
    return SHAPES.filter((v) => es.every((e, i) => {
      const has = !!(bits(v) & dirs[i]);
      if (e < 0) return !has;
      return s[e] === LINE ? has : s[e] !== CROSS || !has;
    }));
  }

  function hintSetup(p, s) {
    const { n, clues } = p;
    const name = (k) => PuzzleShell.cellName(k, n);
    const cand = Array.from({ length: n * n }, (_, k) => candidates(p, s, k));
    const units = [];
    for (let k = 0; k < n * n; k++) {
      const c = k % n, r = Math.floor(k / n);
      if (c < n - 1) units.push({ name: `the line between ${name(k)} and ${name(k + 1)}`, cells: [k, k + 1], ok: (get) => !get(k) || !get(k + 1) || Boolean(bits(get(k)) & R) === Boolean(bits(get(k + 1)) & L) });
      if (r < n - 1) units.push({ name: `the line between ${name(k)} and ${name(k + n)}`, cells: [k, k + n], ok: (get) => !get(k) || !get(k + n) || Boolean(bits(get(k)) & D) === Boolean(bits(get(k + n)) & U) });
    }
    const line = (cells, a, b, go, backGo, label) => ({
      name: label,
      cells,
      ok(get) {
        const vals = cells.map(get);
        return fits(firstPiece(vals, go), a) && fits(firstPiece(vals.slice().reverse(), backGo), b);
      },
    });
    for (let i = 0; i < n; i++) {
      const row = Array.from({ length: n }, (_, j) => i * n + j), col = Array.from({ length: n }, (_, j) => j * n + i);
      if (clues.l[i] >= 0 || clues.r[i] >= 0) units.push(line(row, clues.l[i], clues.r[i], R, L, `the clues of row ${i + 1}`));
      if (clues.t[i] >= 0 || clues.b[i] >= 0) units.push(line(col, clues.t[i], clues.b[i], D, U, `the clues of column ${PuzzleShell.colName(i)}`));
    }
    return { cand, units, name, say: (v) => SHAPE_NAME[v], maxWays: 40000 };
  }

  // The answer by the hint deductions alone, or null (also when it takes
  // more than ms).
  function logicSolve(p, ms = 4000) {
    const N = p.n * p.n, seen = new Uint8Array(N);
    let found = 0;
    const want = (k, c) => {
      if (k === 0) found = 0;
      if (c.length === 1) { found++; seen[k] = c[0]; }
      return k === N - 1 && found === N;
    };
    const o = hintSetup(p, new Int8Array(p.g.E));
    return PuzzleShell.unitHint({ ...o, want, ms }) && oneLoop(p.n, seen) ? seen : null;
  }

  // The edges of cell k for shape v.
  function cellEdges(p, k, v) {
    const dirs = [U, D, L, R];
    return p.g.cellEdges[k].map((e, i) => [e, bits(v) & dirs[i] ? LINE : CROSS]).filter(([e]) => e >= 0);
  }

  // The long text: which sides of cell k must or can not have a line.
  function shapeText(p, s, k, v) {
    const dirs = [U, D, L, R], word = ['up', 'down', 'left', 'right'], name = PuzzleShell.cellName(k, p.n);
    const at = (f) => p.g.cellEdges[k].map((e, i) => (f(e, i) ? word[i] : '')).filter(Boolean);
    const must = at((e) => e >= 0 && s[e] === LINE), not = at((e) => e < 0 || s[e] === CROSS);
    const some = dirs.filter((d) => bits(v) & d).length;
    return [
      Loop.sidesText(p.g, s, k),
      ...(must.length ? [`The loop runs ${PuzzleShell.joinList(must)} from ${name}.`] : []),
      ...(not.length ? [`It can not run ${PuzzleShell.joinList(not, 'or')}.`] : []),
      some ? 'The loop goes in and out of a cell: it uses two sides, or all four at a crossing.' : 'The loop needs two sides to pass a cell. Here it can not get two.',
      `So ${name} is ${SHAPE_NAME[v]}.`,
    ].join('\n');
  }

  function hints(p, s) {
    const wrong = [...s.keys()].find((e) => s[e] && (s[e] === LINE) !== (p.solution[e] === LINE));
    if (wrong !== undefined) return [{ edges: [wrong], set: [[wrong, 0]], reason: s[wrong] === LINE ? 'This line is wrong.' : 'This cross is wrong. A line goes here.' }];
    const o = hintSetup(p, s);
    const open = (k, v) => cellEdges(p, k, v).some(([e, x]) => s[e] !== x);
    // A cell where the lines and edges around it leave one shape.
    const only = o.cand.findIndex((c, k) => c.length === 1 && open(k, c[0]));
    if (only >= 0) {
      const set = cellEdges(p, only, o.cand[only][0]).filter(([e, x]) => s[e] !== x);
      return [{ edges: set.map(([e]) => e), set, reason: `Only ${o.say(o.cand[only][0])} fits at ${o.name(only)}.`,
        get details() { return shapeText(p, s, only, o.cand[only][0]); } }];
    }
    const step = PuzzleShell.unitHint({ ...o, want: (k, c) => c.length === 1 && open(k, c[0]) });
    if (step) {
      const set = cellEdges(p, step.k, step.v).filter(([e, x]) => s[e] !== x);
      return [{ edges: set.map(([e]) => e), set, reason: step.reason, details: step.details }];
    }
    const e = [...s.keys()].find((x) => !s[x]);
    return e === undefined ? [] : [{ edges: [e], set: [[e, p.solution[e]]], reason: `No simple step is left. This edge ${p.solution[e] === LINE ? 'has a line' : 'has no line'}.` }];
  }

  // --- Page ----------------------------------------------------------

  const check = (p, s) => s.every((v, e) => (v === LINE) === (p.solution[e] === LINE));

  // The loop board with the clues around it, and labels (A, B, ... and
  // 1, 2, ...) outside the clues, so hints can name cells.
  function render(p, s, opts = {}) {
    const { n, clues } = p;
    const size = Math.max(26, Math.min(46, Math.floor((Math.min(window.innerWidth, 900) - 40) / n)));
    const wrap = document.createElement('div');
    wrap.className = 'rt-wrap';
    wrap.style.setProperty('--s', `${size}px`);
    wrap.style.gridTemplateColumns = `auto ${size}px ${n * size + 4}px ${size}px`;
    const strip = (vals, cls) => {
      const row = document.createElement('div');
      row.className = cls;
      for (const v of vals) { const c = document.createElement('span'); c.textContent = v; row.append(c); }
      return row;
    };
    const clue = (vals, cls) => strip(vals.map((v) => (v >= 0 ? v : '')), `rt-clues ${cls}`);
    const label = (vals, cls) => strip(vals, `gl rt-label ${cls}`);
    const blank = () => document.createElement('span');
    const idx = Array.from({ length: n }, (_, i) => i);
    const board = Loop.render({ g: p.g }, s, { ...opts, solution: p.solution });
    wrap.append(
      blank(), blank(), label(idx.map(PuzzleShell.colName), 'rt-top'), blank(),
      blank(), blank(), clue(clues.t, 'rt-top'), blank(),
      label(idx.map((i) => i + 1), 'rt-left'), clue(clues.l, 'rt-left'), board, clue(clues.r, 'rt-right'),
      blank(), blank(), clue(clues.b, 'rt-bottom'), blank(),
    );
    return wrap;
  }

  PuzzleShell.start({
    id: 'round-trip',
    name: 'Round Trip',
    rules: 'Draw one loop through the centres of cells. It may cross itself straight across, but it never branches. ' +
      'A number outside the grid is the length, in cells, of the first straight piece of the loop that runs along that row or column, ' +
      'seen from that side. Lines that only cross the row do not count; 0 means no piece runs along it.',
    controls: 'Click between two cells to draw a line, click again for a cross, again to clear. Right click cycles the other way.',
    size: { min: 5, max: 6, def: 6 },
    solvedText: 'One round trip — nicely done.',
    generate,
    encode: (p) => ({ n: p.n, c: ['l', 'r', 't', 'b'].map((x) => p.clues[x].map((v) => (v < 0 ? '.' : v.toString(36))).join('')).join('') }),
    decode(d) {
      const n = d?.n;
      if (!Number.isInteger(n) || n < 3 || n > 12) throw new Error('Invalid size');
      const c = String(d.c);
      if (c.length !== 4 * n || !/^[.0-9a-z]*$/.test(c)) throw new Error('Invalid clues');
      const part = (i) => Array.from(c.slice(i * n, i * n + n), (x) => (x === '.' ? -1 : Number.parseInt(x, 36)));
      const p = { n, R: n, C: n, clues: { l: part(0), r: part(1), t: part(2), b: part(3) }, g: Loop.grid(n, n) };
      const t = logicSolve(p) || onlyAnswer(p);
      p.solution = edgesOf(p, t);
      return p;
    },
    newState: (p) => new Int8Array(p.g.E),
    saveState: (s) => Array.from(s).join(''),
    loadState(p, v) {
      const s = new Int8Array(p.g.E);
      const t = String(v);
      if (t.length === s.length) [...t].forEach((x, e) => { const y = Number(x); if (y >= 0 && y <= 2) s[e] = y; });
      return s;
    },
    render,
    check,
    hints,
    applyHint(p, s, h) { for (const [e, v] of h.set) s[e] = v; },
  });

  // The only answer by a full search, or an error.
  function onlyAnswer(p) {
    const res = solve(p, 2);
    if (res.solutions.length !== 1) throw new Error('Puzzle has no unique solution');
    return res.solutions[0];
  }
})();
