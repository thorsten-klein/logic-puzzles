// Plays a puzzle like a person: only real clicks (mouse) or taps (phone),
// plus digit keys where a cell takes a typed number.
//
// The player never presses Hint. The game's hint code stands in for the
// player's head: it only reads the board as shown (the logic tests check
// that). Each step must be a real deduction. A step that reveals the
// answer ("No simple step is left") fails the test, but the play goes on,
// so input problems still show.
//
// How a step becomes taps:
// - flat states (one value per cell, edge, ...): the player learns what an
//   element on the board does by tapping it once (then Undo), and taps it
//   until the value is right. Text inputs get the digit typed.
// - rectangles and pieces: a drag over the cells.
// - sliding pieces: tap the piece, then the cell it goes to.
// - word paths: tap the letters in order.

const { test, expect, devices } = require('@playwright/test');
const path = require('node:path');
const { HONEST, root } = require('./games');
const { kindOf } = require('./kinds');

// Runs in the page before its scripts: notes the event types each element
// listens to, so the player can tell what on the board reacts to a tap.
function pageHelpers() {
  const add = EventTarget.prototype.addEventListener;
  EventTarget.prototype.addEventListener = function (type, fn, o) {
    if (this instanceof Element) (this.__hx ||= new Set()).add(type);
    return add.call(this, type, fn, o);
  };
  const ACTIVE = ['click', 'contextmenu', 'pointerdown', 'mousedown', 'touchstart'];
  const clone = (cfg, p, s) => cfg.loadState(p, JSON.parse(JSON.stringify(cfg.saveState(s))));
  // The state as a flat list, or null for a list of pieces.
  const flat = (p, s) => {
    if (ArrayBuffer.isView(s) || (Array.isArray(s) && (!s.length || typeof s[0] !== 'object'))) return Array.from(s);
    if (Array.isArray(s)) return null;
    return Array.from({ length: p.R * p.C }, (_, k) => s[k] || 0);
  };
  const pieceKey = (x) => JSON.stringify(Array.from(x));
  window.__human = {
    flat() {
      const { st } = window.__puzzleTest;
      return flat(st.puzzle, st.state);
    },
    pieces() {
      return window.__puzzleTest.st.state.map(pieceKey);
    },
    solved() {
      const { st, cfg } = window.__puzzleTest;
      return !!cfg.check(st.puzzle, st.state);
    },
    // The hint popup against the deduced step: same text, same marks.
    hintShows() {
      const { st, cfg } = window.__puzzleTest;
      const h = cfg.hints(st.puzzle, st.state)[0];
      const marks = (root) => [...root.querySelectorAll('[class*="hint"], .area')].map((e) => {
        const cls = typeof e.className === 'string' ? e.className : e.className.baseVal;
        const at = ['data-k', 'data-cell', 'x1', 'y1', 'x2', 'y2', 'cx', 'cy', 'x', 'y'].map((a) => e.getAttribute(a)).join(',');
        return `${e.tagName}.${cls}@${at}`;
      }).sort();
      const shown = document.getElementById('hint-board');
      const want = cfg.render(st.puzzle, st.state, { readonly: true, hint: h });
      return {
        text: document.getElementById('hint-reason').textContent,
        counter: document.getElementById('hint-counter').textContent,
        marks: marks(shown),
        want: marks(want),
      };
    },
    // Board elements that react to a tap, in page order.
    targets() {
      const wrap = document.getElementById('board-wrap');
      window.__targets = [...wrap.querySelectorAll('*')].filter((e) => e.getClientRects().length &&
        (e.matches('input, select, textarea') || ACTIVE.some((t) => e.__hx?.has(t))));
      return window.__targets.map((e) => e.tagName.toLowerCase());
    },
    // Where to tap element j (scrolled into view); ok = nothing covers it.
    spot(j) { window.__human.targets(); return window.__human.spotOf(window.__targets[j]); },
    cell(k) {
      const board = document.querySelector('#board-wrap .board');
      return window.__human.spotOf(board.querySelector(`.cell[data-k="${k}"]`));
    },
    spotOf(e) {
      e.scrollIntoView({ block: 'center', inline: 'center' });
      const r = e.getBoundingClientRect();
      const hits = (x, y) => { const at = document.elementFromPoint(x, y); return at && (at === e || e.contains(at)); };
      // The centre, else the free spot nearest to it (lines can cross).
      const spots = [];
      for (let i = 1; i < 10; i++) for (let j = 1; j < 10; j++) spots.push([r.left + (r.width * i) / 10, r.top + (r.height * j) / 10]);
      spots.sort((a, b) => Math.hypot(a[0] - r.left - r.width / 2, a[1] - r.top - r.height / 2) - Math.hypot(b[0] - r.left - r.width / 2, b[1] - r.top - r.height / 2));
      const [x, y] = spots.find(([sx, sy]) => hits(sx, sy)) || spots[0];
      const at = document.elementFromPoint(x, y);
      return { x, y, ok: !!hits(x, y), input: e.matches('input, select, textarea'), at: at ? at.outerHTML.slice(0, 80) : null };
    },
    // The first of the named buttons that is shown.
    button(ids) {
      const e = ids.split(',').map((id) => document.getElementById(id)).find((b) => b && b.getClientRects().length);
      return window.__human.spotOf(e);
    },
  };
}

