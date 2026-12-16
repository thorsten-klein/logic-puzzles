// Slitherlink board as SVG. Click an edge to draw a line,
// click again for a cross, again to clear. Right click goes the other way.
// Exposes the global `UI`.

const UI = (() => {
  const { EMPTY, LINE, CROSS, H, V } = Rules;
  const NS = 'http://www.w3.org/2000/svg';

  function el(name, attrs, parent) {
    const e = document.createElementNS(NS, name);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  // What an edge shows: its value v and extra classes. On the result
  // view it shows the answer, marked ok, bad, or miss (crossed out, or
  // not drawn yet).
  function edgeLook(mine, want, result, hinted) {
    let v = mine, cls = '';
    if (result) {
      if (mine === LINE) cls = want ? ' ok' : ' bad';
      else if (want) cls = mine === CROSS ? ' bad' : ' miss';
      v = want ? LINE : EMPTY;
    }
    if (hinted) cls += ' hint';
    return { v, cls };
  }

  function drawEdge(g, pos, v, cls, hinted, s) {
    if (v === LINE) el('line', { ...pos, class: 'sl-line' + cls }, g);
    else if (v === CROSS) {
      const cx = (pos.x1 + pos.x2) / 2, cy = (pos.y1 + pos.y2) / 2, d = s * 0.1;
      el('path', { d: `M${cx - d} ${cy - d}L${cx + d} ${cy + d}M${cx + d} ${cy - d}L${cx - d} ${cy + d}`, class: 'sl-cross' + cls }, g);
    } else if (hinted || cls.includes('bad')) {
      el('line', { ...pos, class: 'sl-ghost' + cls }, g);
    }
  }

  // A wide hit line: click cycles forward, right click backward.
  function addEdgeInput(g, pos, s, cycle) {
    const hit = el('line', { ...pos, class: 'sl-hit', 'stroke-width': s * 0.4 }, g);
    hit.addEventListener('click', () => cycle(false));
    hit.addEventListener('contextmenu', (ev) => { ev.preventDefault(); cycle(true); });
  }

  // Every edge as [index, x1, y1, x2, y2] in grid points.
  function edgeList(R, C) {
    const out = [];
    for (let r = 0; r <= R; r++) for (let c = 0; c < C; c++) out.push([H(R, C, r, c), c, r, c + 1, r]);
    for (let r = 0; r < R; r++) for (let c = 0; c <= C; c++) out.push([V(R, C, r, c), c, r, c, r + 1]);
    return out;
  }

  function render(p, edges, opts = {}) {
    const { R, C, clues, solution } = p;
    const { readonly, result, hint, onChange } = opts;
    const s = Math.max(28, Math.min(48, Math.floor((Math.min(window.innerWidth, 900) - 60) / C)));
    const m = 14;
    const svg = el('svg', {
      width: C * s + 2 * m, height: R * s + 2 * m,
      class: 'sl-board' + (readonly ? ' readonly' : ''),
    });
    el('rect', { x: 0, y: 0, width: C * s + 2 * m, height: R * s + 2 * m, rx: 6, class: 'sl-bg' }, svg);

    clues.forEach((cl, k) => {
      if (cl < 0) return;
      const r = Math.floor(k / C), c = k % C;
      const t = el('text', { x: m + c * s + s / 2, y: m + r * s + s / 2, class: 'sl-clue', 'font-size': s * 0.5 }, svg);
      t.textContent = cl;
    });

    const hintSet = new Set(hint ? hint.edges : []);
    for (const [e, x1, y1, x2, y2] of edgeList(R, C)) {
      const g = el('g', { class: 'sl-edge' }, svg);
      const pos = { x1: m + x1 * s, y1: m + y1 * s, x2: m + x2 * s, y2: m + y2 * s };
      const { v, cls } = edgeLook(edges[e], solution[e], result, hintSet.has(e));
      drawEdge(g, pos, v, cls, hintSet.has(e), s);
      if (!readonly) addEdgeInput(g, pos, s, (back) => {
        const order = back ? [EMPTY, CROSS, LINE] : [EMPTY, LINE, CROSS];
        edges[e] = order[(order.indexOf(edges[e]) + 1) % 3];
        onChange();
      });
    }

    for (let r = 0; r <= R; r++) for (let c = 0; c <= C; c++) {
      el('circle', { cx: m + c * s, cy: m + r * s, r: 2.6, class: 'sl-dot' }, svg);
    }
    // Row and column labels outside the board: hints name cells like "B2".
    const L = PuzzleShell.SVG_LABEL;
    const g = el('g', { transform: `translate(${L} ${L})` });
    g.append(...svg.childNodes);
    svg.append(g);
    svg.setAttribute('width', C * s + 2 * m + L);
    svg.setAttribute('height', R * s + 2 * m + L);
    PuzzleShell.svgLabels(svg, R, C, s, m - 2);
    return svg;
  }

  return { render };
})();
