// Pipelink. Draw one closed loop that passes through every cell. The
// loop may cross itself: a crossing cell has four lines, and the loop goes
// straight through it. All given line pieces are part of the loop.
// Uses Loop.grid and Loop.render; edge states 0 unknown, 1 line, 2 cross.

(() => {
  const { UNKNOWN, LINE, CROSS } = Loop;

  // Degree rules: every cell has two lines, or four (a crossing).
  // What the open edges of cell k must be: LINE, CROSS, 0 (not known)
  // or -1 (broken). A cell has 2 or 4 lines.
  function cellNeeds(g, s, k) {
    const es = g.cellEdges[k].filter((e) => e >= 0);
    const lines = es.filter((e) => s[e] === LINE).length;
    const open = es.filter((e) => s[e] === UNKNOWN).length;
    const total = lines + open;
    if (total < 2 || lines > 4 || (lines === 3 && !open)) return -1;
    if (!open) return 0;
    if (total === 2) return LINE;
    if (total === 3) return lines === 2 ? CROSS : 0;
    return total === 4 && lines === 3 ? LINE : 0;
  }

  function settle(p, g, s, log = null) {
    for (const e of p.given) { if (s[e] === CROSS) { return false; } s[e] = LINE; }
    for (let changed = true; changed;) {
      changed = false;
      for (let k = 0; k < g.R * g.C; k++) {
        const v = cellNeeds(g, s, k);
        if (v < 0) return false;
        if (!v) continue;
        g.cellEdges[k].forEach((e) => { if (e >= 0 && s[e] === UNKNOWN) s[e] = v; });
        if (log) log.push(k);
        changed = true;
      }
    }
    return true;
  }

  // One loop: follow the lines (straight through crossings) once around.
  function oneLoop(g, s) {
    const total = s.reduce((a, v) => a + (v === LINE ? 1 : 0), 0);
    const e0 = s.indexOf(LINE);
    if (e0 < 0) return false;
    const step = [-g.C, g.C, -1, 1];
    let [x] = g.ends[e0];
    let d = g.cellEdges[x].indexOf(e0);
    const used = new Set();
    for (let guard = 0; guard <= total; guard++) {
      const e = g.cellEdges[x][d];
      if (used.has(e)) return used.size === total;
      used.add(e);
      x += step[d];
      const lines = [0, 1, 2, 3].filter((q) => g.cellEdges[x][q] >= 0 && s[g.cellEdges[x][q]] === LINE);
      const back = d ^ 1;
      d = lines.length === 4 ? d : lines.find((q) => q !== back);
    }
    return false;
  }

  function solve(p, stopAt = 2, maxNodes = 20000) {
    const g = Loop.grid(p.R, p.C);
    const out = [];
    let nodes = 0;
    (function rec(s) {
      if (out.length >= stopAt || ++nodes > maxNodes) return;
      if (!settle(p, g, s)) return;
      const e = s.indexOf(UNKNOWN);
      if (e < 0) { if (oneLoop(g, s)) { out.push(Uint8Array.from(s)); } return; }
      for (const v of [LINE, CROSS]) { const t = Uint8Array.from(s); t[e] = v; rec(t); }
    })(new Uint8Array(g.E));
    return { solutions: out, capped: nodes > maxNodes };
  }

  // A sure step: the cell rule, else a try. Returns { e, v, reason } or
  // null. s holds the givens.
  function logicStep(p, g, s) {
    const t = Uint8Array.from(s);
    if (!settle(p, g, t)) return null;
    const e = [...t.keys()].find((i) => t[i] !== s[i]);
    if (e !== undefined) {
      return {
        e, v: t[e],
        reason: t[e] === LINE ? 'Every cell needs two lines (or four at a crossing), and this side is needed.' : 'This cell already has its two lines.',
        get details() { return cellSteps(p, g, s, e); },
      };
    }
    for (let x = 0; x < s.length; x++) {
      const st = s[x] === UNKNOWN && tryEdge(p, g, s, x);
      if (st) return st;
    }
    return null;
  }

  // Only the steps the last one rests on. sides(i): the edges of the cell
  // of step i.
  function neededSteps(steps, sides) {
    const need = new Set([steps.length - 1]);
    for (let i = steps.length - 1; i > 0; i--) {
      if (!need.has(i)) continue;
      const own = sides(i);
      steps.slice(0, i).forEach(({ open }, j) => { if (open.some((x) => own.includes(x))) need.add(j); });
    }
    return [...need].sort((a, b) => a - b);
  }

  // The long text: the cells to settle one by one, up to edge e.
  function cellSteps(p, g, s, e) {
    const name = (k) => PuzzleShell.cellName(k, p.C), log = [];
    settle(p, g, Uint8Array.from(s), log);
    const u = Uint8Array.from(s), steps = [];
    for (const x of p.given) u[x] = LINE;
    for (const k of log) {
      const v = cellNeeds(g, u, k), open = g.cellEdges[k].filter((x) => x >= 0 && u[x] === UNKNOWN);
      const what = v === LINE ? 'needs its open sides: they get a line.' : 'has its two lines: its open sides get a cross.';
      const text = `${Loop.sidesText(g, u, k)}\n${name(k)} ${what}`;
      open.forEach((x) => { u[x] = v; });
      steps.push({ open, text });
      if (open.includes(e)) break;
    }
    const last = neededSteps(steps, (i) => g.cellEdges[log[i]]).slice(-8);
    const [a, b] = g.ends[e];
    return [...last.map((i) => steps[i].text), `So the side between ${name(a)} and ${name(b)} is a ${u[e] === LINE ? 'line' : 'cross'}.`].join('\n');
  }

  // Suppose a line (or a cross) at edge x: if the rules break, the other
  // is true. Returns a step or null.
  function tryEdge(p, g, s, x) {
    for (const v of [LINE, CROSS]) {
      const u = Uint8Array.from(s);
      u[x] = v;
      let why = '';
      if (!settle(p, g, u)) why = 'some cell can not get two or four lines';
      else if (!u.includes(UNKNOWN) && !oneLoop(g, u)) why = 'the lines form more than one loop';
      if (!why) continue;
      return v === LINE
        ? { e: x, v: CROSS, reason: `Suppose a line goes here. Then ${why}. So this gets a cross.` }
        : { e: x, v: LINE, reason: `Suppose this gets a cross. Then ${why}. So a line goes here.` };
    }
    return null;
  }

  // The board the hint steps reach from the givens (null: broken).
  function logicSolve(p) {
    const g = Loop.grid(p.R, p.C);
    const s = new Uint8Array(g.E);
    for (const e of p.given) s[e] = LINE;
    for (let guard = 0; guard < g.E; guard++) {
      const st = logicStep(p, g, s);
      if (!st) break;
      s[st.e] = st.v;
    }
    return settle(p, g, s) ? s : null;
  }

  // True if the hint steps fill the whole board with one loop. Each step
  // is sure, so that loop is then the only answer.
  function byLogic(p) {
    const s = logicSolve(p);
    return !!s && !s.includes(UNKNOWN) && oneLoop(Loop.grid(p.R, p.C), s);
  }

  // The menu size is half the board side (random tours need an even side).
  // Give pieces of the answer until the hints solve the board.
  function addPieces(p, loop) {
    const lines = [...loop.keys()].filter((e) => loop[e] === LINE);
    for (let left = lines.length; left > 0; left--) {
      const t = logicSolve(p);
      if (t && !t.includes(UNKNOWN)) return;
      const open = lines.filter((e) => !p.given.includes(e) && (!t || t[e] === UNKNOWN));
      if (!open.length) return;
      p.given.push(open[Math.floor(Math.random() * open.length)]);
    }
  }

  function generate(half) {
    const n = 2 * half;
    const deadline = PuzzleShell.makeUntil(8000);
    while (Date.now() < deadline) {
      // A random tour as the answer (it does not cross itself, but the
      // player has to rule crossings out). Pieces are given until the
      // hints solve the board, then dropped while they still do.
      const loop = Loop.randomTour(n);
      const p = { R: n, C: n, given: [] };
      addPieces(p, loop);
      if (!byLogic(p)) continue;
      for (const e of PuzzleShell.shuffle(p.given.slice())) {
        p.given = p.given.filter((x) => x !== e);
        if (!byLogic(p)) p.given.push(e);
      }
      PuzzleShell.addItems(p.given, [...loop.keys()].filter((e) => loop[e] === LINE));
      p.given.sort((a, b) => a - b);
      p.solution = loop;
      return p;
    }
    return null;
  }

  function hints(p, state) {
    for (let e = 0; e < state.length; e++) {
      if (state[e] === LINE && p.solution[e] !== LINE) return [{ edges: [e], v: CROSS, reason: 'This line is wrong.' }];
      if (state[e] === CROSS && p.solution[e] === LINE) return [{ edges: [e], v: LINE, reason: 'This cross is wrong. A line goes here.' }];
    }
    // A forced step from the cell rules, else the next line of the answer.
    const g = Loop.grid(p.R, p.C);
    const s = Uint8Array.from(state);
    for (const e of p.given) s[e] = LINE;
    const st = logicStep(p, g, s);
    if (st) return [{ edges: [st.e], v: st.v, reason: st.reason, get details() { return st.details; } }];
    const e = p.solution.findIndex((v, i) => v === LINE && state[i] !== LINE && !p.given.includes(i));
    return e < 0 ? [] : [{ edges: [e], v: LINE, reason: 'No simple step is left. Here is one line of the loop.' }];
  }

  PuzzleShell.start({
    id: 'pipelink',
    name: 'Pipelink',
    rules: 'Draw one closed loop that passes through every cell, moving up, down, left and right. The loop may cross ' +
      'itself: then it goes straight through that cell in both directions. All dark line pieces are given and belong to the loop.',
    controls: 'Click between two cells to draw a line, click again for a cross, again to clear. Right click cycles the other way.',
    size: { min: 2, max: 6, def: 3, text: (h) => `${2 * h}×${2 * h}` },
    solvedText: 'Pipes all linked — nicely done.',
    generate,
    encode: (p) => ({ n: p.R, e: p.given.join(',') }),
    decode(d) {
      const n = d?.n;
      if (!Number.isInteger(n) || n < 2 || n > 16) throw new Error('Invalid board size');
      const E = Loop.grid(n, n).E;
      const given = String(d.e || '').split(',').filter((t) => t !== '').map(Number);
      if (given.some((e) => !(e >= 0 && e < E))) throw new Error('Invalid pieces');
      const p = { R: n, C: n, given };
      const res = solve(p, 2, 50000);
      if (res.solutions.length !== 1) throw new Error('Puzzle has no unique solution');
      p.solution = res.solutions[0];
      return p;
    },
    newState: (p) => {
      const s = new Uint8Array(Loop.grid(p.R, p.C).E);
      for (const e of p.given) s[e] = LINE;
      return s;
    },
    saveState: (s) => Array.from(s).join(''),
    loadState(p, v) {
      const s = new Uint8Array(Loop.grid(p.R, p.C).E);
      if (typeof v === 'string' && v.length === s.length) for (let i = 0; i < s.length; i++) s[i] = Number(v[i]) % 3;
      for (const e of p.given) s[e] = LINE;
      return s;
    },
    render: (p, s, opts) => Loop.render({ g: Loop.grid(p.R, p.C) }, s, { ...opts, solution: p.solution, fixed: p.given }),
    check(p, s) {
      const g = Loop.grid(p.R, p.C);
      const t = Uint8Array.from(s, (v) => (v === LINE ? LINE : CROSS));
      return settle(p, g, Uint8Array.from(t)) && oneLoop(g, t) &&
        [...new Array(g.R * g.C).keys()].every((k) => [2, 4].includes(g.cellEdges[k].filter((e) => e >= 0 && t[e] === LINE).length));
    },
    fixedEdges: (p) => p.given,
    hints,
    applyHint(p, s, h) { for (const e of h.edges) { s[e] = h.v; } for (const e of p.given) { s[e] = LINE; } },
  });
})();