// Cells of a rectangle [r1, c1, r2, c2] on a board with C columns.
const rectCells = ([r1, c1, r2, c2], C) => {
  const out = [];
  for (let r = r1; r <= r2; r++) for (let c = c1; c <= c2; c++) out.push(r * C + c);
  return out;
};

// A walk over the cells of a connected piece that visits each cell; going
// back over a cell already passed is fine (the board skips it).
function walkOf(cells, C) {
  const set = new Set(cells), seen = new Set(), walk = [];
  const near = (a, b) => Math.abs(Math.floor(a / C) - Math.floor(b / C)) + Math.abs((a % C) - (b % C)) === 1;
  const go = (k) => {
    seen.add(k);
    walk.push(k);
    for (const j of set) if (!seen.has(j) && near(k, j)) { go(j); walk.push(k); }
  };
  go(cells[0]);
  return walk;
}

class Player {
  constructor(page, touch, kind, slug) {
    this.page = page;
    this.touch = touch;
    this.kind = kind;
    this.slug = slug;
    this.map = new Map(); // state index -> target element number
    this.probed = new Set();
    this.count = -1;
    this.taps = 0;
  }

  ev(fn, arg) { return this.page.evaluate(fn, arg); }

  async tapAt({ x, y }) {
    this.taps++;
    if (this.touch) await this.page.touchscreen.tap(x, y);
    else await this.page.mouse.click(x, y);
  }

  async tapButton(id) {
    const s = await this.ev((b) => window.__human.button(b), id);
    expect(s.ok, `button ${id} can be tapped (covered by ${s.at})`).toBe(true);
    await this.tapAt(s);
  }

  // Taps board element j; types `text` into it when it is an input.
  async tapTarget(j, text) {
    const s = await this.ev((x) => window.__human.spot(x), j);
    expect(s.ok, `board element ${j} can be tapped (covered by ${s.at})`).toBe(true);
    await this.tapAt(s);
    if (s.input && text !== undefined) {
      if (text === '') await this.page.keyboard.press('Backspace');
      else await this.page.keyboard.type(text);
    }
    return s.input;
  }

  async targets() {
    const list = await this.ev(() => window.__human.targets());
    if (list.length !== this.count) {
      // The board changed shape: learn it again.
      this.count = list.length;
      this.map.clear();
      this.probed.clear();
    }
    return list;
  }

  flat() { return this.ev(() => window.__human.flat()); }

  // Taps element j once (types 1 or 2 into an input), notes which values
  // change, then undoes it.
  async probe(j) {
    this.probed.add(j);
    const before = await this.flat();
    const list = await this.targets();
    let input = list[j] === 'input' || list[j] === 'select' || list[j] === 'textarea';
    await this.tapTarget(j, input ? '1' : undefined);
    let after = await this.flat();
    if (input && after.every((v, i) => v === before[i])) {
      await this.tapTarget(j, '2');
      after = await this.flat();
    }
    const changed = after.map((v, i) => (v === before[i] ? -1 : i)).filter((i) => i >= 0);
    for (const i of changed) if (!this.map.has(i)) this.map.set(i, j);
    if (changed.length) {
      await this.tapButton('btn-topbar-undo,undo-btn');
      expect(await this.flat(), 'Undo brings back the board').toEqual(before);
    }
    await this.targets();
  }

  // Finds the element that changes state value i.
  async finder(i) {
    if (this.map.has(i)) return this.map.get(i);
    await this.targets();
    for (let j = 0; j < this.count && !this.map.has(i); j++) if (!this.probed.has(j)) await this.probe(j);
    return this.map.get(i);
  }

