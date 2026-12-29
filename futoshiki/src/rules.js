// Futoshiki helpers. Exposes the global `Rules`.
//
// Signs between neighbours:
//   h[r * (n-1) + c]  between (r, c) and (r, c+1): '<', '>' or '.'
//   v[r * n + c]      between (r, c) and (r+1, c): '^' (top smaller), 'v' (top bigger) or '.'
// A sign becomes a pair [small, big] of cell indices.

const Rules = (() => {
  function pairs(n, h, v) {
    const out = [];
    const add = (s, a, b, less, more) => {
      if (s === less) out.push([a, b]);
      if (s === more) out.push([b, a]);
    };
    for (let r = 0; r < n; r++) for (let c = 0; c < n - 1; c++) add(h[r * (n - 1) + c], r * n + c, r * n + c + 1, '<', '>');
    for (let r = 0; r < n - 1; r++) for (let c = 0; c < n; c++) add(v[r * n + c], r * n + c, (r + 1) * n + c, '^', 'v');
    return out;
  }

  // Prune for Latin.propagate: small < big.
  function makePrune(p) {
    const list = pairs(p.n, p.h, p.v);
    const prune = (cand) => {
      for (const [a, b] of list) {
        const maxB = 31 - Math.clz32(cand[b]);
        const minA = 31 - Math.clz32(cand[a] & -cand[a]);
        cand[a] &= (1 << maxB) - 1;
        cand[b] &= ~((1 << (minA + 1)) - 1);
        if (!cand[a] || !cand[b]) return false;
      }
      return true;
    };
    const must = (v, isA) => (isA ? `larger than ${v}` : `smaller than ${v}`);
    prune.why = Latin.pairWhy(p.n, list.map(([a, b]) => ({ a, b, ok: (x, y) => x < y, must })));
    return prune;
  }

  function merged(p, entries) {
    return Int8Array.from(entries, (v, k) => p.given[k] || v);
  }

  function isSolved(p, entries) {
    const g = merged(p, entries);
    const n = p.n;
    for (let i = 0; i < n; i++) {
      const row = new Set(), col = new Set();
      for (let j = 0; j < n; j++) { row.add(g[i * n + j]); col.add(g[j * n + i]); }
      if (row.size !== n || col.size !== n || row.has(0) || col.has(0)) return false;
    }
    return pairs(n, p.h, p.v).every(([a, b]) => g[a] < g[b]);
  }

  // A step a person can see when singles run out: rows, columns and
  // signs as units (see PuzzleShell.unitHint). Returns { k, v, reason }.
  function logicStep(p, val) {
    const { n } = p;
    const name = (k) => PuzzleShell.cellName(k, n);
    const all = Array.from({ length: n }, (_, v) => v + 1);
    const cand = Array.from(val, (v) => (v ? [v] : all.slice()));
    const once = (cells) => (get) => {
      const vs = cells.map(get).filter(Boolean);
      return new Set(vs).size === vs.length;
    };
    const units = [];
    for (let r = 0; r < n; r++) {
      const cells = all.map((_, c) => r * n + c);
      units.push({ name: `row ${r + 1}`, cells, ok: once(cells), distinct: true });
    }
    for (let c = 0; c < n; c++) {
      const cells = all.map((_, r) => r * n + c);
      units.push({ name: `column ${PuzzleShell.colName(c)}`, cells, ok: once(cells), distinct: true });
    }
    for (const [a, b] of pairs(n, p.h, p.v)) {
      units.push({
        name: `the sign between ${name(Math.min(a, b))} and ${name(Math.max(a, b))}`,
        cells: [a, b],
        ok: (get) => !get(a) || !get(b) || get(a) < get(b),
      });
    }
    return PuzzleShell.unitHint({ cand, units, name, say: String, want: (k, c) => c.length === 1 && !val[k] });
  }

  // Walks the hints. Where one is too hard, its cell becomes a given.
  // Then every hint is a step a person can follow.
  function makeHumane(p) {
    const s = new Int8Array(p.n * p.n);
    for (let guard = 0; guard < p.n * p.n; guard++) {
      const h = hints(p, s)[0];
      if (!h) break;
      const k = h.cells[0];
      if (PuzzleShell.tooHard(h)) p.given[k] = p.solution[k];
      else s[k] = h.v;
    }
  }

  // Hints: wrong numbers and singles (Latin), then unit steps.
  function hints(p, s) {
    // The answer at entered cells only: hints must not peek at the rest.
    const val = merged(p, s);
    const known = Int8Array.from(val, (v, k) => (v ? p.solution[k] : 0));
    const out = Latin.hints(p.n, val, known, makePrune(p), 'the signs');
    if (out.length) return out;
    const st = logicStep(p, val);
    if (st) return [{ cells: [st.k], v: st.v, reason: st.reason, details: st.details }];
    return Latin.hints(p.n, val, p.solution, makePrune(p), 'the signs');
  }

  return { pairs, makePrune, merged, isSolved, hints, makeHumane };
})();
