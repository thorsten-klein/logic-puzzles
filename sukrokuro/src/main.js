// Sukrokuro. Every row and column has one black cell; its white cells
// hold 1 to N once each. A black cell can give the sums of the white
// cells to its right and below (up to the next black cell or the edge).
// A dot sits between two side neighbours exactly when they differ by 1.
// Special rule (p.diag): the sums run along the diagonals instead, in up
// to four directions. A black cell gives at most two, in opposite
// corners, so one line can split it into two halves.
// Board size S = N + 1. In the solver a black cell holds the value S.

(() => {
  // Side pairs [a, b, dot]: b is right of or below a, both white.
  function pairs(p) {
    const { S, black, dots } = p, out = [];
    for (let k = 0; k < S * S; k++) {
      if (black[k]) continue;
      const r = Math.floor(k / S), c = k % S;
      if (c < S - 1 && !black[k + 1]) out.push([k, k + 1, dots[2 * k]]);
      if (r < S - 1 && !black[k + S]) out.push([k, k + S, dots[2 * k + 1]]);
    }
    return out;
  }

  // Directions of the sums: row step, column step, name in hints, and the
  // CSS class of the number in the black cell.
  const STRAIGHT = [[0, 1, 'right of', 'sk-right'], [1, 0, 'below', 'sk-down']];
  const DIAGONAL = [[-1, 1, 'diagonally up and right of', 'sk-right'], [1, 1, 'diagonally down and right of', 'sk-down-right'],
    [1, -1, 'diagonally down and left of', 'sk-down'], [-1, -1, 'diagonally up and left of', 'sk-up-left']];
  const dirsOf = (p) => (p.diag ? DIAGONAL : STRAIGHT);
  // p.sum holds one entry per cell and direction.
  const sumAt = (p, k, d) => dirsOf(p).length * k + d;

  // White cells from black cell k in direction d, up to the next black
  // cell or the edge.
  function run(p, k, d) {
    const { S, black } = p, [dr, dc] = dirsOf(p)[d], out = [];
    let r = Math.floor(k / S) + dr, c = (k % S) + dc;
    while (r >= 0 && c >= 0 && r < S && c < S && !black[r * S + c]) {
      out.push(r * S + c);
      r += dr;
      c += dc;
    }
    return out;
  }

  // Sum clues: [black cell, direction, cells, sum].
  function sums(p) {
    const out = [];
    for (let k = 0; k < p.S * p.S; k++) {
      for (const d of dirsOf(p).keys()) {
        const want = p.sum[sumAt(p, k, d)];
        if (want) out.push([k, d, run(p, k, d), want]);
      }
    }
    return out;
  }

  const near = (m) => (m << 1) | (m >> 1);

  // Cells on a diagonal may hold equal numbers. lists: the values each
  // cell can take. Returns per cell the values that fit the sum.
  function sumWays(lists, want) {
    const add = (sums, vs, sign) => new Set([...sums].flatMap((x) => vs.map((v) => x + sign * v)));
    // after[i]: totals of the first i cells from which the sum can be reached.
    const after = [new Set([want])];
    for (const vs of lists.toReversed()) after.unshift(add(after[0], vs, -1));
    let before = new Set([0]);
    return lists.map((vs, i) => {
      const seen = vs.filter((v) => [...before].some((x) => after[i + 1].has(x + v)));
      before = add(before, vs, 1);
      return new Set(seen);
    });
  }

  // Strikes out the values that do not fit a diagonal sum.
  function pruneDiagonal(cells, cand, want) {
    const seen = sumWays(cells.map((k) => Latin.values(cand[k])), want);
    cells.forEach((k, i) => { cand[k] = [...seen[i]].reduce((m, v) => m | (1 << v), 0); });
    return seen.every((x) => x.size > 0);
  }

  // Strikes out the values that do not fit a sum to the right or below.
  function pruneStraight(cells, cand, want) {
    const ok = (vals) => vals.reduce((x, y) => x + y, 0) === want;
    ok.partial = (vals, i) => vals.slice(0, i + 1).reduce((x, y) => x + y, 0) < want + (i + 1 === cells.length ? 1 : 0);
    return Latin.filterGroup(cells, cand, ok);
  }

  // Prune for Latin.propagate: the dots and the sums.
  function makePrune(p) {
    const list = pairs(p), clues = sums(p), pruneSum = p.diag ? pruneDiagonal : pruneStraight;
    return (cand) => {
      for (const [a, b, dot] of list) {
        if (dot) { cand[a] &= near(cand[b]); cand[b] &= near(cand[a]); }
        else {
          // No dot: a known value rules out its two neighbours.
          if (Latin.bitCount(cand[b]) === 1) cand[a] &= ~near(cand[b]);
          if (Latin.bitCount(cand[a]) === 1) cand[b] &= ~near(cand[a]);
        }
        if (!cand[a] || !cand[b]) return false;
      }
      return clues.every(([, , cells, want]) => pruneSum(cells, cand, want));
    };
  }

  function start(p) {
    const given = Int8Array.from(p.given, (v, k) => (p.black[k] ? p.S : v));
    return Latin.startCand(p.S, given);
  }

  function solve(p, stopAt = 2, nodes = 20000) {
    return Latin.solve(p.S, start(p), makePrune(p), stopAt, nodes);
  }

  // --- Making a board ------------------------------------------------

  // The directions in which black cell k gets a sum. A single cell gets
  // none: its sum would give the number away.
  function sumDirs(p, k) {
    const all = [...dirsOf(p).keys()].filter((d) => run(p, k, d).length > 1);
    if (!p.diag || !all.length) return all;
    // One of the two diagonals: a random direction and its opposite.
    const pick = PuzzleShell.shuffle(all.slice())[0];
    return all.filter((d) => d % 2 === pick % 2);
  }

  function fromSquare(S, sq, diag) {
    const N = S * S;
    const p = { S, black: Uint8Array.from(sq, (v) => (v === S ? 1 : 0)), dots: new Uint8Array(2 * N), given: new Int8Array(N) };
    if (diag) p.diag = true;
    p.sum = new Int16Array(dirsOf(p).length * N);
    for (const [a, b] of pairs(p)) p.dots[2 * a + (b === a + 1 ? 0 : 1)] = Math.abs(sq[a] - sq[b]) === 1 ? 1 : 0;
    for (let k = 0; k < N; k++) {
      if (!p.black[k]) continue;
      for (const d of sumDirs(p, k)) p.sum[sumAt(p, k, d)] = run(p, k, d).reduce((x, j) => x + sq[j], 0);
    }
    return p;
  }

  // True if easy steps alone fill the whole board.
  function isEasy(p) {
    const s = new Int8Array(p.S * p.S);
    for (;;) {
      const steps = easySteps(p, s);
      if (!steps.length) return s.every((v, k) => v || p.black[k] || p.given[k]);
      for (const x of steps) s[x.k] = x.v;
    }
  }

  // Givens until easy steps can solve it (all givens always can), then
  // fewer sums and givens while they still can. Diagonal sums all stay:
  // the dots alone settle most cells, so nearly all sums would go.
  function generate(S, opts = {}) {
    let sq = Latin.randomSquare(S), p = fromSquare(S, sq, opts.diag);
    // Some layouts have hardly any diagonal of two cells or more.
    while (p.diag && p.sum.filter(Boolean).length < 2) {
      sq = Latin.randomSquare(S);
      p = fromSquare(S, sq, true);
    }
    p.solution = Int8Array.from(sq, (v) => (v === S ? 0 : v));
    const order = PuzzleShell.shuffle([...sq.keys()].filter((k) => !p.black[k]));
    for (let i = 0; i < order.length && !isEasy(p); i++) p.given[order[i]] = sq[order[i]];
    const allSums = p.sum.slice();
    for (const i of PuzzleShell.shuffle([...p.sum.keys()])) {
      if (p.diag || !p.sum[i]) continue;
      const keep = p.sum[i];
      p.sum[i] = 0;
      if (!isEasy(p)) p.sum[i] = keep;
    }
    for (const k of PuzzleShell.shuffle([...p.given.keys()])) {
      if (!p.given[k]) continue;
      const keep = p.given[k];
      p.given[k] = 0;
      if (!isEasy(p)) p.given[k] = keep;
    }
    PuzzleShell.addClues(p.sum, allSums, p.given, p.solution);
    return p;
  }

  // --- Hints ---------------------------------------------------------

  function hintSetup(p, s) {
    const { S, black, given } = p, N = S * S;
    const name = (k) => PuzzleShell.cellName(k, S);
    const all = Array.from({ length: S - 1 }, (_, i) => i + 1);
    const cand = Array.from({ length: N }, (_, k) => {
      if (black[k]) return [S];
      if (given[k]) return [given[k]];
      return s[k] ? [s[k]] : all.slice();
    });
    const units = [];
    for (let i = 0; i < S; i++) {
      const row = all.concat(S).map((_, c) => i * S + c).filter((k) => !black[k]);
      const col = all.concat(S).map((_, r) => r * S + i).filter((k) => !black[k]);
      units.push({ name: `row ${i + 1}`, cells: row, distinct: true }, { name: `column ${PuzzleShell.colName(i)}`, cells: col, distinct: true });
    }
    for (const [a, b, dot] of pairs(p)) {
      units.push({
        name: dot ? `the dot between ${name(a)} and ${name(b)}` : `the gap between ${name(a)} and ${name(b)} (no dot)`,
        cells: [a, b],
        ok(get) {
          const x = get(a), y = get(b);
          return !x || !y || (Math.abs(x - y) === 1) === !!dot;
        },
      });
    }
    for (const [k, d, cells, want] of sums(p)) {
      const title = `the sum ${want} ${dirsOf(p)[d][2]} ${name(k)}`;
      if (p.diag) {
        units.push({
          name: title,
          cells,
          ways(c) {
            const seen = sumWays(cells.map((j) => c[j]), want);
            return { seen, any: seen.every((x) => x.size > 0) };
          },
        });
        continue;
      }
      units.push({
        name: title,
        cells,
        ok(get, full) {
          const vs = cells.map(get);
          const known = vs.filter(Boolean);
          if (new Set(known).size !== known.length) return false;
          const total = known.reduce((x, y) => x + y, 0);
          return full ? total === want : total + (vs.length - known.length) <= want;
        },
      });
    }
    return { cand, units, name, say: String };
  }

  // --- Easy steps ----------------------------------------------------
  // What a person can see: from the numbers on the board, at most
  // MAX_FACTS facts settle a cell. A fact is one look at one row, column,
  // dot, gap or sum. It may use notes: facts about other cells.
  const MAX_FACTS = 3;

  // The values left in each cell after a look at its row and column.
  function startValues(p, o) {
    const { S } = p, known = o.cand.map((c) => (c.length === 1 ? c[0] : 0));
    return o.cand.map((c, k) => {
      if (known[k]) return c;
      const r = Math.floor(k / S);
      return c.filter((v) => !known.some((x, j) => x === v && (Math.floor(j / S) === r || j % S === k % S)));
    });
  }

  // One look at every unit: per cell, the facts [{ unit, vals }] with the
  // values that the unit rules out there.
  function look(o, cand) {
    const facts = cand.map(() => []);
    for (const unit of o.units) {
      const w = PuzzleShell.unitWays(o, cand, unit);
      if (w.capped) continue;
      unit.cells.forEach((k, i) => {
        const vals = cand[k].filter((v) => !w.seen[i].has(v));
        if (vals.length) facts[k].push({ unit, vals });
      });
    }
    return facts;
  }

  const strike = (cand, facts) => cand.map((c, k) => c.filter((v) => !facts[k].some((f) => f.vals.includes(v))));

  // Few facts that together rule out all of `vals` (most values first).
  function cover(facts, vals) {
    const out = [];
    let left = vals;
    while (left.length) {
      const gain = (f) => f.vals.filter((v) => left.includes(v)).length;
      const best = facts.reduce((a, b) => (gain(b) > gain(a) ? b : a));
      out.push({ unit: best.unit, vals: left.filter((v) => best.vals.includes(v)) });
      left = left.filter((v) => !best.vals.includes(v));
    }
    return out;
  }

  // The cells whose notes a fact about cell k really needs.
  function neededNotes(o, first, noted, k, { unit, vals }) {
    const cand = first.slice(), at = unit.cells.indexOf(k);
    const cells = unit.cells.filter((j) => j !== k && noted[j].length < first[j].length);
    for (const j of cells) cand[j] = noted[j];
    return cells.filter((j) => {
      cand[j] = first[j];
      const w = PuzzleShell.unitWays(o, cand, unit);
      if (!w.capped && vals.every((v) => !w.seen[at].has(v))) return false;
      cand[j] = noted[j];
      return true;
    });
  }

  // All cells that easy steps settle now: [{ k, v, facts }], where facts
  // is a list of { k, unit, vals }, notes first. Steps without notes come
  // alone if there are any.
  function easySteps(p, s) {
    const o = hintSetup(p, s), first = startValues(p, o);
    const facts1 = look(o, first), noted = strike(first, facts1);
    const about = (facts, k, vals) => cover(facts, vals).map((f) => ({ ...f, k }));
    const gone = (k, cand) => first[k].filter((v) => !cand[k].includes(v));
    const settled = (cand) => [...cand.keys()].filter((k) => cand[k].length === 1 && !p.black[k] && !p.given[k] && !s[k]);
    const fits = (x) => x.facts.length <= MAX_FACTS;
    const plain = settled(noted).map((k) => ({ k, v: noted[k][0], facts: about(facts1[k], k, gone(k, noted)) })).filter(fits);
    if (plain.length) return plain;
    const facts2 = look(o, noted), last = strike(noted, facts2);
    return settled(last).map((k) => {
      const own = about([...facts1[k], ...facts2[k]], k, gone(k, last));
      const cells = new Set(own.flatMap((f) => neededNotes(o, first, noted, k, f)));
      const notes = [...cells].flatMap((j) => about(facts1[j], j, gone(j, noted)));
      return { k, v: last[k][0], facts: [...notes, ...own] };
    }).filter(fits);
  }

  const list = (vs, word) => (vs.length > 1 ? `${vs.slice(0, -1).join(', ')} ${word} ${vs.at(-1)}` : `${vs[0]}`);

  // The text of an easy step: every fact it needs, one per line.
  function easyReason(p, { k, v, facts }) {
    const name = (j) => PuzzleShell.cellName(j, p.S);
    const lines = facts.map((f) => {
      const unit = f.unit.name.charAt(0).toUpperCase() + f.unit.name.slice(1);
      return `${unit} can not follow the rules with ${list(f.vals, 'or')} at ${name(f.k)}.`;
    });
    if (!lines.length) lines.push(`The row and the column of ${name(k)} already hold all other numbers.`);
    lines[lines.length - 1] += ` So ${name(k)} is ${v}.`;
    return lines.join('\n');
  }

  function hints(p, s) {
    const { S, solution: sol } = p, N = S * S;
    for (let k = 0; k < N; k++) if (s[k] && s[k] !== sol[k]) return [{ cells: [k], v: 0, reason: 'This number is wrong.' }];
    const [easy] = easySteps(p, s).sort((a, b) => a.facts.length - b.facts.length);
    if (easy) return [{ cells: [easy.k], v: easy.v, reason: easyReason(p, easy),
      get details() { return PuzzleShell.unitHint({ ...hintSetup(p, s), want: (k, c) => k === easy.k && c.length === 1 })?.details; } }];
    // Boards from old links can need harder steps.
    const o = hintSetup(p, s);
    const open = (k) => !p.black[k] && !p.given[k] && !s[k];
    const step = PuzzleShell.unitHint({ ...o, want: (k, c) => c.length === 1 && open(k) });
    if (step) return [{ cells: [step.k], v: step.v, reason: step.reason, details: step.details }];
    const k = [...sol.keys()].find((j) => open(j));
    return k === undefined ? [] : [{ cells: [k], v: sol[k], reason: `No simple step is left. ${o.name(k)} is ${sol[k]}.` }];
  }

  // --- Page ----------------------------------------------------------

  const check = (p, s) => s.every((v, k) => p.black[k] || p.given[k] || v === p.solution[k]);

  // The sums of black cell k, and the line that splits the cell.
  function drawSums(p, k, el) {
    for (const [d, [, , , cls]] of dirsOf(p).entries()) {
      const v = p.sum[sumAt(p, k, d)];
      if (!v) continue;
      el.classList.add('has-clue');
      if (p.diag) el.classList.add('has-diag');
      // Up left and down right: the line goes the other way.
      if (p.diag && d % 2) el.classList.add('sk-flip');
      const t = document.createElement('span');
      t.className = cls;
      t.textContent = v;
      el.append(t);
    }
  }

  function render(p, s, opts = {}) {
    const { S, black, dots, given, solution } = p;
    const { readonly, result, hint, onChange } = opts;
    const hintCells = new Set(hint ? hint.cells : []);
    return PuzzleShell.gridBoard({
      rows: S, cols: S, cellPx: PuzzleShell.fitCell(S, 48), className: 'pz-board sk-board', readonly,
      renderCell(k, el) {
        if (black[k]) {
          el.classList.add('black');
          drawSums(p, k, el);
          return;
        }
        if (dots[2 * k]) { const d = document.createElement('span'); d.className = 'sk-dot sk-dot-r'; el.append(d); }
        if (dots[2 * k + 1]) { const d = document.createElement('span'); d.className = 'sk-dot sk-dot-b'; el.append(d); }
        if (hintCells.has(k)) el.classList.add('hint');
        if (given[k]) { el.classList.add('given'); el.append(String(given[k])); return; }
        if (result) {
          el.append(String(solution[k]));
          el.classList.add(PuzzleShell.resultClass(s[k], solution[k]));
        } else if (readonly) el.append(s[k] ? String(s[k]) : '');
        else {
          el.appendChild(PuzzleShell.digitInput({ r: Math.floor(k / S), c: k % S, value: s[k], max: S - 1,
            onSet: (v) => { s[k] = v; onChange(false); } }));
        }
      },
    });
  }

  PuzzleShell.start({
    id: 'sukrokuro',
    name: 'Sukrokuro',
    rules: 'Fill the white cells with the numbers 1 to N: each row and each column has one black cell, ' +
      'and its white cells hold every number once. A number in a black cell is the sum of the white cells to its right ' +
      '(top number) or below it (bottom number), up to the next black cell or the edge. ' +
      'A dot sits between two white cells exactly when their numbers differ by 1.',
    controls: 'Click a white cell and type a number. Arrow keys move between cells.',
    size: { min: 5, max: 8, def: 6 },
    direct: true,
    options: [{
      id: 'diag',
      label: 'Special rule: sums run diagonally',
      def: false,
      direct: true,
      rules: 'Fill the white cells with the numbers 1 to N: each row and each column has one black cell, ' +
        'and its white cells hold every number once. A number in a corner of a black cell is the sum of the white cells ' +
        'on the diagonal that starts at this corner, up to the next black cell or the edge. A diagonal may hold the same ' +
        'number more than once. A black cell has at most two sums, in opposite corners. ' +
        'A dot sits between two white cells exactly when their numbers differ by 1.',
    }],
    changeRules(p, { diag }) {
      const q = fromSquare(p.S, Array.from(p.solution, (v) => v || p.S), diag);
      return Object.assign(q, { given: p.given, solution: p.solution });
    },
    ruleNotes: (p) => (p.diag ? ['Sums run diagonally. A number in a corner of a black cell adds up the diagonal that starts at this corner.'] : []),
    solvedText: 'Every sum and dot checks out — nicely done.',
    generate,
    // Per cell: '#' black, else its given digit or '.'. Dots: 2 bits per
    // cell (right, below) as one character. Sums: list of index:sum.
    encode(p) {
      const N = p.S * p.S;
      const g = Array.from({ length: N }, (_, k) => (p.black[k] ? '#' : p.given[k] || '.')).join('');
      const dots = Array.from({ length: N }, (_, k) => p.dots[2 * k] + 2 * p.dots[2 * k + 1]).join('');
      const sumList = [...p.sum.keys()].filter((i) => p.sum[i]).map((i) => `${i}:${p.sum[i]}`).join(',');
      return { S: p.S, g, dots, sums: sumList, ...(p.diag ? { d: 1 } : {}) };
    },
    decode(d) {
      const S = d?.S;
      if (!Number.isInteger(S) || S < 3 || S > 10) throw new Error('Invalid size');
      const N = S * S;
      const g = String(d.g), dt = String(d.dots);
      if (g.length !== N || !/^[#.1-9]*$/.test(g) || dt.length !== N || !/^[0-3]*$/.test(dt)) throw new Error('Invalid board');
      const p = { S, black: new Uint8Array(N), dots: new Uint8Array(2 * N), given: new Int8Array(N) };
      if (d.d === 1) p.diag = true;
      const nDirs = dirsOf(p).length;
      p.sum = new Int16Array(nDirs * N);
      for (let k = 0; k < N; k++) {
        if (g[k] === '#') p.black[k] = 1;
        else if (g[k] !== '.') p.given[k] = Number(g[k]);
        p.dots[2 * k] = Number(dt[k]) & 1;
        p.dots[2 * k + 1] = Number(dt[k]) >> 1;
      }
      for (const part of String(d.sums || '').split(',').filter(Boolean)) {
        const [i, v] = part.split(':').map(Number);
        if (!(i >= 0 && i < nDirs * N && p.black[Math.floor(i / nDirs)] && v > 0)) throw new Error('Invalid sums');
        p.sum[i] = v;
      }
      const res = solve(p, 2, 50000);
      if (res.solutions.length !== 1) throw new Error('Puzzle has no unique solution');
      p.solution = Int8Array.from(res.solutions[0], (v) => (v === S ? 0 : v));
      return p;
    },
    newState: (p) => new Int8Array(p.S * p.S),
    saveState: (s) => Array.from(s).join(''),
    loadState(p, v) {
      const s = new Int8Array(p.S * p.S);
      const t = String(v);
      if (t.length === s.length) [...t].forEach((x, k) => { const y = Number(x); if (y >= 0 && y < p.S && !p.black[k] && !p.given[k]) s[k] = y; });
      return s;
    },
    render,
    check,
    look: (p, s, k) => (p.black[k] ? '' : String(p.given[k] || s[k] || 'open')),
    hints,
    applyHint(p, s, h) { s[h.cells[0]] = h.v; },
  });
})();
