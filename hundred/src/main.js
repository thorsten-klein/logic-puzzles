// Hundred. Every cell shows a digit. Add one more digit in front of or
// behind it in some cells, so the numbers in each row and each column add
// up to exactly 100.
// p.base: the shown digit per cell. Answer: the number per cell.

(() => {
  const options = (d, full) => {
    if (full) return [full];
    const out = new Set([d]);
    for (let x = 1; x <= 9; x++) out.add(10 * x + d);
    if (d) for (let x = 0; x <= 9; x++) out.add(10 * d + x);
    return [...out];
  };

  function solve(p, stopAt = 2, maxNodes = 300000) {
    const { n, base } = p;
    const opts = Array.from(base, (d, k) => options(d, p.full[k]));
    const v = new Int32Array(n * n);
    const row = new Int32Array(n), col = new Int32Array(n);
    const out = [];
    let nodes = 0;
    (function rec(k) {
      if (out.length >= stopAt || ++nodes > maxNodes) return;
      if (k === n * n) { out.push(Int32Array.from(v)); return; }
      const r = Math.floor(k / n), c = k % n;
      for (const x of opts[k]) {
        const rs = row[r] + x, cs = col[c] + x;
        if (rs > 100 || cs > 100) continue;
        if (c === n - 1 && rs !== 100) continue;
        if (r === n - 1 && cs !== 100) continue;
        // The rest of the row must still reach 100.
        if (rs + (n - 1 - c) * 99 < 100 || cs + (n - 1 - r) * 99 < 100) continue;
        v[k] = x; row[r] = rs; col[c] = cs;
        rec(k + 1);
        row[r] -= x; col[c] -= x;
      }
    })(0);
    return { solutions: out, capped: nodes > maxNodes };
  }

  function fillRandomSolution(n, sol) {
    const hi = Math.floor(200 / n);
    for (let r = 0; r < n - 1; r++) for (let c = 0; c < n - 1; c++) sol[r * n + c] = 1 + Math.floor(Math.random() * hi);
    for (let r = 0; r < n - 1; r++) sol[r * n + n - 1] = 100 - [...new Array(n - 1).keys()].reduce((a, c) => a + sol[r * n + c], 0);
    for (let c = 0; c < n; c++) sol[(n - 1) * n + c] = 100 - [...new Array(n - 1).keys()].reduce((a, r) => a + sol[r * n + c], 0);
  }

  // Each cell shows one digit of its number (both if it is below 10).
  const oneDigit = (x) => {
    if (x < 10) return x;
    return Math.random() < 0.5 ? Math.floor(x / 10) : x % 10;
  };

  function generate(n) {
    const deadline = PuzzleShell.makeUntil(8000);
    while (Date.now() < deadline) {
      const N = n * n;
      const sol = new Int32Array(N);
      fillRandomSolution(n, sol);
      if (sol.some((x) => x < 0 || x > 99)) continue;
      const base = Int8Array.from(sol, oneDigit);
      // Show full numbers in some cells until the answer is unique.
      const p = { n, base, full: new Int32Array(N) };
      const unique = () => { const r = solve(p, 2, 200000); return r.solutions.length === 1 && !r.capped; };
      for (const k of PuzzleShell.shuffle([...new Array(N).keys()])) {
        if (unique()) break;
        if (sol[k] >= 10) p.full[k] = sol[k];
      }
      if (!unique()) continue;
      PuzzleShell.dropGivens(p.full, unique);
      p.solution = sol;
      return p;
    }
    return null;
  }

  // --- Hints: each line adds up to 100 -------------------------------
  // cand[k] lists the numbers cell k can still hold. A number goes when
  // the other cells of its row or column can not make up the rest.
  function lines(n) {
    const out = [];
    for (let r = 0; r < n; r++) out.push({ name: `row ${r + 1}`, cells: [...new Array(n).keys()].map((c) => r * n + c) });
    for (let c = 0; c < n; c++) out.push({ name: `column ${String.fromCodePoint(65 + c)}`, cells: [...new Array(n).keys()].map((r) => r * n + c) });
    return out;
  }

  const list = (xs) => (xs.length > 1 ? `${xs.slice(0, -1).join(', ')} or ${xs.at(-1)}` : String(xs[0]));

  // The rule for cell k in one line: the other cells add up to at least
  // lo and at most hi, so k is between 100 - hi and 100 - lo. Narrows
  // cand[k]; returns the log text, or null when nothing changes.
  function lineStep(p, cand, line, k) {
    const name = (x) => PuzzleShell.cellName(x, p.n);
    const others = line.cells.filter((j) => j !== k);
    const lo = others.reduce((a, j) => a + Math.min(...cand[j]), 0);
    const hi = others.reduce((a, j) => a + Math.max(...cand[j]), 0);
    const keep = cand[k].filter((x) => x >= 100 - hi && x <= 100 - lo);
    if (keep.length === cand[k].length) return null;
    cand[k] = keep;
    const range = lo === hi ? `exactly ${lo}` : `at least ${lo} and at most ${hi}`;
    let is = `is ${keep[0]}`;
    if (keep.length !== 1) is = `is ${Math.max(0, 100 - hi)} to ${100 - lo}: ${list(keep.slice().sort((x, y) => x - y))}`;
    return `${name(k)} ${is}. The other cells of ${line.name} add up to ${range}.`;
  }

  // Strikes numbers until stuck. Log entries { k, text }. Returns a
  // reason if a cell has no number left, else ''.
  function settle(p, cand, log, stop = () => false) {
    const steps = lines(p.n).flatMap((line) => line.cells.map((k) => [line, k]));
    for (let changed = true; changed;) {
      changed = false;
      for (const [line, k] of steps) {
        const text = cand[k].length > 1 && lineStep(p, cand, line, k);
        if (!text) continue;
        if (!cand[k].length) return `Now ${PuzzleShell.cellName(k, p.n)} can hold no number.`;
        log.push({ k, text });
        changed = true;
        if (stop(cand)) return '';
      }
    }
    return '';
  }

  // A cell with one number left that the player still has to write.
  const forced = (p, s, cand) => cand.findIndex((c, k) => c.length === 1 && !p.full[k] && !s[k] && c[0] !== p.base[k]);

  // Tries the numbers of a cell with few left: one that breaks a line
  // goes. Strikes it and logs why; false when no try fails.
  function tryStep(p, cand, log) {
    const name = (k) => PuzzleShell.cellName(k, p.n);
    const order = [...cand.keys()].filter((k) => cand[k].length > 1 && cand[k].length <= 4).sort((a, b) => cand[a].length - cand[b].length);
    for (const k of order) {
      for (const x of cand[k]) {
        const copy = cand.map((c) => c.slice());
        copy[k] = [x];
        const chain = [];
        const bad = settle(p, copy, chain);
        if (!bad) continue;
        const shown = chain.map((e) => e.text);
        if (shown.length > 6) shown.splice(0, shown.length - 6, `(${shown.length - 6} steps before)`);
        cand[k] = cand[k].filter((y) => y !== x);
        log.push({ k, tried: true, text: [`Suppose ${name(k)} is ${x}. Then:`, ...shown, bad, `So ${name(k)} is not ${x}.`].join('\n') });
        return true;
      }
    }
    return false;
  }

  // The start numbers of the cells (given, written or all options).
  function startCands(p, s) {
    return Array.from(p.base, (d, k) => {
      if (p.full[k]) return [p.full[k]];
      if (s[k]) return [s[k]];
      return options(d, 0);
    });
  }

  function logicStep(p, s) {
    const name = (k) => PuzzleShell.cellName(k, p.n);
    const cand = startCands(p, s);
    const log = [];
    const stop = (c) => forced(p, s, c) >= 0;
    if (settle(p, cand, log, stop)) return null;
    for (let round = 0; round < 10 && forced(p, s, cand) < 0; round++) {
      if (!tryStep(p, cand, log) || settle(p, cand, log, stop)) return null;
    }
    const k = forced(p, s, cand);
    if (k < 0) return null;
    // Short: the tries it needs, and the line that settles the cell.
    const last = log.at(-1);
    const shown = log.filter((e) => e.tried && e !== last).slice(-3).map((e) => e.text);
    if (last) shown.push(last.text);
    if (!last?.text.startsWith(`${name(k)} is ${cand[k][0]}.`)) shown.push(`So ${name(k)} is ${cand[k][0]}.`);
    return { k, v: cand[k][0], reason: shown.join('\n') };
  }

  function hints(p, s) {
    for (let k = 0; k < s.length; k++) if (s[k] && s[k] !== p.solution[k]) return [{ cells: [k], v: 0, reason: 'This number is wrong.' }];
    const step = logicStep(p, s);
    if (step) return [{ cells: [step.k], v: step.v, reason: step.reason }];
    const k = [...s.keys()].find((i) => !p.full[i] && !s[i] && p.solution[i] !== p.base[i]);
    return k === undefined ? [] : [{ cells: [k], v: p.solution[k], reason: `No simple step is left. This cell is ${p.solution[k]}.` }];
  }

  function render(p, s, opts = {}) {
    const { n, base, solution } = p;
    const { readonly, result, hint, onChange } = opts;
    const hintCells = new Set(hint ? hint.cells : []);
    const wrap = document.createElement('div');
    const board = PuzzleShell.gridBoard({
      rows: n, cols: n, cellPx: PuzzleShell.fitCell(n, 56), className: 'pz-board hd-board', readonly,
      renderCell(k, el) {
        if (hintCells.has(k)) el.classList.add('hint');
        if (p.full[k]) { el.classList.add('given'); el.append(String(p.full[k])); return; }
        if (readonly && !result) {
          const t = document.createElement('span');
          t.className = s[k] ? '' : 'hd-plain';
          t.textContent = s[k] || base[k];
          el.append(t);
          return;
        }
        const b = document.createElement('span');
        b.className = 'hd-base';
        b.textContent = base[k];
        el.append(b);
        if (result) {
          el.append(String(solution[k]));
          // Left empty is right when the answer is the printed digit.
          el.classList.add(PuzzleShell.resultClass(s[k] || base[k], solution[k], Boolean(s[k])));
        } else {
          const input = PuzzleShell.digitInput({ r: Math.floor(k / n), c: k % n, value: s[k], max: 99, values: options(base[k], 0).filter(Boolean).sort((x, y) => x - y),
            onSet: (v) => { s[k] = v; onChange(false); } });
          input.placeholder = base[k];
          el.appendChild(input);
        }
      },
    });
    wrap.append(board);
    if (!readonly && !result) {
      const sums = document.createElement('div');
      sums.className = 'hd-sum';
      const val = (k) => p.full[k] || s[k] || base[k];
      const rows = [...new Array(n).keys()].map((r) => [...new Array(n).keys()].reduce((a, c) => a + val(r * n + c), 0));
      const cols = [...new Array(n).keys()].map((c) => [...new Array(n).keys()].reduce((a, r) => a + val(r * n + c), 0));
      sums.textContent = I18n.t('Rows: {rows} · Columns: {cols}', { rows: rows.join(', '), cols: cols.join(', ') });
      wrap.append(sums);
    }
    return wrap;
  }

  PuzzleShell.start({
    id: 'hundred',
    name: 'Hundred',
    rules: 'Every cell shows a digit. In some cells, add one more digit in front of it or behind it, so that the numbers ' +
      'in each row and each column add up to exactly 100. Underlined numbers are already complete.',
    controls: 'Click a cell and type its full number (for 7 you might type 27 or 74). Leave a cell blank to keep its digit.',
    size: { min: 3, max: 5, def: 3 },
    solvedText: 'A hundred all round — nicely done.',
    generate,
    encode: (p) => ({ n: p.n, b: Array.from(p.base).join(''), f: Array.from(p.full).join(',') }),
    decode(d) {
      const n = d?.n;
      if (!Number.isInteger(n) || n < 2 || n > 6) throw new Error('Invalid board size');
      if (typeof d.b !== 'string' || d.b.length !== n * n || !/^\d+$/.test(d.b)) throw new Error('Invalid digits');
      const full = d.f ? Int32Array.from(String(d.f).split(','), Number) : new Int32Array(n * n);
      if (full.length !== n * n) throw new Error('Invalid numbers');
      const p = { n, base: Int8Array.from(d.b, Number), full };
      const res = solve(p, 2, 3000000);
      if (res.solutions.length !== 1) throw new Error('Puzzle has no unique solution');
      p.solution = res.solutions[0];
      return p;
    },
    newState: (p) => new Int32Array(p.n * p.n),
    saveState: (s) => Array.from(s).join(','),
    loadState(p, v) {
      const s = new Int32Array(p.n * p.n);
      const parts = typeof v === 'string' ? v.split(',') : [];
      if (parts.length === s.length) parts.forEach((x, k) => { s[k] = Number(x) || 0; });
      return s;
    },
    render,
    check: (p, s) => s.every((v, k) => (p.full[k] || v || p.base[k]) === p.solution[k]),
    look: (p, s, k) => String(s[k] || p.full[k] || `${p.base[k]} (not settled)`),
    hints,
    applyHint(p, s, h) { for (const k of h.cells) if (!p.full[k]) s[k] = h.v; },
  });
})();
