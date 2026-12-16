// Small QR code maker for share links. No library needed.
// QR.svg(text) returns an <svg> element, or null if the text is too long.
// Byte mode, error level M (L when the text is long), versions 1-40.

const QR = (() => {
  // Error code words per block and number of blocks, by version (index 0 unused).
  const ECC = {
    L: { bits: 1,
      words: [0, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
      blocks: [0, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25] },
    M: { bits: 0,
      words: [0, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
      blocks: [0, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49] },
  };

  // Modules free for data and error words.
  function rawModules(ver) {
    let n = (16 * ver + 128) * ver + 64;
    if (ver >= 2) {
      const a = Math.floor(ver / 7) + 2;
      n -= (25 * a - 10) * a - 55;
      if (ver >= 7) n -= 36;
    }
    return n;
  }
  const dataWords = (ver, lv) => Math.floor(rawModules(ver) / 8) - ECC[lv].words[ver] * ECC[lv].blocks[ver];

  // --- Reed-Solomon over GF(256) ---
  function gfMul(x, y) {
    let z = 0;
    for (let i = 7; i >= 0; i--) {
      z = (z << 1) ^ ((z >>> 7) * 0x11d);
      z ^= ((y >>> i) & 1) * x;
    }
    return z;
  }
  function rsDivisor(deg) {
    const out = new Array(deg).fill(0);
    out[deg - 1] = 1;
    let root = 1;
    for (let i = 0; i < deg; i++) {
      for (let j = 0; j < deg; j++) {
        out[j] = gfMul(out[j], root);
        if (j + 1 < deg) out[j] ^= out[j + 1];
      }
      root = gfMul(root, 2);
    }
    return out;
  }
  function rsRemainder(data, div) {
    const out = new Array(div.length).fill(0);
    for (const b of data) {
      const f = b ^ out.shift();
      out.push(0);
      div.forEach((c, i) => { out[i] ^= gfMul(c, f); });
    }
    return out;
  }

  // Data words -> blocks with error words -> interleaved words.
  function addEcc(data, ver, lv) {
    const nb = ECC[lv].blocks[ver], ew = ECC[lv].words[ver];
    const raw = Math.floor(rawModules(ver) / 8);
    const short = nb - (raw % nb), shortLen = Math.floor(raw / nb);
    const div = rsDivisor(ew);
    const blocks = [];
    for (let i = 0, k = 0; i < nb; i++) {
      const d = data.slice(k, k + shortLen - ew + (i < short ? 0 : 1));
      k += d.length;
      const b = [...d, ...rsRemainder(d, div)];
      if (i < short) b.splice(d.length, 0, 0); // pad so all blocks line up
      blocks.push(b);
    }
    const out = [];
    for (let i = 0; i < blocks[0].length; i++) {
      blocks.forEach((b, j) => { if (i !== shortLen - ew || j >= short) out.push(b[i]); });
    }
    return out;
  }

  // Data words for one version: mode, length, bytes, end and padding.
  function dataBits(bytes, cap, lenBits) {
    const bits = [];
    const put = (v, n) => { for (let i = n - 1; i >= 0; i--) bits.push((v >>> i) & 1); };
    put(4, 4);
    put(bytes.length, lenBits);
    for (const b of bytes) put(b, 8);
    put(0, Math.min(4, cap - bits.length));
    put(0, (8 - (bits.length % 8)) % 8);
    let pad = 0xec;
    while (bits.length < cap) {
      put(pad, 8);
      pad ^= 0xec ^ 0x11;
    }
    const words = [];
    for (let i = 0; i < bits.length; i += 8) words.push(bits.slice(i, i + 8).reduce((a, b) => (a << 1) | b, 0));
    return words;
  }

  // Bytes -> data words for the smallest version that fits.
  function encodeData(bytes) {
    for (const lv of ['M', 'L']) {
      for (let ver = 1; ver <= 40; ver++) {
        const cap = dataWords(ver, lv) * 8;
        const lenBits = ver < 10 ? 8 : 16;
        if (4 + lenBits + bytes.length * 8 <= cap) return { ver, lv, words: dataBits(bytes, cap, lenBits) };
      }
    }
    return null;
  }

  function alignPos(ver) {
    if (ver === 1) return [];
    const n = Math.floor(ver / 7) + 2;
    const step = Math.floor((ver * 8 + n * 3 + 5) / (n * 4 - 4)) * 2;
    const out = [6];
    let pos = ver * 4 + 10;
    while (out.length < n) {
      out.splice(1, 0, pos);
      pos -= step;
    }
    return out;
  }

  // BCH code of `data` (bits long) with generator `gen` of degree `deg`.
  function bch(data, deg, gen) {
    let r = data;
    for (let i = 0; i < deg; i++) r = (r << 1) ^ ((r >>> (deg - 1)) * gen);
    return (data << deg) | r;
  }

  const MASKS = [
    (x, y) => (x + y) % 2 === 0,
    (x, y) => y % 2 === 0,
    (x) => x % 3 === 0,
    (x, y) => (x + y) % 3 === 0,
    (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0,
    (x, y) => ((x * y) % 2) + ((x * y) % 3) === 0,
    (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2 === 0,
    (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2 === 0,
  ];

  const bit = (v, i) => ((v >>> i) & 1) !== 0;

  // Timing lines, finder and alignment patterns.
  function drawPatterns(n, ver, set) {
    for (let i = 0; i < n; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
    for (const [cx, cy] of [[3, 3], [n - 4, 3], [3, n - 4]]) {
      for (let y = Math.max(0, cy - 4); y <= Math.min(n - 1, cy + 4); y++) {
        for (let x = Math.max(0, cx - 4); x <= Math.min(n - 1, cx + 4); x++) {
          const d = Math.max(Math.abs(x - cx), Math.abs(y - cy));
          set(x, y, d !== 2 && d !== 4);
        }
      }
    }
    const al = alignPos(ver), last = al.length - 1;
    al.forEach((ax, i) => al.forEach((ay, j) => {
      if ((i === 0 && j === 0) || (i === 0 && j === last) || (i === last && j === 0)) return;
      for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) set(ax + dx, ay + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
    }));
  }

  // Format bits, and version bits from version 7 on.
  function drawInfo(n, ver, lv, mask, set) {
    const fmt = bch((ECC[lv].bits << 3) | mask, 10, 0x537) ^ 0x5412;
    for (let i = 0; i <= 5; i++) set(8, i, bit(fmt, i));
    set(8, 7, bit(fmt, 6));
    set(8, 8, bit(fmt, 7));
    set(7, 8, bit(fmt, 8));
    for (let i = 9; i < 15; i++) set(14 - i, 8, bit(fmt, i));
    for (let i = 0; i < 8; i++) set(n - 1 - i, 8, bit(fmt, i));
    for (let i = 8; i < 15; i++) set(8, n - 15 + i, bit(fmt, i));
    set(8, n - 8, true);
    if (ver < 7) return;
    const v = bch(ver, 12, 0x1f25);
    for (let i = 0; i < 18; i++) {
      const a = n - 11 + (i % 3), b = Math.floor(i / 3);
      set(a, b, bit(v, i));
      set(b, a, bit(v, i));
    }
  }

  // Free module positions in data order: a zigzag, two columns at a
  // time, from the bottom right. Column 6 is the timing line: pairs left
  // of it shift one column left.
  function dataPositions(n, fixed) {
    const out = [];
    for (let r = n - 1; r >= 1; r -= 2) {
      const right = r <= 6 ? r - 1 : r;
      const up = ((right + 1) & 2) === 0;
      for (let vert = 0; vert < n; vert++) {
        const y = up ? n - 1 - vert : vert;
        for (const x of [right, right - 1]) if (!fixed[y][x]) out.push([x, y]);
      }
    }
    return out;
  }

  // Grid of modules (true = dark) for one version, level and mask.
  function build(ver, lv, words, mask) {
    const n = ver * 4 + 17;
    const dark = Array.from({ length: n }, () => new Array(n).fill(false));
    const fixed = Array.from({ length: n }, () => new Array(n).fill(false));
    const set = (x, y, v) => { dark[y][x] = v; fixed[y][x] = true; };
    drawPatterns(n, ver, set);
    // Format bits are written now, as they depend only on the mask.
    drawInfo(n, ver, lv, mask, set);
    dataPositions(n, fixed).forEach(([x, y], i) => {
      if (i < words.length * 8) dark[y][x] = bit(words[i >>> 3], 7 - (i & 7));
      if (MASKS[mask](x, y)) dark[y][x] = !dark[y][x];
    });
    return dark;
  }

  // Penalty of one run length: 3 at five, one more for each longer step.
  const runCost = (run) => {
    if (run === 5) return 3;
    return run > 5 ? 1 : 0;
  };

  // Run penalties of row a and column a.
  function runPenalty(g, a) {
    let p = 0, runH = 1, runV = 1;
    for (let b = 1; b < g.length; b++) {
      runH = g[a][b] === g[a][b - 1] ? runH + 1 : 1;
      runV = g[b][a] === g[b - 1][a] ? runV + 1 : 1;
      p += runCost(runH) + runCost(runV);
    }
    return p;
  }

  // 3 for each 2x2 block of one colour.
  function blockPenalty(g) {
    let p = 0;
    for (let a = 1; a < g.length; a++) for (let b = 1; b < g.length; b++) {
      const v = g[a][b];
      if (v === g[a - 1][b] && v === g[a][b - 1] && v === g[a - 1][b - 1]) p += 3;
    }
    return p;
  }

  // Lower is better: long runs, 2x2 blocks and a dark/light imbalance cost.
  function penalty(g) {
    const n = g.length;
    let p = blockPenalty(g), darkCount = 0;
    for (let a = 0; a < n; a++) {
      p += runPenalty(g, a);
      darkCount += g[a].filter(Boolean).length;
    }
    return p + Math.floor(Math.abs(darkCount * 20 - n * n * 10) / (n * n)) * 10;
  }

  // Module grid for the text: true = dark. Null if too long.
  function matrix(text) {
    const enc = encodeData(new TextEncoder().encode(text));
    if (!enc) return null;
    const words = addEcc(enc.words, enc.ver, enc.lv);
    let best = null, bestP = Infinity;
    for (let m = 0; m < 8; m++) {
      const g = build(enc.ver, enc.lv, words, m);
      const p = penalty(g);
      if (p < bestP) { best = g; bestP = p; }
    }
    return best;
  }

  // SVG with a 4-module quiet zone. One path for all dark modules.
  function svg(text) {
    const g = matrix(text);
    if (!g) return null;
    const n = g.length, size = n + 8;
    let d = '';
    g.forEach((row, y) => row.forEach((v, x) => { if (v) d += `M${x + 4} ${y + 4}h1v1h-1z`; }));
    const NS = 'http://www.w3.org/2000/svg';
    const el = document.createElementNS(NS, 'svg');
    el.setAttribute('viewBox', `0 0 ${size} ${size}`);
    el.setAttribute('shape-rendering', 'crispEdges');
    el.setAttribute('role', 'img');
    el.setAttribute('aria-label', 'QR code of the share link');
    const bg = document.createElementNS(NS, 'rect');
    bg.setAttribute('width', size);
    bg.setAttribute('height', size);
    bg.setAttribute('fill', '#fff');
    const path = document.createElementNS(NS, 'path');
    path.setAttribute('d', d);
    path.setAttribute('fill', '#000');
    el.append(bg, path);
    return el;
  }

  return { matrix, svg };
})();
