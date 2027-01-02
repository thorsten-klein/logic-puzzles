// Shared engine for number-path puzzles (Numbrix, Hidato).
// The numbers 1..N form a path where each next number is a neighbour.
// `diag` allows diagonal steps (Hidato). Exposes the global `NumberPath`.

const NumberPath = (() => {
  function neighbours(R, C, diag) {
    return Array.from({ length: R * C }, (_, k) => cellNeighbours(R, C, diag, k));
  }

  // Cells next to k (with `diag` also at a corner).
  function cellNeighbours(R, C, diag, k) {
    const r = Math.floor(k / C), c = k % C, out = [];
    for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
      const nr = r + dr, nc = c + dc;
      const step = (dr || dc) && (diag || !dr || !dc);
      if (step && nr >= 0 && nc >= 0 && nr < R && nc < C) out.push(nr * C + nc);
    }
    return out;
  }

  function dist(a, b, C, diag) {
    const dr = Math.abs(Math.floor(a / C) - Math.floor(b / C)), dc = Math.abs((a % C) - (b % C));
    return diag ? Math.max(dr, dc) : dr + dc;
  }

  // Random path over all cells. Builds a snake, then shuffles it with
  // "backbite" moves (Numbrix) or a random walk with restarts (Hidato).
  function randomPath(R, C, diag) {
    const N = R * C;
    const nb = neighbours(R, C, diag);
    let path = [];
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) path.push(r * C + (r % 2 ? C - 1 - c : c));
    for (let it = 0; it < N * 40; it++) {
      if (Math.random() < 0.5) path.reverse();
      const end = path.at(-1);
      const at = new Map(path.map((k, i) => [k, i]));
      const opts = nb[end].filter((k) => at.get(k) !== path.length - 2);
      const k = opts[Math.floor(Math.random() * opts.length)];
      const i = at.get(k);
      // Backbite: link end to k, reverse the part after k.
      path = path.slice(0, i + 1).concat(path.slice(i + 1).reverse());
    }
    const val = new Int32Array(N);
    path.forEach((k, i) => { val[k] = i + 1; });
    return val;
  }

  // Counts solutions (up to stopAt) for givens (0 = empty).
  function solve(R, C, diag, given, stopAt = 2, maxNodes = 200000) {
    const N = R * C;
    const nb = neighbours(R, C, diag);
    const posOf = new Int32Array(N + 2).fill(-1);
    for (let k = 0; k < N; k++) if (given[k]) posOf[given[k]] = k;
    const nextGiven = new Int32Array(N + 2).fill(0);
    let ng = 0;
    for (let v = N; v >= 1; v--) { nextGiven[v] = ng; if (posOf[v] >= 0) ng = v; }
    const val = Int32Array.from(given);
    const solutions = [];
    let nodes = 0;

    function ok(cell, v) {
      const g = nextGiven[v];
      return !g || dist(cell, posOf[g], C, diag) <= g - v;
    }

    // True if a free cell next to the new head j has no link left.
    // Possible links: free cells, the new head, later givens.
    function leavesDeadCell(j, w) {
      const link = (y) => !val[y] || y === j || (val[y] > w && posOf[val[y]] === y);
      return nb[j].some((x) => !val[x] && !nb[x].some(link));
    }

    function rec(v, cell) {
      if (solutions.length >= stopAt || ++nodes > maxNodes) return;
      if (v === N) { solutions.push(Int32Array.from(val)); return; }
      const w = v + 1;
      if (posOf[w] >= 0) {
        if (nb[cell].includes(posOf[w])) rec(w, posOf[w]);
        return;
      }
      for (const j of nb[cell]) {
        if (val[j] || !ok(j, w)) continue;
        // Do not leave a free neighbour with no way out.
        val[j] = w;
        if (!leavesDeadCell(j, w)) rec(w, j);
        val[j] = 0;
      }
    }

    if (posOf[1] >= 0) rec(1, posOf[1]);
    else {
      for (let k = 0; k < N && solutions.length < stopAt; k++) {
        if (val[k] || !ok(k, 1)) continue;
        val[k] = 1;
        rec(1, k);
        val[k] = 0;
      }
    }
    return { solutions, capped: nodes > maxNodes };
  }

  // --- Logic like a person: where can each missing number go? -------
  // cand[v]: free cells for a missing number v. Rules, in order:
  //  near: close enough to the placed numbers just below and above it;
  //  path: next to a cell that the number before (and after) can take.
  // A number with one cell left goes there; a free cell only one number
  // can take gets that number.
  function candidates(p, val, pos) {
    const { R, C, diag } = p;
    const N = R * C;
    const nb = neighbours(R, C, diag);
    const below = new Int32Array(N + 2), above = new Int32Array(N + 2);
    let last = 0;
    for (let v = 1; v <= N; v++) { below[v] = last; if (pos[v] >= 0) last = v; }
    last = 0;
    for (let v = N; v >= 1; v--) { above[v] = last; if (pos[v] >= 0) last = v; }
    const free = [...new Array(N).keys()].filter((k) => !val[k]);
    const cand = [];
    for (let v = 1; v <= N; v++) {
      if (pos[v] >= 0) continue;
      const a = below[v], b = above[v];
      cand[v] = free.filter((k) => (!a || dist(k, pos[a], C, diag) <= v - a) && (!b || dist(k, pos[b], C, diag) <= b - v));
    }
    return { nb, cand, below, above, free };
  }

  // Cells next to one of `cells`, or next to placed cell `at`.
  const touches = (nb, k, v, cand, pos) => (pos[v] >= 0 ? nb[k].includes(pos[v]) : (cand[v] || []).some((x) => nb[k].includes(x)));

  // Narrows cand by the path rule until nothing changes.
  function narrowPath(nb, cand, pos, N) {
    for (let changed = true; changed;) {
      changed = false;
      for (let v = 1; v <= N; v++) {
        if (!cand[v]) continue;
        const keep = cand[v].filter((k) => (v === 1 || touches(nb, k, v - 1, cand, pos)) && (v === N || touches(nb, k, v + 1, cand, pos)));
        if (keep.length < cand[v].length) { cand[v] = keep; changed = true; }
      }
    }
  }

  // The number with one cell left, or the cell only one number can take.
  function single(cand, free, N) {
    for (let v = 1; v <= N; v++) if (cand[v]?.length === 1) return { k: cand[v][0], v, by: 'number' };
    for (const k of free) {
      const vs = [];
      for (let v = 1; v <= N && vs.length < 2; v++) if (cand[v]?.includes(k)) vs.push(v);
      if (vs.length === 1) return { k, v: vs[0], by: 'cell' };
    }
    return null;
  }

  function stepText(p, st, near, below, above, pos) {
    const name = (k) => PuzzleShell.cellName(k, p.C);
    const { k, v } = st;
    if (st.by === 'cell' && near) return `Only ${v} can reach ${name(k)}: every other number is too far from its neighbours. So ${name(k)} is ${v}.`;
    if (st.by === 'cell') return `Only ${v} can reach ${name(k)}: no other number has a path through it. So ${name(k)} is ${v}.`;
    const a = below[v], b = above[v];
    if (!near) return `The numbers between ${a || 'the start'} and ${b || 'the end'} must form one path. ${v} fits only in ${name(k)}.`;
    if (a === v - 1 && b === v + 1) return `${v} sits between ${v - 1} and ${v + 1}. Only ${name(k)} touches both.`;
    const parts = [];
    const within = (d) => (d === 1 ? 'next to' : 'at most ' + d + ' steps from');
    if (a) parts.push(`${within(v - a)} ${a} at ${name(pos[a])}`);
    if (b) parts.push(`${within(b - v)} ${b} at ${name(pos[b])}`);
    return `${v} must be ${parts.join(' and ')}. Only ${name(k)} is.`;
  }

  // The long text. first: the free cells near enough for each number;
  // cand: those left by the path rule.
  function stepDetails(p, st, first, cand, pos, below, above) {
    const name = (x) => PuzzleShell.cellName(x, p.C), { k, v } = st, N = p.R * p.C;
    const nb = neighbours(p.R, p.C, p.diag), list = (a) => PuzzleShell.joinList(a);
    const placed = (x) => (x ? `${x} is at ${name(pos[x])}` : '');
    const steps = (n) => PuzzleShell.plural(n, 'step');
    const end = `So ${name(k)} is ${v}.`;
    const miss = (x) => [v - 1, v + 1].find((w) => w >= 1 && w <= N && !touches(nb, x, w, cand, pos));
    if (st.by === 'number') {
      const lines = [[placed(below[v]), placed(above[v])].filter(Boolean).join(', and ')].filter(Boolean).map((x) => `${x}.`);
      if (below[v]) lines.push(`From ${below[v]} to ${v} is ${steps(v - below[v])}.`);
      if (above[v]) lines.push(`From ${v} to ${above[v]} is ${steps(above[v] - v)}.`);
      lines.push(`Free cells near enough: ${list(first[v].map(name))}.`);
      for (const x of first[v].filter((j) => j !== k).slice(0, 8)) if (miss(x)) lines.push(`${name(x)} does not touch a cell where ${miss(x)} can be.`);
      return [...lines, end].join('\n');
    }
    const open = [...cand.keys()].filter((w) => cand[w]), out = open.filter((w) => w !== v && first[w].includes(k));
    const cut = (a) => (a.length > 12 ? `${a.slice(0, 12).join(', ')} and more` : list(a));
    return [
      `Missing numbers: ${cut(open)}.`,
      `${name(k)} is near enough for: ${cut(open.filter((w) => first[w].includes(k)))}. The others are too far from their placed numbers.`,
      ...(out.length ? [`With ${cut(out).replace(' and ', ' or ')} at ${name(k)}, the number before or after has no free cell next to it.`] : []),
      end,
    ].join('\n');
  }

  // The next step a person can see, or null.
  function logicStep(p, val) {
    const N = p.R * p.C;
    const pos = new Int32Array(N + 2).fill(-1);
    for (let k = 0; k < N; k++) if (val[k]) pos[val[k]] = k;
    const { nb, cand, below, above, free } = candidates(p, val, pos);
    const first = cand.map((x) => x);
    const done = (x, near) => ({ ...x, reason: stepText(p, x, near, below, above, pos), details: () => stepDetails(p, x, first, cand, pos, below, above) });
    let st = single(cand, free, N);
    if (st?.by === 'number') return done(st, true);
    narrowPath(nb, cand, pos, N);
    st = single(cand, free, N);
    return st && done(st, false);
  }

  // The grid filled by logic steps alone, or null if they get stuck.
  function logicSolve(p, given) {
    const val = Int32Array.from(given);
    for (let st = logicStep(p, val); st; st = logicStep(p, val)) val[st.k] = st.v;
    if (!val.every(Boolean)) return null;
    // Each number once, and each next to the one before.
    const N = val.length, at = new Int32Array(N + 1).fill(-1);
    val.forEach((v, k) => { at[v] = k; });
    const nb = neighbours(p.R, p.C, p.diag);
    for (let v = 1; v <= N; v++) if (at[v] < 0 || (v > 1 && !nb[at[v]].includes(at[v - 1]))) return null;
    return val;
  }

  // True if logic steps alone fill the grid with `sol`.
  function byLogic(p, given, sol) {
    const val = Int32Array.from(given);
    for (;;) {
      const st = logicStep(p, val);
      if (!st) break;
      if (sol[st.k] !== st.v) return false;
      val[st.k] = st.v;
    }
    return val.every((v, k) => v === sol[k]);
  }

  // Removes givens while logic steps still solve the puzzle. Keeps 1 and N.
  function makePuzzle(R, C, diag, keepRate = 0) {
    const N = R * C;
    const sol = randomPath(R, C, diag);
    const given = Int32Array.from(sol);
    const p = { R, C, diag };
    for (const k of PuzzleShell.shuffle([...new Array(N).keys()])) {
      if (sol[k] === 1 || sol[k] === N) continue;
      if (Math.random() < keepRate) continue;
      given[k] = 0;
      if (!byLogic(p, given, sol)) given[k] = sol[k];
    }
    PuzzleShell.addClues(given, sol);
    return { R, C, diag, given, solution: sol };
  }

  // Hints: wrong numbers, then the next logic step.
  function hints(p, entries) {
    const { R, C, given, solution } = p;
    const N = R * C;
    const wrong = [];
    for (let k = 0; k < N; k++) {
      if (entries[k] && !given[k] && entries[k] !== solution[k]) wrong.push({ cells: [k], v: 0, reason: 'This number is wrong.' });
    }
    if (wrong.length) return wrong;
    const val = Int32Array.from(entries, (v, k) => given[k] || v);
    const st = logicStep(p, val);
    if (st) return [{ cells: [st.k], v: st.v, reason: st.reason, get details() { return st.details(); } }];
    const k = val.findIndex((v) => !v);
    return k < 0 ? [] : [{ cells: [k], v: solution[k], reason: `No single step is left. ${solution[k]} goes here.` }];
  }

  // Shared board renderer with digit inputs.
  function render(p, entries, opts = {}) {
    const { R, C, given, solution } = p;
    const { readonly, result, hint, onChange } = opts;
    const N = R * C;
    const hintCells = new Set(hint ? hint.cells : []);
    return PuzzleShell.gridBoard({
      rows: R, cols: C, cellPx: PuzzleShell.fitCell(C, 46), className: 'pz-board np-board', readonly,
      renderCell(k, el) {
        el.style.fontSize = `calc(var(--cell) * ${N >= 100 ? 0.34 : 0.42})`;
        if (hintCells.has(k)) el.classList.add('hint');
        if (given[k]) { el.classList.add('given'); el.textContent = given[k]; return; }
        if (result) {
          el.textContent = solution[k];
          el.classList.add(PuzzleShell.resultClass(entries[k], solution[k]));
        } else if (readonly) {
          el.textContent = entries[k] || '';
          el.classList.add('entry');
        } else {
          el.appendChild(PuzzleShell.digitInput({ r: Math.floor(k / C), c: k % C, value: entries[k], max: N,
            values: PuzzleShell.oneTo(N).filter((v) => !given.includes(v)),
            onSet: (v) => { entries[k] = v; onChange(false); } }));
        }
      },
    });
  }

  function isSolved(p, entries) {
    const val = Array.from(entries, (v, k) => p.given[k] || v);
    return val.every((v, k) => v === p.solution[k]);
  }

  return { neighbours, randomPath, solve, logicSolve, makePuzzle, hints, render, isSolved };
})();
