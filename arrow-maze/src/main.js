// Arrow Maze. Every cell holds an arrow (the last cell holds none).
// Number the cells 1 to N along one path that visits every cell once:
// from each cell the path jumps to some cell along that cell's arrow.
// Some numbers are given (always 1 and N).

(() => {
  const DIRS = [[-1, 0], [-1, 1], [0, 1], [1, 1], [1, 0], [1, -1], [0, -1], [-1, -1]];

  const ray = (n, k, d) => {
    const [dr, dc] = DIRS[d], out = [];
    let r = Math.floor(k / n) + dr, c = (k % n) + dc;
    while (r >= 0 && c >= 0 && r < n && c < n) { out.push(r * n + c); r += dr; c += dc; }
    return out;
  };

  // Random path: from each cell jump along one of 8 lines to a free cell.
  function randomPath(n) {
    const N = n * n;
    for (let t = 0; t < 200; t++) {
      const used = new Uint8Array(N);
      const path = [Math.floor(Math.random() * N)];
      used[path[0]] = 1;
      const dir = new Int8Array(N).fill(-1);
      let ok = true;
      // Free cells k can reach, as [cell, direction].
      const moves = (k) => {
        const out = [];
        for (let d = 0; d < 8; d++) for (const j of ray(n, k, d)) if (!used[j]) out.push([j, d]);
        return out;
      };
      while (path.length < N) {
        const k = path.at(-1);
        const opts = moves(k);
        if (!opts.length) { ok = false; break; }
        // Prefer cells with few onward moves (keeps the walk going).
        const onward = (j) => moves(j).filter(([x]) => x !== j).length;
        opts.sort((a, b) => onward(a[0]) - onward(b[0]) + (Math.random() - 0.5) * 6);
        const [j, d] = opts[0];
        dir[k] = d;
        used[j] = 1;
        path.push(j);
      }
      if (ok) {
        dir[path[N - 1]] = -1;
        return { path, dir };
      }
    }
    return null;
  }

  // Count paths matching the arrows and given numbers (up to stopAt).
  function solve(p, stopAt = 2, maxNodes = 200000) {
    const { n, dir, given } = p;
    const N = n * n;
    const posOf = new Int32Array(N + 1).fill(-1);
    given.forEach((v, k) => { if (v) posOf[v] = k; });
    const num = new Int32Array(N);
    const out = [];
    let nodes = 0;
    const rec = (k, v) => {
      if (out.length >= stopAt || ++nodes > maxNodes) return;
      num[k] = v;
      if (v === N) { out.push(Int32Array.from(num)); num[k] = 0; return; }
      if (dir[k] < 0) { num[k] = 0; return; }
      const next = posOf[v + 1];
      for (const j of ray(n, k, dir[k])) {
        if (num[j]) continue;
        if (next >= 0 && j !== next) continue;
        if (next < 0 && given[j]) continue;
        rec(j, v + 1);
      }
      num[k] = 0;
    };
    if (posOf[1] >= 0) rec(posOf[1], 1);
    return { solutions: out, capped: nodes > maxNodes };
  }

  function generate(n) {
    const deadline = PuzzleShell.makeUntil(8000);
    while (Date.now() < deadline) {
      const rp = randomPath(n);
      if (!rp) continue;
      const N = n * n;
      const sol = new Int32Array(N);
      rp.path.forEach((k, i) => { sol[k] = i + 1; });
      const p = { n, dir: rp.dir, given: new Int32Array(N) };
      // All numbers given, then drop those logic steps can find.
      p.given = Int32Array.from(sol);
      PuzzleShell.dropGivens(p.given, () => byLogic(p, sol), { keep: (k) => p.given[k] === 1 || p.given[k] === N });
      p.solution = sol;
      return p;
    }
    return null;
  }

  // --- Logic like a person: where can each missing number go? -------
  // cand[v]: free cells for a missing number v. v must lie on the arrow
  // of (a cell for) v - 1, and its own arrow must reach (a cell for) v + 1.
  // A number with one cell left goes there; a free cell only one number
  // can take gets that number.
  // Drops cells a missing number can not take, until nothing changes.
  function narrowAll(N, cand, pos, out) {
    const from = (x, v) => (pos[v] >= 0 ? out[pos[v]].has(x) : cand[v].some((y) => out[y].has(x)));
    const to = (x, v) => (pos[v] >= 0 ? out[x].has(pos[v]) : cand[v].some((y) => out[x].has(y)));
    const narrow = (v) => {
      const keep = cand[v].filter((x) => (v === 1 || from(x, v - 1)) && (v === N || to(x, v + 1)));
      const changed = keep.length < cand[v].length;
      cand[v] = keep;
      return changed;
    };
    for (let changed = true; changed;) {
      changed = false;
      for (let v = 1; v <= N; v++) if (cand[v] && narrow(v)) changed = true;
    }
  }

  // A number with one cell left, or a free cell only one number can take.
  function single(N, cand, free) {
    for (let v = 1; v <= N; v++) if (cand[v]?.length === 1) return { k: cand[v][0], v, by: 'number' };
    for (const k of free) {
      const vs = [];
      for (let v = 1; v <= N && vs.length < 2; v++) if (cand[v]?.includes(k)) vs.push(v);
      if (vs.length === 1) return { k, v: vs[0], by: 'cell' };
    }
    return null;
  }

  // First pass: each number only against its placed neighbours.
  function nearStep(N, cand, pos, out, name) {
    for (let v = 1; v <= N; v++) {
      if (!cand[v]) continue;
      const keep = cand[v].filter((x) => (v === 1 || pos[v - 1] < 0 || out[pos[v - 1]].has(x)) && (v === N || pos[v + 1] < 0 || out[x].has(pos[v + 1])));
      const reason = keep.length === 1 && nearText(v, name(keep[0]), pos[v - 1] >= 0, pos[v + 1] >= 0);
      if (reason) return { k: keep[0], v, reason };
    }
    return null;
  }

  function nearText(v, at, a, b) {
    if (a && b) return `${v} lies on the arrow of ${v - 1} and its arrow points at ${v + 1}. Only ${at} does both.`;
    if (a) return `${v} follows ${v - 1}, and only one free cell, ${at}, lies along the arrow of ${v - 1}.`;
    if (b) return `${v} comes just before ${v + 1}, and only the arrow of ${at} (a free cell) points at ${v + 1}.`;
    return '';
  }

  function logicStep(p, val) {
    const { n, dir } = p;
    const N = n * n;
    const name = (k) => PuzzleShell.cellName(k, n);
    const out = Array.from({ length: N }, (_, k) => new Set(dir[k] < 0 ? [] : ray(n, k, dir[k])));
    const pos = new Int32Array(N + 2).fill(-1);
    val.forEach((v, k) => { if (v) pos[v] = k; });
    const free = [...val.keys()].filter((k) => !val[k]);
    const cand = [];
    for (let v = 1; v <= N; v++) if (pos[v] < 0) cand[v] = free.slice();
    const near = nearStep(N, cand, pos, out, name);
    if (near) return near;
    narrowAll(N, cand, pos, out);
    const st = single(N, cand, free);
    if (!st) return null;
    const { k, v } = st;
    if (st.by === 'cell') return { k, v, reason: `Only ${v} can sit in ${name(k)}: the arrows link no other number through it. So ${name(k)} is ${v}.` };
    let a = v - 1, b = v + 1;
    while (a > 0 && pos[a] < 0) a--;
    while (b <= N && pos[b] < 0) b++;
    return { k, v, reason: `The numbers from ${a || 1} to ${Math.min(b, N)} must chain along the arrows. ${v} fits only in ${name(k)}.` };
  }

  // The grid filled by logic steps alone, if that is a valid path.
  function logicFill(p) {
    const val = Int32Array.from(p.given);
    for (let st = logicStep(p, val); st; st = logicStep(p, val)) val[st.k] = st.v;
    const N = val.length, at = new Int32Array(N + 1).fill(-1);
    val.forEach((v, k) => { if (v) at[v] = k; });
    for (let v = 1; v <= N; v++) {
      if (at[v] < 0) return null;
      if (v > 1 && (p.dir[at[v - 1]] < 0 || !ray(p.n, at[v - 1], p.dir[at[v - 1]]).includes(at[v]))) return null;
    }
    return val;
  }

  // True if logic steps alone fill the grid with the answer.
  function byLogic(p, sol) {
    const val = Int32Array.from(p.given);
    for (let st = logicStep(p, val); st; st = logicStep(p, val)) {
      if (sol[st.k] !== st.v) return false;
      val[st.k] = st.v;
    }
    return val.every((v, k) => v === sol[k]);
  }

  function hints(p, entries) {
    const N = p.n * p.n;
    for (let k = 0; k < N; k++) if (entries[k] && !p.given[k] && entries[k] !== p.solution[k]) return [{ cells: [k], v: 0, reason: 'This number is wrong.' }];
    const val = Int32Array.from(entries, (v, k) => p.given[k] || v);
    const st = logicStep(p, val);
    if (st) return [{ cells: [st.k], v: st.v, reason: st.reason }];
    const k = [...val.keys()].find((i) => !val[i]);
    return k === undefined ? [] : [{ cells: [k], v: p.solution[k], reason: `No simple step is left. This cell is ${p.solution[k]}.` }];
  }

  function render(p, entries, opts = {}) {
    const { n, dir, given, solution } = p;
    const { readonly, result, hint, onChange } = opts;
    const hintCells = new Set(hint ? hint.cells : []);
    return PuzzleShell.gridBoard({
      rows: n, cols: n, cellPx: PuzzleShell.fitCell(n, 52), className: 'pz-board am-board', readonly,
      renderCell(k, el) {
        if (dir[k] >= 0) { const a = PuzzleShell.arrowIcon(dir[k]); a.classList.add('am-arrow'); el.append(a); }
        if (hintCells.has(k)) el.classList.add('hint');
        const label = document.createElement('span');
        label.className = 'am-num';
        if (given[k]) { el.classList.add('given'); label.textContent = given[k]; el.append(label); return; }
        if (result) {
          label.textContent = solution[k];
          el.classList.add(PuzzleShell.resultClass(entries[k], solution[k]));
          el.append(label);
        } else if (readonly) {
          label.textContent = entries[k] || '';
          el.append(label);
        } else {
          const inp = PuzzleShell.digitInput({ r: Math.floor(k / n), c: k % n, value: entries[k], max: n * n,
            values: PuzzleShell.oneTo(n * n).filter((v) => !given.includes(v)),
            onSet: (v) => { entries[k] = v; onChange(false); } });
          inp.classList.add('am-input');
          el.append(inp);
        }
      },
    });
  }

  PuzzleShell.start({
    id: 'arrow-maze',
    name: 'Arrow Maze',
    rules: 'Number all cells from 1 to N along one path that visits every cell once, starting at 1. From each cell the ' +
      'path jumps to a cell somewhere along that cell\'s arrow (straight or diagonal, any distance). Some numbers are given.',
    controls: 'Click a cell and type its number. Arrow keys move between cells.',
    size: { min: 3, max: 10, def: 5 },
    solvedText: 'You followed every arrow — nicely done.',
    generate,
    encode: (p) => ({ n: p.n, d: Array.from(p.dir, (v) => (v < 0 ? '.' : v)).join(''), g: Array.from(p.given).join(',') }),
    decode(d) {
      const n = d?.n;
      if (!Number.isInteger(n) || n < 2 || n > 10) throw new Error('Invalid size');
      if (typeof d.d !== 'string' || d.d.length !== n * n || !/^[.0-7]+$/.test(d.d)) throw new Error('Invalid arrows');
      const given = Int32Array.from(String(d.g).split(','), Number);
      if (given.length !== n * n) throw new Error('Invalid numbers');
      const p = { n, dir: Int8Array.from(d.d, (ch) => (ch === '.' ? -1 : Number(ch))), given };
      // Logic steps give the answer of a board made here; else search.
      const byLogic = logicFill(p);
      if (byLogic) { p.solution = byLogic; return p; }
      const res = solve(p, 2);
      if (res.solutions.length !== 1) throw new Error('Puzzle has no unique solution');
      p.solution = res.solutions[0];
      return p;
    },
    newState: (p) => new Int32Array(p.n * p.n),
    saveState: (s) => Array.from(s).join(','),
    loadState(p, v) {
      const s = new Int32Array(p.n * p.n);
      const parts = String(v).split(',');
      if (parts.length === s.length) parts.forEach((x, k) => { const y = Number(x); if (y >= 0 && y <= s.length) s[k] = y; });
      return s;
    },
    render,
    check: (p, s) => s.every((v, k) => (p.given[k] || v) === p.solution[k]),
    look: (p, s, k) => String(p.given[k] || s[k] || 'open'),
    hints,
    applyHint(p, s, h) { for (const k of h.cells) if (!p.given[k]) s[k] = h.v; },
  });
})();
