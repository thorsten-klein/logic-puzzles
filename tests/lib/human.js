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
const { isHard, isIndirect, root } = require('./games');
const { kindOf } = require('./kinds');

// Runs in the page before its scripts: notes the event types each element
// listens to, so the player can tell what on the board reacts to a tap.
function pageHelpers() {
  const add = EventTarget.prototype.addEventListener;
  EventTarget.prototype.addEventListener = function (type, fn, o) {
    if (this instanceof Element) {
      this.__hx ||= new Set();
      this.__hx.add(type);
    }
    return add.call(this, type, fn, o);
  };
  const ACTIVE = ['click', 'contextmenu', 'pointerdown', 'mousedown', 'touchstart'];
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
      return {
        text: document.getElementById('hint-reason').textContent,
        counter: document.getElementById('hint-counter').textContent,
        marks: document.querySelectorAll('#hint-board :is([class*="hint"], [class*="ghost"], .area)').length,
      };
    },
    // Board elements that react to a tap, in page order.
    targets() {
      const wrap = document.getElementById('board-wrap');
      // (An SVG board itself only listens for drags.)
      window.__targets = [...wrap.querySelectorAll('*:not(svg)')].filter((e) => e.getClientRects().length &&
        (e.matches('input, select, textarea') || ACTIVE.some((t) => e.__hx?.has(t))));
      return window.__targets.map((e) => e.tagName.toLowerCase());
    },
    // Where to tap element j (scrolled into view); ok = nothing covers it.
    spot([j, aim]) { window.__human.targets(); return window.__human.spotOf(window.__targets[j], aim); },
    cell(k) {
      const board = document.querySelector('#board-wrap .board');
      return window.__human.spotOf(board.querySelector(`.cell[data-k="${k}"]`));
    },
    // Spots of several cells of the board (the board scrolled into view once).
    cells(ks) {
      const board = document.querySelector('#board-wrap .board');
      board.scrollIntoView({ block: 'center', inline: 'center' });
      return ks.map((k) => {
        const e = board.querySelector(`.cell[data-k="${k}"]`);
        const r = e.getBoundingClientRect();
        const x = r.left + r.width / 2, y = r.top + r.height / 2;
        const at = document.elementFromPoint(x, y);
        return { x, y, ok: !!at && (at === e || e.contains(at)) };
      });
    },
    // aim: where in the element to tap, as parts of its width and height
    // (default the centre). Else the free spot nearest to it (lines can cross).
    spotOf(e, aim = [0.5, 0.5]) {
      e.scrollIntoView({ block: 'center', inline: 'center' });
      const r = e.getBoundingClientRect();
      const hits = (x, y) => { const at = document.elementFromPoint(x, y); return at && (at === e || e.contains(at)); };
      const ax = r.left + r.width * aim[0], ay = r.top + r.height * aim[1];
      const spots = [];
      for (let i = 1; i < 10; i++) for (let j = 1; j < 10; j++) spots.push([r.left + (r.width * i) / 10, r.top + (r.height * j) / 10]);
      spots.sort((a, b) => Math.hypot(a[0] - ax, a[1] - ay) - Math.hypot(b[0] - ax, b[1] - ay));
      // Like a person: tap clear of other elements (a phone picks the
      // nearest element of a touch), else anywhere on the element.
      const others = new Set(window.__targets || []);
      others.delete(e);
      const clear = (sx, sy) => hits(sx, sy) && [[7, 0], [-7, 0], [0, 7], [0, -7]].every(([dx, dy]) => !others.has(document.elementFromPoint(sx + dx, sy + dy)));
      const [x, y] = spots.find(([sx, sy]) => clear(sx, sy)) || spots.find(([sx, sy]) => hits(sx, sy)) || spots[0];
      const at = document.elementFromPoint(x, y);
      return { x, y, ok: !!hits(x, y), input: e.matches('input, select, textarea'), at: at ? at.outerHTML.slice(0, 80) : null };
    },
    // The text the board shows for value v in state cell i (what a
    // person would type), or '' if it can not tell.
    textFor([i, v]) {
      const { st, cfg } = window.__puzzleTest;
      const s = cfg.loadState(st.puzzle, cfg.saveState(st.state));
      if (!(Array.isArray(s) || ArrayBuffer.isView(s))) return '';
      s[i] = v;
      const board = cfg.render(st.puzzle, s, { readonly: true });
      return board.querySelector(`[data-k="${i}"]`)?.textContent.trim() || '';
    },
    // For the input of target j: the state cell it is in, and a text it
    // can take (one the board shows for a value of that cell).
    sampleText(j) {
      window.__human.targets();
      const k = Number(window.__targets[j]?.closest('[data-k]')?.dataset.k);
      if (!Number.isInteger(k)) return '';
      for (let v = 0; v < 40; v++) { const t = window.__human.textFor([k, v]); if (t) return t; }
      return '';
    },
    // The first of the named buttons that is shown.
    button(ids) {
      const e = ids.split(',').map((id) => document.getElementById(id)).find((b) => b?.getClientRects().length);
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
  map = new Map(); // state index -> target element number
  probed = new Set();
  count = -1;
  taps = 0;
  ms = { load: 0, hint: 0, learn: 0, moves: 0 }; // time per part

  constructor(page, touch, kind, slug) {
    this.page = page;
    this.touch = touch;
    this.kind = kind;
    this.slug = slug;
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

  // Taps board element j (at `aim`, see spotOf); types `text` into it
  // when it is an input, or picks it in the popup of the keyboardless mode
  // (on a phone). `any`: another value will do if `text` is not offered.
  async tapTarget(j, text, aim, any = false) {
    const s = await this.ev((x) => window.__human.spot(x), [j, aim]);
    expect(s.ok, `board element ${j} can be tapped (covered by ${s.at})`).toBe(true);
    await this.tapAt(s);
    if (s.input && await this.ev(() => document.getElementById('modal-pick')?.hidden === false)) await this.pick(text, any);
    else if (s.input && text !== undefined) {
      // Like a person: select what is in the box, then type over it.
      await this.page.keyboard.press('ControlOrMeta+A');
      if (text === '') await this.page.keyboard.press('Backspace');
      else await this.page.keyboard.type(text);
    }
    return s.input;
  }

  // Picks a value in the popup ('' clears the cell). A value that is not
  // offered is not set: the popup is closed.
  async pick(text, any) {
    const value = this.page.locator(`#pick-values button[data-value="${text}"]`);
    const clear = this.page.locator('#pick-clear');
    this.taps++;
    if (text === '' && await clear.isEnabled()) await clear.tap();
    else if (text && await value.count()) await value.tap();
    else if (text && any) await this.page.locator('#pick-values button').first().tap();
    else await this.page.locator('#pick-close').tap();
    await expect(this.page.locator('#modal-pick')).toBeHidden();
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
    const t0 = Date.now();
    try { await this.probeOnce(j); } finally { this.ms.learn += Date.now() - t0; }
  }

  async probeOnce(j) {
    this.probed.add(j);
    const before = await this.flat();
    const list = await this.targets();
    const input = ['input', 'select', 'textarea'].includes(list[j]);
    const after = input ? await this.typeSample(j, before) : await this.tapOnce(j);
    const changedIn = (now) => now.map((v, i) => (v === before[i] ? -1 : i)).filter((i) => i >= 0);
    const changed = changedIn(after);
    this.learn(changed, j);
    const taps = changed.length && !input ? await this.cycle(j, changedIn) : Number(changed.length > 0);
    for (let t = 0; t < taps && (await this.flat()).some((v, i) => v !== before[i]); t++) await this.tapButton('btn-topbar-undo,undo-btn');
    if (taps) expect(await this.flat(), 'Undo brings back the board').toEqual(before);
    await this.targets();
  }

  // Notes that element j changes the values at `changed`.
  learn(changed, j) {
    for (const i of changed) if (!this.map.has(i)) this.map.set(i, j);
  }

  async tapOnce(j) {
    await this.tapTarget(j);
    return this.flat();
  }

  // Types into input j until the board changes: 1, 2, then a text the
  // board shows (like "B3"). Returns the board after it.
  async typeSample(j, before) {
    const same = (now) => now.every((v, i) => v === before[i]);
    await this.tapTarget(j, '1');
    let after = await this.flat();
    if (!same(after)) return after;
    await this.tapTarget(j, '2', undefined, true);
    after = await this.flat();
    if (!same(after)) return after;
    const text = await this.ev((x) => window.__human.sampleText(x), j);
    if (!text) return after;
    await this.tapTarget(j, text);
    return this.flat();
  }

  // An element may cycle through several values (one per tap): tap on
  // while new values change, until it is back where it started. Returns
  // the number of taps made in all.
  async cycle(j, changedIn) {
    let taps = 1;
    while (taps < 8) {
      await this.tapTarget(j);
      taps++;
      const now = changedIn(await this.flat());
      if (!now.length || now.every((i) => this.map.get(i) === j)) break;
      this.learn(now, j);
    }
    return taps;
  }

  // Finds the element that changes state value i.
  async finder(i) {
    if (this.map.has(i)) return this.map.get(i);
    await this.targets();
    for (let j = 0; j < this.count && !this.map.has(i); j++) if (!this.probed.has(j)) await this.probe(j);
    return this.map.get(i);
  }

  // Sets state value i to v by taps (or by typing into an input).
  // Board elements mostly follow the order of the values. From the
  // nearest element already known, guess the one for value i and tap it:
  // if right, that tap is the move itself. Else undo it (and learn).
  // Only for boards with one element per value (else an element may set
  // just one of the values, like a corner of a cell).
  async guess(i, v) {
    if (!this.map.size) return undefined;
    const before = await this.flat();
    await this.targets();
    if (this.count !== before.length) return undefined;
    let near = null;
    for (const [i0, j0] of this.map) if (!near || Math.abs(i0 - i) < Math.abs(near[0] - i)) near = [i0, j0];
    const j = near[1] + (i - near[0]);
    if (j < 0 || j >= this.count || this.probed.has(j)) return undefined;
    await this.tapTarget(j, String(v || ''));
    const after = await this.flat();
    const changed = after.map((x, k) => (x === before[k] ? -1 : k)).filter((k) => k >= 0);
    if (!changed.length) return undefined;
    this.probed.add(j);
    for (const k of changed) if (!this.map.has(k)) this.map.set(k, j);
    if (changed.includes(i)) return j;
    // Typed numbers of two digits are two steps for Undo.
    for (let t = 0; t < 3 && (await this.flat()).some((x, k) => x !== before[k]); t++) await this.tapButton('btn-topbar-undo,undo-btn');
    expect(await this.flat(), 'Undo brings back the board').toEqual(before);
    return undefined;
  }

  async setValue(i, v) {
    let j = this.map.get(i);
    if (j === undefined) j = await this.guess(i, v);
    if (j === undefined) j = await this.finder(i);
    expect(j, `a board element changes value ${i}`).not.toBeUndefined();
    // Some cells take a value by where they are tapped (a corner picks a
    // triangle): after a few taps in the middle, try the corners.
    const AIMS = [undefined, [0.2, 0.2], [0.8, 0.2], [0.8, 0.8], [0.2, 0.8]];
    for (let t = 0; t < 20; t++) {
      if ((await this.flat())[i] === v) return;
      const input = await this.tapTarget(j, String(v || ''), AIMS[Math.floor(t / 4)]);
      if (input && (await this.flat())[i] !== v) {
        // Typed digits did not take: type what the board shows for v.
        const text = await this.ev((x) => window.__human.textFor(x), [i, v]);
        if (text) await this.tapTarget(j, text);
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
    const spots = await this.ev((ks) => window.__human.cells(ks), path);
    expect(spots.every((s) => s.ok), 'piece cells can be reached').toBe(true);
    this.taps++;
    if (!this.touch) {
      await this.page.mouse.move(spots[0].x, spots[0].y);
      await this.page.mouse.down();
      for (const s of spots.slice(1)) await this.page.mouse.move(s.x, s.y, { steps: 2 });
      await this.page.mouse.up();
      return;
    }
    const cdp = this.cdp ||= await this.page.context().newCDPSession(this.page);
    // Like a finger: moves 16 ms apart (by their time stamps, without
    // waiting) and a rest before lifting it. Moves with no time between
    // them look like a fast swipe, and a phone takes the next tap as
    // "stop the swipe" instead of a click.
    let time = Date.now() / 1000;
    const touch = (type, s) => {
      time += 0.016;
      return cdp.send('Input.dispatchTouchEvent', { type, timestamp: time, touchPoints: s ? [{ x: s.x, y: s.y }] : [] });
    };
    await touch('touchStart', spots[0]);
    let last = spots[0];
    for (const s of spots.slice(1)) {
      const n = Math.max(2, Math.ceil(Math.hypot(s.x - last.x, s.y - last.y) / 24));
      for (let f = 1; f <= n; f++) await touch('touchMove', { x: last.x + ((s.x - last.x) * f) / n, y: last.y + ((s.y - last.y) * f) / n });
      last = s;
    }
    time += 0.2;
    await touch('touchMove', last);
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
  expect(h.marks, 'the hint marks the cells of its step on the board').toBeGreaterThan(0);
  await p.tapButton('btn-hint-close');
  await expect(p.page.locator('#modal-hint')).toBeHidden();
}

// Plays the steps of one board (opened from its game ID) to the end.
// Returns { taps, reveals }.
async function playLikeAPerson(page, slug, kind, touch, steps) {
  const p = new Player(page, touch, kind, slug);
  const t0 = Date.now();
  await page.waitForFunction(() => !document.getElementById('game-screen').hidden && document.querySelector('#board-wrap > *'), null, { timeout: 30000 });
  p.ms.load = Date.now() - t0;
  // The steps set lines and walls one by one: pick that mode, if any.
  if (await page.locator('#mode-line').count()) await p.tapButton('mode-line');
  const reveals = [];
  for (const [i, step] of steps.entries()) {
    await test.step(`step ${i + 1}: ${step.hint.split('\n')[0].slice(0, 80)}`, async () => {
      expect(await p.ev(() => window.__human.solved()), 'the board is not solved yet').toBe(false);
      if (isHard(step.hint)) reveals.push(`step ${i + 1}: ${step.hint}`);
      // The hint proposes and explains exactly this step.
      let t0 = Date.now();
      await checkHint(p, step.hint);
      p.ms.hint += Date.now() - t0;
      // The player makes it by hand.
      t0 = Date.now();
      const learn0 = p.ms.learn;
      if (step.set) {
        const target = await p.flat();
        for (const [k, v] of step.set) target[k] = v;
        await p.flatStep(target, step.set.map(([k]) => k));
      } else {
        const gone = new Set(step.remove.map((x) => JSON.stringify(x)));
        const cur = (await p.ev(() => window.__human.pieces())).filter((x) => !gone.has(x));
        await p.pieceStep([...cur, ...step.add.map((x) => JSON.stringify(x))]);
      }
      p.ms.moves += Date.now() - t0 - (p.ms.learn - learn0);
    });
  }
  expect(await p.ev(() => window.__human.solved()), 'the board is solved after the last step').toBe(true);
  await p.tapButton('submit-btn');
  await expect(page.locator('#modal-title')).toContainText('Correct');
  return { taps: p.taps, reveals, ms: p.ms };
}

// The tests of one board. Odd boards are played with a mouse, even ones
// on a phone, so each puzzle gets both; HUMAN_BOTH=1 plays every board
// both ways. The board opens from its ID.
// The runs of one board: with a mouse (odd boards) or on a phone (even
// boards); HUMAN_BOTH=1 runs both. Each run: { name, use, play }.
function boardRuns(slug, kind, url, board, nr) {
  const name = `board ${String(nr).padStart(2, '0')} (size ${board.size})`;
  const play = (touch) => async ({ page }) => {
    test.setTimeout(600000);
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.addInitScript(pageHelpers);
    // Mouse runs type the numbers; phone runs use the popup.
    if (!touch) await page.addInitScript(() => localStorage.setItem('logic-puzzles:keyboardless', 'off'));
    await page.goto(`${url}?game-id=${board.id}`);
    const r = await playLikeAPerson(page, slug, kind, touch, board.steps);
    test.info().annotations.push({ type: 'play', description: `${board.steps.length} steps, ${r.taps} taps, ${r.reveals.length} reveals; ms: ${JSON.stringify(r.ms)}` });
    expect(errors, 'page errors').toEqual([]);
    // A person can not make a step the hint only reveals.
    expect(r.reveals, 'steps a person can not deduce from the board').toEqual([]);
    // Games that promise easy steps.
    if (board.direct) expect(board.steps.map((s) => s.hint).filter(isIndirect), 'steps that need a try').toEqual([]);
  };
  const both = !!process.env.HUMAN_BOTH;
  const { defaultBrowserType, ...phone } = devices['Pixel 7'];
  const runs = [];
  if (both || nr % 2) runs.push({ name: `${name} with a mouse @human`, use: {}, play: play(false) });
  if (both || !(nr % 2)) runs.push({ name: `${name} on a phone @human`, use: phone, play: play(true) });
  return runs;
}

// One board file (tests/human/<slug>/board-NN.spec.js): its group title
// and its runs. The file declares the tests itself (see make-boards.js).
// GAMES=a,b runs only those puzzles: others get no runs.
function boardSpec(slug, nr, board) {
  const kind = kindOf(slug);
  const only = (process.env.GAMES || '').split(',').filter(Boolean);
  const url = 'file://' + path.join(root, slug, 'index.html');
  const runs = only.length && !only.includes(slug) ? [] : boardRuns(slug, kind, url, board, nr);
  return { title: `${slug} (${kind})`, runs };
}

module.exports = { test, boardSpec };
