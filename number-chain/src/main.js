// Number Chain. Every cell holds a number from 1 to N. Draw one line
// through cell centres from the top left corner to the bottom right
// corner. The cells on the line hold each number from 1 to N exactly once.
// Built on the shared Links engine.

(() => {
  const { LINE } = Loop;

  function model(p) {
    const { R, C, num, top } = p;
    const g = Loop.grid(R, C);
    const label = new Int8Array(R * C).fill(-1);
    label[0] = 1;
    label[R * C - 1] = 1;
    const step = [-C, C, -1, 1];
    function rule(s, log) {
      const r = endNumberRule(s, log);
      if (r) return r;
      return piecesOk(s) && walkOk(s) ? 0 : Loop.broken(log, `the line does not pass each number from 1 to ${top} once`);
    }

    // A cell with the start's or the end's number is not on the line.
    function endNumberRule(s, log) {
      for (let k = 1; k < R * C - 1; k++) {
        const end = num[k] === num[0] ? 'start' : num[k] === num[R * C - 1] && 'end';
        if (!end) continue;
        const open = g.cellEdges[k].filter((e) => e >= 0 && s[e] !== Loop.CROSS);
        if (!open.length) continue;
        if (open.some((e) => s[e] === LINE)) return Loop.broken(log, `the line passes this cell, which has the same number as the ${end} cell`, k);
        for (const e of open) s[e] = Loop.CROSS;
        if (log) log.push({ edges: open, v: Loop.CROSS, reason: `This cell has the same number as the ${end} cell, which is on the line. So the line does not pass here.` });
        return open.length;
      }
      return 0;
    }

    // Every piece of line: its numbers differ. All line cells: at most N.
    function piecesOk(s) {
      const seenCell = new Uint8Array(R * C);
      let used = 0;
      for (let k = 0; k < R * C; k++) {
        if (seenCell[k] || !g.cellEdges[k].some((e) => e >= 0 && s[e] === LINE)) continue;
        const piece = linePiece(s, k, seenCell);
        used += piece.length;
        if (new Set(piece.map((x) => num[x])).size !== piece.length) return false;
      }
      return used <= top;
    }

    // Cells of the line piece through k.
    function linePiece(s, k, seenCell) {
      const piece = [k];
      seenCell[k] = 1;
      for (const x of piece) {
        g.cellEdges[x].forEach((e, d) => {
          const y = x + step[d];
          if (e >= 0 && s[e] === LINE && !seenCell[y]) {
            seenCell[y] = 1;
            piece.push(y);
          }
        });
      }
      return piece;
    }

    // Walk from the start: numbers met must all differ.
    function walkOk(s) {
      const seen = new Set([num[0]]);
      let x = 0, from = -1;
      for (let guard = 0; guard < R * C; guard++) {
        const d = [0, 1, 2, 3].find((q) => q !== from && g.cellEdges[x][q] >= 0 && s[g.cellEdges[x][q]] === LINE);
        if (d === undefined) break;
        x += step[d];
        from = d ^ 1;
        if (seen.has(num[x])) return false;
        seen.add(num[x]);
      }
      if (seen.size > top) return false;
      return x !== R * C - 1 || seen.size === top;
    }
    return { g, label, fill: false, rule };
  }

  // Random path from the top left to the bottom right corner.
  function randomPath(n, len) {
    const N = n * n, goal = N - 1;
    for (let t = 0; t < 200; t++) {
      const path = [0];
      const used = new Uint8Array(N);
      used[0] = 1;
      let ok = false;
      const dist = (k) => (n - 1 - Math.floor(k / n)) + (n - 1 - (k % n));
      for (let guard = 0; guard < N * 4; guard++) {
        const k = path.at(-1);
        if (k === goal) { ok = path.length === len; break; }
        const left = len - path.length;
        const r = Math.floor(k / n), c = k % n;
        const opts = [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]]
          .filter(([a, b]) => a >= 0 && b >= 0 && a < n && b < n && !used[a * n + b])
          .map(([a, b]) => a * n + b)
          .filter((j) => dist(j) <= left - 1 && (j !== goal || left === 1));
        if (!opts.length) break;
        const j = opts[Math.floor(Math.random() * opts.length)];
        used[j] = 1;
        path.push(j);
      }
      if (ok) return path;
    }
    return null;
  }

  // Repair: while logic is stuck, a cell off the path next to an open
  // edge gets the number of the start or the end. Those numbers are on
  // the line already, so the line can not use that cell. True once the
  // answer is unique.
  function repair(p, path) {
    const { num } = p;
    const N = num.length;
    const g = Loop.grid(p.R, p.C);
    const onPath = new Set(path);
    for (let fix = 0; fix < 60; fix++) {
      const t = Links.logicSolve(model(p));
      if (!t) return false;
      if (Links.solvedBy(t)) return Links.complete(model(p), t);
      const sure = [num[0], num[N - 1]];
      const open = [...new Set(g.ends.filter((_, e) => t[e] === Loop.UNKNOWN).flat())].filter((x) => !onPath.has(x) && !sure.includes(num[x]));
      if (!open.length) return false;
      num[open[Math.floor(Math.random() * open.length)]] = sure[Math.floor(Math.random() * 2)];
    }
    return false;
  }

  // Edge states of the path: LINE on its edges, the rest crossed.
  function pathEdges(n, path) {
    const state = new Uint8Array(Loop.grid(n, n).E).fill(2);
    for (let i = 0; i + 1 < path.length; i++) {
      const [a, b] = [path[i], path[i + 1]].sort((x, y) => x - y);
      const e = b - a === 1 ? Math.floor(a / n) * (n - 1) + (a % n) : n * (n - 1) + a;
      state[e] = LINE;
    }
    return state;
  }

  function generate(n) {
    const deadline = PuzzleShell.makeUntil(8000);
    while (Date.now() < deadline) {
      const N = n * n;
      const len = 2 * n - 1 + 2 * Math.floor(Math.random() * (n - 1));
      const path = randomPath(n, len);
      if (!path) continue;
      const num = new Int8Array(N);
      const vals = PuzzleShell.shuffle(Array.from({ length: len }, (_, i) => i + 1));
      path.forEach((k, i) => { num[k] = vals[i]; });
      for (let k = 0; k < N; k++) if (!num[k]) num[k] = 1 + Math.floor(Math.random() * len);
      const p = { R: n, C: n, num, top: len };
      if (!repair(p, path)) continue;
      p.solution = pathEdges(n, path);
      return p;
    }
    return null;
  }

  Links.startGame({
    id: 'number-chain',
    name: 'Number Chain',
    rules: 'Every cell holds a number from 1 to N, where N is the largest number in the grid. Draw one line through the centres of ' +
      'cells from the top left corner to the bottom right corner. The cells on the line hold every number from 1 to N ' +
      'exactly once.',
    size: { min: 4, max: 10, def: 6 },
    solvedText: 'An unbroken chain — nicely done.',
    generate,
    encode: (p) => ({ n: p.R, t: p.top, g: Array.from(p.num, (v) => v.toString(36)).join('') }),
    decode(d) {
      const n = d?.n;
      if (!Number.isInteger(n) || n < 2 || n > 12) throw new Error('Invalid board size');
      if (typeof d.g !== 'string' || d.g.length !== n * n || !Number.isInteger(d.t)) throw new Error('Invalid numbers');
      return { R: n, C: n, top: d.t, num: Int8Array.from(d.g, (ch) => Number.parseInt(ch, 36)) };
    },
    model,
    drawCell: (p) => (svg, k, x, y, s) => {
      const NS = 'http://www.w3.org/2000/svg';
      if (k === 0 || k === p.R * p.C - 1) {
        const o = document.createElementNS(NS, 'circle');
        o.setAttribute('cx', x); o.setAttribute('cy', y); o.setAttribute('r', s * 0.34);
        o.setAttribute('class', 'll-white');
        svg.appendChild(o);
      }
      const t = document.createElementNS(NS, 'text');
      t.setAttribute('x', x); t.setAttribute('y', y); t.setAttribute('font-size', s * 0.36);
      t.setAttribute('class', 'll-num');
      t.textContent = p.num[k];
      svg.appendChild(t);
    },
  });
})();
