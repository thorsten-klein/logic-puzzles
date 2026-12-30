// Slitherlink hints. The loop is a yes/no puzzle on the edges (see
// Binary): each clue counts the lines around its cell, each dot has 0 or
// 2 lines, and the lines form one loop. Hints are rule steps, then tries.
// Exposes the global `Hint`.

const Hint = (() => {
  const { LINE, CROSS, cellEdges, vertexEdges } = Rules;
  const { UNKNOWN, YES, NO } = Binary;

  const cellName = (C, r, c) => PuzzleShell.cellName(r * C + c, C);

  // "the top of B2", "the right of E4".
  function edgeName(R, C, e) {
    if (e < (R + 1) * C) {
      const r = Math.floor(e / C), c = e % C;
      return r < R ? `the top of ${cellName(C, r, c)}` : `the bottom of ${cellName(C, R - 1, c)}`;
    }
    const k = e - (R + 1) * C, r = Math.floor(k / (C + 1)), c = k % (C + 1);
    return c < C ? `the left of ${cellName(C, r, c)}` : `the right of ${cellName(C, r, C - 1)}`;
  }

  // "the top-left corner of B2".
  function dotName(R, C, r, c) {
    const v = r < R ? 'top' : 'bottom', h = c < C ? 'left' : 'right';
    return `the ${v}-${h} corner of ${cellName(C, Math.min(r, R - 1), Math.min(c, C - 1))}`;
  }

  // What a dot with these lines and open sides forces: { v, reason }.
  function dotRule(lines, open, dot) {
    if (lines === 2) return { v: NO, reason: `two lines already meet at ${dot}` };
    if (open !== 1) return {};
    if (lines === 1) return { v: YES, reason: `the line at ${dot} must go on, and only one way is open` };
    return { v: NO, reason: `only one side of ${dot} is open, so no line can pass it` };
  }

  // Adds the line between dots a and b to the components.
  function joinDots(id, size, a, b) {
    if (id[a] < 0 && id[b] < 0) {
      id[a] = size.length;
      id[b] = size.length;
      size.push(1);
    } else if (id[a] < 0 || id[b] < 0) {
      const to = Math.max(id[a], id[b]);
      id[a] = to;
      id[b] = to;
      size[to]++;
    } else {
      const from = id[b], to = id[a];
      size[to]++;
      if (from === to) return;
      for (let d = 0; d < id.length; d++) if (id[d] === from) id[d] = to;
      size[to] += size[from];
      size[from] = 0;
    }
  }

  // Why a dot breaks the rules, or ''.
  function dotBroken(lines, open, dot) {
    if (lines > 2) return `three lines meet at ${dot}`;
    if (lines === 1 && !open) return `the line at ${dot} has nowhere to go`;
    return '';
  }

  function model(p) {
    const { R, C, clues } = p;
    const N = Rules.edgeCount(R, C);
    const cons = [];
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
      const cl = clues[r * C + c];
      if (cl < 0) continue;
      const at = cellName(C, r, c);
      cons.push({ cells: cellEdges(R, C, r, c), min: cl, max: cl,
        why: (v) => (v === YES ? `The ${cl} at ${at} needs ${PuzzleShell.plural(cl, 'line')}, and only these sides are left.` : `The ${cl} at ${at} already has ${PuzzleShell.plural(cl, 'line')}.`),
        failWhy: () => `the ${cl} at ${at} can not get ${PuzzleShell.plural(cl, 'line')}` });
    }
    const dots = [];
    for (let r = 0; r <= R; r++) for (let c = 0; c <= C; c++) dots.push({ r, c, es: vertexEdges(R, C, r, c) });
    // Ends of each edge, as dot indexes.
    const W = C + 1;
    const ends = (e) => {
      if (e < (R + 1) * C) { const r = Math.floor(e / C), c = e % C; return [r * W + c, r * W + c + 1]; }
      const k = e - (R + 1) * C, r = Math.floor(k / W), c = k % W;
      return [r * W + c, (r + 1) * W + c];
    };

    // Dots: 0 or 2 lines. Returns changes made, or -1.
    // What dot needs: broken text, or the value v for its open edges.
    function dotMove(s, { r, c, es }) {
      const lines = es.filter((e) => s[e] === YES).length;
      const open = es.filter((e) => s[e] === UNKNOWN);
      const broken = dotBroken(lines, open.length, dotName(R, C, r, c));
      if (broken || !open.length) return { open, broken };
      return { open, ...dotRule(lines, open.length, dotName(R, C, r, c)) };
    }
    function dotStep(s, log) {
      let n = 0;
      for (const dot of dots) {
        const { open, broken, v, reason } = dotMove(s, dot);
        if (broken) {
          if (log) log.push({ fail: true, cells: [], failText: broken });
          return -1;
        }
        if (!v) continue;
        for (const e of open) s[e] = v;
        if (log) log.push({ cells: open, v, reason: reason[0].toUpperCase() + reason.slice(1) + '.' });
        n += open.length;
        if (log) return n;
      }
      return n;
    }

    // Lines as paths: dot -> component id, and line count per component.
    function parts(s) {
      const id = new Int32Array(dots.length).fill(-1);
      const size = [];
      for (let e = 0; e < N; e++) if (s[e] === YES) joinDots(id, size, ...ends(e));
      return { id, size, total: size.reduce((x, y) => x + y, 0) };
    }

    // An edge that would close a loop while other lines are left: cross.
    function loopStep(s, log) {
      const { id, size, total } = parts(s);
      for (let e = 0; e < N; e++) {
        if (s[e] !== UNKNOWN) continue;
        const [a, b] = ends(e);
        if (id[a] < 0 || id[a] !== id[b] || size[id[a]] === total) continue;
        s[e] = NO;
        if (log) log.push({ cells: [e], v: NO, reason: 'A line here would close a small loop, but other lines are left.' });
        return 1;
      }
      return 0;
    }

    const propagate = (s, log) => {
      const d = dotStep(s, log);
      if (d) return d;
      return loopStep(s, log);
    };

    // One loop: a closed part is the whole answer.
    function check(s, done) {
      const lines = Uint8Array.from(s, (v) => (v === YES ? LINE : 0));
      for (const { es } of dots) {
        const n = es.filter((e) => s[e] === YES).length;
        if (n > 2 || (done && n === 1)) return false;
      }
      if (done) return Rules.isSolved(p, lines);
      const { id, size, total } = parts(s);
      // A closed part (every dot on it has two lines) must hold all lines.
      const open = new Set();
      for (let d = 0; d < dots.length; d++) {
        if (id[d] >= 0 && dots[d].es.filter((e) => s[e] === YES).length === 1) open.add(id[d]);
      }
      for (let g = 0; g < size.length; g++) {
        if (size[g] && !open.has(g) && size[g] !== total) return false;
      }
      return true;
    }

    // Why a try broke the board, for the hint text.
    const whyBroken = () => 'Now the lines can no longer form one loop.';
    return { N, cons, propagate, check, whyBroken };
  }

  // The answer at the marked edges only: hints must not peek at the rest.
  const marked = (p, edges) => Uint8Array.from(edges, (v, e) => {
    if (v === UNKNOWN) return UNKNOWN;
    return p.solution[e] ? YES : NO;
  });
  const answer = (p) => Uint8Array.from(p.solution, (v) => (v ? YES : NO));

  function findAll(p, edges) {
    const name = (e) => edgeName(p.R, p.C, e);
    let out = Binary.hints(model(p), edges, marked(p, edges), 'line', 'cross', name);
    // No step found: then the answer may show one line (a reveal).
    if (!out.length && edges.includes(UNKNOWN)) out = Binary.hints(model(p), edges, answer(p), 'line', 'cross', name);
    return out.map((h) => ({ edges: h.cells, v: h.v === YES ? LINE : CROSS, reason: h.reason, get details() { return h.details; } }));
  }

  return { findAll, model, LINE, CROSS };
})();
