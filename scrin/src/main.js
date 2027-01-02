// Scrin (Screen). Shade some rectangles. Rectangles never share a side;
// each touches exactly two others at a corner, and together they form one
// ring. A rectangle holds at most one circle; a number in a circle is its
// size. Circles are always shaded.
// Built on the shared Binary game page (YES = shaded).
// p.ring: 0 none, 1 empty circle, v + 1 circle with size v.

(() => {
  const { UNKNOWN, YES, NO } = Binary;

  // Rectangles as { r0, c0, r1, c1 }. Relation: 0 apart, 1 corner touch, 2 clash.
  function relation(a, b) {
    const rows = !(a.r1 < b.r0 || b.r1 < a.r0), cols = !(a.c1 < b.c0 || b.c1 < a.c0);
    const rowNext = a.r1 + 1 === b.r0 || b.r1 + 1 === a.r0, colNext = a.c1 + 1 === b.c0 || b.c1 + 1 === a.c0;
    if (rows && cols) return 2;
    if ((rows && colNext) || (cols && rowNext)) return 2;
    if (rowNext && colNext) return 1;
    return 0;
  }

  // One ring: walk the contacts.
  function oneRing(rects) {
    const seenR = new Set([0]);
    const st = [0];
    while (st.length) {
      const i = st.pop();
      for (let j = 0; j < rects.length; j++) if (!seenR.has(j) && relation(rects[i], rects[j]) === 1) { seenR.add(j); st.push(j); }
    }
    return seenR.size === rects.length;
  }

  function model(p) {
    const { R, C, ring } = p;
    const N = R * C;
    const cons = [];
    for (let k = 0; k < N; k++) if (ring[k]) cons.push({ cells: [k], min: 1, max: 1, why: () => 'Circles are inside rectangles.' });
    const nb = (k) => {
      const r = Math.floor(k / C), c = k % C, out = [];
      if (r > 0) out.push(k - C);
      if (r < R - 1) out.push(k + C);
      if (c > 0) out.push(k - 1);
      if (c < C - 1) out.push(k + 1);
      return out;
    };
    // Can a rectangle of `v` cells hold circle k, given what is known?
    // It holds the shaded cells joined to k, no white cell, no other
    // circle, and no shaded cell touches its sides from outside.
    function fits(s, k, v, joined) {
      const r = Math.floor(k / C), c = k % C;
      for (let h = 1; h <= v; h++) {
        if (v % h) continue;
        const w = v / h;
        for (let r0 = Math.max(0, r - h + 1); r0 <= r && r0 + h <= R; r0++) {
          for (let c0 = Math.max(0, c - w + 1); c0 <= c && c0 + w <= C; c0++) {
            if (boxFits(s, k, joined, { r0, c0, h, w })) return true;
          }
        }
      }
      return false;
    }
    // The box holds the joined cells, no white cell, no other circle, and
    // no shaded cell touches it from outside.
    function boxFits(s, k, joined, { r0, c0, h, w }) {
      const inside = (x) => {
        const a = Math.floor(x / C), b = x % C;
        return a >= r0 && a < r0 + h && b >= c0 && b < c0 + w;
      };
      if (!joined.every(inside)) return false;
      for (let a = r0; a < r0 + h; a++) {
        for (let b = c0; b < c0 + w; b++) {
          const x = a * C + b;
          if (s[x] === NO || (x !== k && ring[x]) || nb(x).some((j) => !inside(j) && s[j] === YES)) return false;
        }
      }
      return true;
    }
    // Diagonal corner cells of a box that may still touch another rectangle.
    const cornerCells = (b) => [[b.r0 - 1, b.c0 - 1], [b.r0 - 1, b.c1 + 1], [b.r1 + 1, b.c0 - 1], [b.r1 + 1, b.c1 + 1]]
      .filter(([a, c]) => a >= 0 && c >= 0 && a < R && c < C).map(([a, c]) => a * C + c);
    // The broken rule of the last failed check, for the hint text.
    let why = '';
    const fail = (text) => { why = text; return false; };
    const name = (k) => PuzzleShell.cellName(k, C);
    const boxOf = (cells) => {
      const rs = cells.map((x) => Math.floor(x / C)), cs = cells.map((x) => x % C);
      return { r0: Math.min(...rs), r1: Math.max(...rs), c0: Math.min(...cs), c1: Math.max(...cs) };
    };
    // White holes inside the box can never be filled by this area.
    const hasHole = (s, box) => {
      for (let r = box.r0; r <= box.r1; r++) for (let c = box.c0; c <= box.c1; c++) if (s[r * C + c] === NO) return true;
      return false;
    };
    // Checks a closed area. Returns false (and sets why) if it breaks a rule.
    function closedOk(s, k, cells, box, num, circ) {
      const area = (box.r1 - box.r0 + 1) * (box.c1 - box.c0 + 1);
      if (area !== cells.length) return fail(`the shaded cells at ${name(k)} are closed but not a rectangle`);
      if (num && cells.length !== num) return fail(`the rectangle with the ${num} at ${name(circ[0])} is closed with the wrong size`);
      // It touches exactly two others at its corners.
      const corners = cornerCells(box);
      if (corners.filter((x) => s[x] !== NO).length < 2) return fail(`the rectangle at ${name(k)} can no longer touch two others at its corners`);
      if (corners.filter((x) => s[x] === YES).length > 2) return fail(`the rectangle at ${name(k)} touches more than two others`);
      return true;
    }
    // The area with number num at circle x can still have that size.
    function numberOk(s, cells, area, num, x) {
      if (area > num) return fail(`the rectangle with the ${num} at ${name(x)} is bigger than ${num}`);
      if (!fits(s, x, num, cells)) return fail(`no rectangle of ${num} cells fits the ${num} at ${name(x)}`);
      return true;
    }
    // Checks the shaded area at k; adds its box to rects once it is
    // closed. False if broken.
    function areaOk(s, done, cells, k, rects) {
      const box = boxOf(cells);
      const area = (box.r1 - box.r0 + 1) * (box.c1 - box.c0 + 1);
      if (hasHole(s, box)) return fail(`the shaded cells at ${name(k)} can no longer form a rectangle`);
      const circ = cells.filter((x) => ring[x]);
      if (circ.length > 1) return fail(`the rectangle at ${name(k)} holds two circles`);
      const num = circ.length && ring[circ[0]] > 1 ? ring[circ[0]] - 1 : 0;
      if (num && !numberOk(s, cells, area, num, circ[0])) return false;
      const closed = done || cells.every((x) => nb(x).every((j) => s[j] !== UNKNOWN));
      if (!closed) return true;
      if (!closedOk(s, k, cells, box, num, circ)) return false;
      rects.push(box);
      return true;
    }
    // Finished rectangles form one ring.
    function ringOk(rects, done) {
      const deg = rects.map(() => 0);
      for (let i = 0; i < rects.length; i++) for (let j = i + 1; j < rects.length; j++) {
        if (relation(rects[i], rects[j]) === 1) { deg[i]++; deg[j]++; }
      }
      if (deg.some((d) => d > 2)) return fail('a rectangle touches more than two others');
      if (!done) return true;
      if (rects.length < 3 || deg.some((d) => d !== 2)) return fail('the rectangles do not form a ring');
      if (!oneRing(rects)) return fail('the rectangles form more than one ring');
      return true;
    }
    // The shaded area at k, marked in seen.
    function areaAt(s, seen, k) {
      const cells = [k];
      seen[k] = 1;
      for (const cur of cells) for (const j of nb(cur)) if (!seen[j] && s[j] === YES) { seen[j] = 1; cells.push(j); }
      return cells;
    }
    function check(s, done) {
      const seen = new Uint8Array(N);
      const rects = [];
      for (let k = 0; k < N; k++) {
        if (seen[k] || s[k] !== YES) continue;
        if (!areaOk(s, done, areaAt(s, seen, k), k, rects)) return false;
      }
      return ringOk(rects, done);
    }
    const whyBroken = (s) => (check(s, !s.includes(UNKNOWN)) === false ? `Now ${why}.` : '');
    return { N, cons, check, whyBroken };
  }

  // A random ring of rectangles that touch at corners (or null).
  function randomRing(n) {
    const inGrid = (b) => b.r0 >= 0 && b.c0 >= 0 && b.r1 < n && b.c1 < n;
    const grow = (last) => {
      const corners = [[last.r0, last.c0, -1, -1], [last.r0, last.c1, -1, 1], [last.r1, last.c0, 1, -1], [last.r1, last.c1, 1, 1]];
      const [r, c, dr, dc] = corners[Math.floor(Math.random() * 4)];
      const h = 1 + Math.floor(Math.random() * 3), w = 1 + Math.floor(Math.random() * 3);
      const r0 = r + dr, c0 = c + dc, r1 = r + dr * h, c1 = c + dc * w;
      return { r0: Math.min(r0, r1), r1: Math.max(r0, r1), c0: Math.min(c0, c1), c1: Math.max(c0, c1) };
    };
    for (let t = 0; t < 300; t++) {
      const h = 1 + Math.floor(Math.random() * 3), w = 1 + Math.floor(Math.random() * 3);
      const r0 = Math.floor(Math.random() * (n - h + 1)), c0 = Math.floor(Math.random() * (n - w + 1));
      const list = [{ r0, c0, r1: r0 + h - 1, c1: c0 + w - 1 }];
      for (let step = 0; step < 60 && list.length < 16; step++) {
        const b = grow(list.at(-1));
        if (!inGrid(b)) continue;
        const rel = list.map((a) => relation(a, b));
        const last = list.length - 1;
        if (rel.some((v, i) => {
          if (i === last) return v !== 1;
          if (i === 0 && list.length >= 3) return v === 2;
          return v !== 0;
        })) continue;
        list.push(b);
        if (list.length >= 4 && rel[0] === 1) return list;
      }
    }
    return null;
  }

  // Drop numbers (keep circles), then whole circles where possible.
  function thinCircles(ring, unique, deadline) {
    const shown = ring.slice();
    for (const k of PuzzleShell.shuffle([...ring.keys()])) {
      if (!ring[k]) continue;
      const keep = ring[k];
      ring[k] = 1;
      if (!unique()) { ring[k] = keep; continue; }
      ring[k] = 0;
      if (!unique()) ring[k] = 1;
      if (Date.now() > deadline + 3000) break;
    }
    PuzzleShell.addClues(ring, shown);
  }

  function generate(n) {
    const deadline = PuzzleShell.makeUntil(8000);
    while (Date.now() < deadline) {
      const N = n * n;
      const rects = randomRing(n);
      if (!rects) continue;
      const sol = new Uint8Array(N).fill(NO);
      const ring = new Uint8Array(N);
      for (const b of rects) {
        const cells = [];
        for (let r = b.r0; r <= b.r1; r++) for (let c = b.c0; c <= b.c1; c++) { sol[r * n + c] = YES; cells.push(r * n + c); }
        ring[cells[Math.floor(Math.random() * cells.length)]] = cells.length + 1;
      }
      const p = { R: n, C: n, ring };
      const unique = () => Binary.isUnique(model(p), Binary.lastResort(deadline));
      if (!unique()) continue;
      thinCircles(ring, unique, deadline);
      p.solution = sol;
      return p;
    }
    return null;
  }

  Binary.startGame({
    id: 'scrin',
    name: 'Scrin',
    rules: 'Shade some rectangles. Rectangles never share a side. Each rectangle touches exactly two others at a corner, ' +
      'and together they form one closed ring. A rectangle holds at most one circle, and a number in a circle is the ' +
      'rectangle\'s size. Circles are always inside rectangles.',
    controls: 'Click a cell to shade it, click again to mark it white. Right click cycles the other way.',
    size: { min: 5, max: 7, def: 6 },
    solvedText: 'A perfect ring of screens — nicely done.',
    generate,
    encode: (p) => ({ r: p.R, c: p.C, o: Array.from(p.ring).join(',') }),
    decode(d) {
      const R = d?.r, C = d?.c;
      if (![R, C].every((x) => Number.isInteger(x) && x >= 3 && x <= 20)) throw new Error('Invalid board size');
      const ring = Uint8Array.from(String(d.o).split(','), Number);
      if (ring.length !== R * C) throw new Error('Invalid circles');
      return { R, C, ring };
    },
    model,
    fixed: (p, k) => (p.ring[k] ? YES : 0),
    draw(p, k, el) {
      if (!p.ring[k]) return;
      const o = document.createElement('span');
      o.className = 'gg-ring';
      el.append(o);
      if (p.ring[k] > 1) el.append(String(p.ring[k] - 1));
    },
    noun: 'shaded cell', noNoun: 'white cell',
    className: 'nb-board gg-board',
  });
})();