  // Sets state value i to v by taps (or by typing into an input).
  async setValue(i, v) {
    const j = await this.finder(i);
    expect(j, `a board element changes value ${i}`).not.toBeUndefined();
    for (let t = 0; t < 16; t++) {
      if ((await this.flat())[i] === v) return;
      await this.targets();
      const input = await this.tapTarget(j, String(v || ''));
      if (input && (await this.flat())[i] !== v) {
        // Typed text did not take: maybe a select or a letter input.
        break;
      }
    }
    expect((await this.flat())[i], `value ${i} after taps`).toBe(v);
  }

  async flatStep(target, order) {
    for (let pass = 0; pass < 3; pass++) {
      const cur = await this.flat();
      const todo = cur.map((v, i) => (v === target[i] ? -1 : i)).filter((i) => i >= 0);
      if (!todo.length) return;
      if (this.kind === 'moves') await this.slide(todo, target, cur);
      else if (this.kind === 'words') await this.spell(target, cur, order);
      else for (const i of todo) await this.setValue(i, target[i]);
    }
    expect(await this.flat(), 'board after the step').toEqual(target);
  }

  // Sliding pieces: tap the piece where it stands, then its new cell.
  async slide(todo, target, cur) {
    await this.targets();
    for (const i of todo) {
      await this.tapTarget(cur[i]);
      await this.tapTarget(target[i]);
    }
  }

  // Word paths: tap the letters in order.
  async spell(target, cur, order) {
    await this.targets();
    if (this.slug === 'spider-web') {
      // The state is the path itself. Step back to the shared start, then go on.
      const path = (s) => s.filter((x) => x >= 0);
      let have = path(cur);
      const want = path(target);
      while (have.length && have.some((x, i) => want[i] !== x)) {
        await this.tapTarget(have.at(-1));
        have = path(await this.flat());
      }
      for (const k of want.slice(have.length)) await this.tapTarget(k);
      return;
    }
    // Grid words: the hint lists the cells of one word in order.
    const cells = (order || []).filter((k) => target[k] !== cur[k]);
    for (const k of cells) await this.tapTarget(k);
  }

  // Rectangles and pieces: drag over the cells of each new piece.
  async pieceStep(target) {
    const C = await this.ev(() => window.__puzzleTest.st.puzzle.C);
    const cur = new Set(await this.ev(() => window.__human.pieces()));
    for (const key of target.filter((x) => !cur.has(x))) {
      const shape = JSON.parse(key);
      const cells = this.kind === 'rects' ? rectCells(shape, C) : shape;
      const path = this.kind === 'rects' ? [cells[0], cells.at(-1)] : walkOf(cells, C);
      await this.drag(path);
    }
    // Pieces the step takes away and no new piece replaced: tap them.
    const want = new Set(target);
    for (const key of await this.ev(() => window.__human.pieces())) {
      if (want.has(key)) continue;
      const shape = JSON.parse(key);
      const cells = this.kind === 'rects' ? rectCells(shape, C) : shape;
      const s = await this.ev((k) => window.__human.cell(k), cells[0]);
      await this.tapAt(s);
    }
    expect((await this.ev(() => window.__human.pieces())).sort(), 'pieces after the step').toEqual(target.slice().sort());
  }

  // A drag from cell to cell (through cell centres).
  async drag(path) {
    const spots = [];
    for (const k of path) spots.push(await this.ev((x) => window.__human.cell(x), k));
    // Places can move while scrolling to later cells: read them again.
    for (let i = 0; i < path.length; i++) spots[i] = await this.ev((x) => window.__human.cell(x), path[i]);
    expect(spots.every((s) => s.ok), 'piece cells can be reached').toBe(true);
    this.taps++;
    if (!this.touch) {
      await this.page.mouse.move(spots[0].x, spots[0].y);
      await this.page.mouse.down();
      for (const s of spots.slice(1)) await this.page.mouse.move(s.x, s.y, { steps: 4 });
      await this.page.mouse.up();
      return;
    }
    const cdp = this.cdp ||= await this.page.context().newCDPSession(this.page);
    const touch = (type, s) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: s ? [{ x: s.x, y: s.y }] : [] });
    // Like a finger: small moves, one per frame.
    await touch('touchStart', spots[0]);
    let last = spots[0];
    for (const s of spots.slice(1)) {
      const n = Math.max(2, Math.ceil(Math.hypot(s.x - last.x, s.y - last.y) / 8));
      for (let f = 1; f <= n; f++) {
        await touch('touchMove', { x: last.x + ((s.x - last.x) * f) / n, y: last.y + ((s.y - last.y) * f) / n });
        await this.page.waitForTimeout(16);
      }
      last = s;
    }
    await touch('touchEnd');
  }
}

