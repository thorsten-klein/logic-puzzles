// Hukuwall. Draw a line across or down through every cell without a
// letter. Cells next to each other with the same direction make one
// line. Each letter stands for a number: the total length of the lines
// that end at it. Same letters have the same number, different letters
// different numbers. The lines at one letter all have different
// lengths, and every letter has at least one line. Some cells are given.
// Cell values: 1 across, 2 down (0 in the state: not set yet).

(() => {
  const ACROSS = 1, DOWN = 2;
  const SAY = { [ACROSS]: 'a line across', [DOWN]: 'a line down' };
  const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const { el } = Cells;

  // --- Lines and letters ---------------------------------------------

  // The line that ends next to letter cell k, coming from side (dr, dc):
  // { len, closed } or null if there is none. closed: its far end is
  // known. Unknown cells (0) next to the letter: { open: true }.
  function lineAt(p, val, k, dr, dc) {
    const { n, letter } = p;
    const dir = dr ? DOWN : ACROSS;
    let r = Math.floor(k / n) + dr, c = (k % n) + dc, len = 0;
    for (;;) {
      if (r < 0 || c < 0 || r >= n || c >= n) return { len, closed: true };
      const j = r * n + c;
      if (letter[j] || (val[j] && val[j] !== dir)) return len ? { len, closed: true } : null;
      if (!val[j]) return len ? { len, closed: false } : { open: true };
      len++;
      r += dr; c += dc;
    }
  }

  // What is known about letter cell k: lengths of its known lines, the
  // smallest total, and whether all is known.
  function letterInfo(p, val, k) {
    const lens = [];
    let done = true, low = 0;
    for (const [dr, dc] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
      const line = lineAt(p, val, k, dr, dc);
      if (!line) continue;
      if (line.open) { done = false; continue; }
      low += line.len;
      if (line.closed) lens.push(line.len);
      else done = false;
    }
    return { lens, low, done };
  }

  // Numbers of the letters with all lines known, and the smallest totals
  // of the others. `bad` tells if a letter breaks a rule on its own.
  function letterValues(p, val) {
    const { letter } = p, value = new Map(), lows = [];
    for (let k = 0; k < letter.length; k++) {
      if (!letter[k]) continue;
      const { lens, low, done } = letterInfo(p, val, k);
      if (new Set(lens).size !== lens.length) return { bad: 'same length' };
      if (!done) lows.push([letter[k], low]);
      else if (!low) return { bad: 'no line' };
      else if (value.has(letter[k]) && value.get(letter[k]) !== low) return { bad: 'two numbers' };
      else value.set(letter[k], low);
    }
    return { bad: null, value, lows };
  }

  // Problems with the known cells, or null if none.
  function broken(p, val) {
    const r = letterValues(p, val);
    if (r.bad) return r.bad;
    const vs = [...r.value.values()];
    if (new Set(vs).size !== vs.length) return 'same number';
    for (const [l, low] of r.lows) if (r.value.has(l) && low > r.value.get(l)) return 'too long';
    return null;
  }

  // --- Solver --------------------------------------------------------

  function solve(p, stopAt = 2, maxNodes = 400000) {
    const { n, letter, fixed } = p, val = new Uint8Array(n * n), solutions = [];
    let nodes = 0;
    const rec = (k) => {
      if (solutions.length >= stopAt || ++nodes > maxNodes) return;
      if (k === n * n) { solutions.push(Uint8Array.from(val)); return; }
      if (letter[k]) { rec(k + 1); return; }
      for (const v of fixed[k] ? [fixed[k]] : [ACROSS, DOWN]) {
        val[k] = v;
        if (!broken(p, val)) rec(k + 1);
      }
      val[k] = 0;
    };
    rec(0);
    return { solutions, capped: nodes > maxNodes };
  }

  // --- Making a board ------------------------------------------------

  // Letters on about a third of the cells, random lines, letters named by
  // their numbers. Null if the lines break a rule.
  function randomBoard(n) {
    const N = n * n, at = new Uint8Array(N), val = new Uint8Array(N);
    for (const k of PuzzleShell.shuffle([...at.keys()]).slice(0, Math.round(N * 0.35))) at[k] = 1;
    for (let k = 0; k < N; k++) if (!at[k]) val[k] = Math.random() < 0.5 ? ACROSS : DOWN;
    const p = { n, letter: at, fixed: new Uint8Array(N) }, names = new Map(), letter = new Uint8Array(N);
    for (let k = 0; k < N; k++) {
      if (!at[k]) continue;
      const { lens, low } = letterInfo(p, val, k);
      if (!low || new Set(lens).size !== lens.length) return null;
      if (!names.has(low)) names.set(low, names.size + 1);
      letter[k] = names.get(low);
    }
    return { n, letter, fixed: new Uint8Array(N), solution: val };
  }

  // --- Hints ---------------------------------------------------------

  function hintSetup(p, s) {
    const { n, letter, fixed } = p, N = n * n;
    const name = (k) => PuzzleShell.cellName(k, n);
    // Letter cells get a stand-in value so every cell is settled.
    const cand = Array.from({ length: N }, (_, k) => {
      if (letter[k]) return [3];
      if (fixed[k]) return [fixed[k]];
      return s[k] ? [s[k]] : [ACROSS, DOWN];
    });
    const units = [];
    for (let k = 0; k < N; k++) if (cand[k].length > 1) units.push(cellUnit(p, k, name));
    return { cand, units, name, say: (v) => SAY[v], maxWays: 20000 };
  }

  // Cell k by the letters: with the cells known so far, a direction must
  // not break a letter's rules.
  function cellUnit(p, k, name) {
    return {
      name: `the letters near ${name(k)}`,
      cells: [k],
      ways(cand) {
        const val = cand.map((c) => (c.length === 1 && c[0] !== 3 ? c[0] : 0));
        const ok = cand[k].filter((v) => { val[k] = v; return !broken(p, val); });
        return { any: ok.length > 0, seen: [new Set(ok)] };
      },
    };
  }

  // The line of value v in the cell at (x, y): from edge to edge, so
  // lines of cells next to each other join.
  function drawLine(g, x, y, s, v, cls) {
    if (v === ACROSS) el('line', { x1: x, y1: y + s / 2, x2: x + s, y2: y + s / 2, class: 'hw-line' + cls }, g);
    if (v === DOWN) el('line', { x1: x + s / 2, y1: y, x2: x + s / 2, y2: y + s, class: 'hw-line' + cls }, g);
  }

  // g: per cell '.', or its letter. f: per cell 0, or its given value.
  Cells.startGame({
    id: 'hukuwall',
    name: 'Hukuwall',
    rules: 'Draw a line across or down through every cell without a letter. Cells next to each other with the same direction ' +
      'make one line. Each letter stands for a number: the total length of the lines that end next to it. ' +
      'Same letters have the same number, different letters different numbers. The lines at one letter all have different ' +
      'lengths, and every letter has at least one line. Grey lines are given.',
    controls: 'Click a cell for a line across, again for a line down, again to clear. Right click cycles the other way.',
    size: { min: 4, max: 7, def: 5 },
    solvedText: 'Every letter adds up — nicely done.',
    order: [0, ACROSS, DOWN],
    clue: (p, k) => p.letter[k] > 0,
    make: randomBoard,
    solve,
    setup: hintSetup,
    say: SAY,
    wrong: 'This line is wrong.',
    prefix: 'hw',
    cellPx: [30, 52],
    drawClue(g, p, k, x, y, s) {
      el('rect', { x: x + 3, y: y + 3, width: s - 6, height: s - 6, rx: 4, class: 'hw-box' }, g);
      el('text', { x: x + s / 2, y: y + s / 2, 'font-size': s * 0.45, class: 'pt-clue hw-letter' }, g).textContent = LETTERS[p.letter[k] - 1];
    },
    drawValue: drawLine,
    encode: (p) => ({ n: p.n, g: Array.from(p.letter, (v) => (v ? LETTERS[v - 1] : '.')).join(''), f: p.fixed.join('') }),
    parse(d) {
      const n = Cells.parseGrid(d, ['g', 'f'], { g: /^[.A-Z]*$/, f: /^[0-2]*$/ });
      return { n, letter: Uint8Array.from(String(d.g), (x) => (x === '.' ? 0 : LETTERS.indexOf(x) + 1)), fixed: Uint8Array.from(String(d.f), Number) };
    },
  });
})();