// The player taps Hint: it must propose and explain the very step the
// player deduced (same text, same marked cells or edges), then closes it.
async function checkHint(p, reason) {
  await p.tapButton('btn-topbar-hint,hint-btn');
  await expect(p.page.locator('#modal-hint')).toBeVisible();
  const h = await p.ev(() => window.__human.hintShows());
  expect(h.text, 'the hint explains the step of the board file').toBe(reason);
  expect(h.counter, 'the hint shows the first step').toMatch(/^Hint 1\//);
  expect(h.marks, 'the hint marks the cells of the deduced step').toEqual(h.want);
  expect(h.marks.length, 'the hint marks something on the board').toBeGreaterThan(0);
  await p.tapButton('btn-hint-close');
  await expect(p.page.locator('#modal-hint')).toBeHidden();
}

// Plays the steps of one board (opened from its game ID) to the end.
// Returns { taps, reveals }.
async function playLikeAPerson(page, slug, kind, touch, steps) {
  const p = new Player(page, touch, kind, slug);
  await page.waitForFunction(() => !document.getElementById('game-screen').hidden && document.querySelector('#board-wrap > *'), null, { timeout: 30000 });
  const reveals = [];
  for (const [i, step] of steps.entries()) {
    await test.step(`step ${i + 1}: ${step.hint.split('\n')[0].slice(0, 80)}`, async () => {
      expect(await p.ev(() => window.__human.solved()), 'the board is not solved yet').toBe(false);
      if (HONEST.test(step.hint)) reveals.push(`step ${i + 1}: ${step.hint}`);
      // The hint proposes and explains exactly this step.
      await checkHint(p, step.hint);
      // The player makes it by hand.
      if (step.set) {
        const target = await p.flat();
        for (const [k, v] of step.set) target[k] = v;
        await p.flatStep(target, step.set.map(([k]) => k));
      } else {
        const gone = new Set(step.remove.map((x) => JSON.stringify(x)));
        const cur = (await p.ev(() => window.__human.pieces())).filter((x) => !gone.has(x));
        await p.pieceStep([...cur, ...step.add.map((x) => JSON.stringify(x))]);
      }
    });
  }
  expect(await p.ev(() => window.__human.solved()), 'the board is solved after the last step').toBe(true);
  await p.tapButton('submit-btn');
  await expect(page.locator('#modal-title')).toContainText('Correct');
  return { taps: p.taps, reveals };
}

// The tests of one board: mouse and phone. The board opens from its ID.
function boardTests(slug, kind, url, board, nr) {
  const name = `board ${String(nr).padStart(2, '0')} (size ${board.size})`;
  const run = (touch) => async ({ page }) => {
    test.setTimeout(600000);
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.addInitScript(pageHelpers);
    await page.goto(`${url}?game-id=${board.id}`);
    const r = await playLikeAPerson(page, slug, kind, touch, board.steps);
    test.info().annotations.push({ type: 'play', description: `${board.steps.length} steps, ${r.taps} taps, ${r.reveals.length} reveals` });
    expect(errors, 'page errors').toEqual([]);
    expect(r.reveals, 'steps a person can not deduce from the board').toEqual([]);
  };
  test(`${name} with a mouse @human`, run(false));
  test.describe('phone', () => {
    const { defaultBrowserType, ...phone } = devices['Pixel 7'];
    test.use(phone);
    test(`${name} on a phone @human`, run(true));
  });
}

// The test file of one board (tests/human/<slug>/board-NN.spec.js).
// GAMES=a,b runs only those puzzles.
function boardSpec(slug, nr, board) {
  const only = (process.env.GAMES || '').split(',').filter(Boolean);
  if (only.length && !only.includes(slug)) return;
  const kind = kindOf(slug);
  const url = 'file://' + path.join(root, slug, 'index.html');
  test.describe(`${slug} (${kind})`, () => boardTests(slug, kind, url, board, nr));
}

module.exports = { boardSpec };
