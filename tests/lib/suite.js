// The tests every puzzle gets. tests/games.spec.js calls
// `puzzleTests(slug, extra)` for each playable puzzle; `extra` comes from
// tests/<slug>/<slug>.checks.js when that file exists.
//
// Test names carry a tag: @logic (Node, no browser) or @ui (Chrome).
//
// extra.answer(p, cfg)  puzzle rules for a new board's answer; returns a
//                       list of problems (empty = fine)
// extra.skipKind        reason to skip the kind check (the answer has
//                       another form than its kind)
// extra.givenNotAnswer  reason why `given` is not part of the answer
// extra.workout(page)   more steps for the coverage workout (code that
//                       the general workout does not reach)

const { test, expect } = require('@playwright/test');
const path = require('node:path');
const { root, loadGame, sizesOf, checkBoard, isEmpty, ser, clone } = require('./games');
const { kindOf, CHECKS, SKIP, MARKS_STATE } = require('./kinds');
const { workout } = require('./coverage');
const { times } = require('./steps');
const { extraTests } = require('./extras');

const MANIFEST = require('../../games-manifest.json');
const full = !!process.env.FULL;
const MAX_CHANGES = 400;

// Change one cell of the solved state at a time, to another value the
// player uses. The board must not count as solved any more. (Else there
// is a second answer, or `check` is too loose.)
function oneChangeBreaks(cfg, q, end) {
  if (!Array.isArray(end) && !ArrayBuffer.isView(end)) return null;
  const vals = [...new Set(Array.from(end).filter((v) => typeof v === 'number' && !isEmpty(v)))];
  const pairs = [];
  end.forEach((v, i) => { if (!isEmpty(v)) for (const w of vals) if (w !== v) pairs.push([i, w]); });
  // Spread the sample over the whole board.
  const step = Math.max(1, pairs.length / MAX_CHANGES);
  const bad = [];
  for (let x = 0; x < pairs.length; x += step) {
    const [i, w] = pairs[Math.floor(x)];
    const old = end[i];
    end[i] = w;
    try { if (cfg.check(q, end)) bad.push(`cell ${i}: ${old} -> ${w}`); } finally { end[i] = old; }
  }
  return bad;
}

// The special rules of a game: each toggle switched away from its
// default, the other toggles at their default.
function specialRules(cfg) {
  const defaults = Object.fromEntries((cfg.options || []).map((o) => [o.id, o.def]));
  return (cfg.options || []).map((o) => ({ id: o.id, label: o.label, def: o.def, opts: { ...defaults, [o.id]: !o.def } }));
}

function logicTests(slug, cfg, extra) {
  for (const n of sizesOf(cfg, full)) {
    test(`size ${n} @logic`, () => times(full ? 3 : 1, () => checkOneBoard(slug, cfg, extra, n)));
  }
  // Each special rule: the smallest and the largest size.
  for (const rule of specialRules(cfg)) {
    for (const n of [cfg.size.min, cfg.size.max]) {
      test(`size ${n}, rule ${rule.id} @logic`, () => checkOneBoard(slug, cfg, extra, n, rule.opts));
    }
  }
}

// All logic checks for one new board of size n (opts: the toggles).
async function checkOneBoard(slug, cfg, extra, n, opts = undefined) {
  const kind = kindOf(slug);
  const skipKind = extra.skipKind || SKIP[kind]?.[slug];
  const r = await test.step('board, unique answer, hints', () => checkBoard(cfg, n, expect, opts));
  if (opts && cfg.ruleNotes) {
    // The board says which special rule it uses; the default board does not.
    const special = Object.keys(opts).filter((id) => opts[id] !== cfg.options.find((o) => o.id === id).def);
    expect(cfg.ruleNotes(r.q).length, 'notes for the special rules').toBe(special.length);
  }
  for (const w of r.warnings) test.info().annotations.push({ type: 'warning', description: w });
  test.info().annotations.push({ type: 'hints', description: `${r.steps} hints, ${r.reveals} reveals, made in ${r.ms} ms` });
  expect(r.peeks, 'hints that use the hidden answer without saying so').toEqual([]);

  await test.step('share code is stable', () => {
    const code = ser(cfg.encode(r.q));
    expect(ser(cfg.encode(cfg.decode(clone(cfg.encode(r.q))))), 'encode(decode(code))').toBe(code);
  });

  if (CHECKS[kind] && !skipKind) {
    await test.step(`answer fits the ${kind} rules`, () => {
      expect(CHECKS[kind](r.q, cfg), `${kind} rules`).toEqual([]);
    });
  }

  const { given, solution } = r.q;
  if (!extra.givenNotAnswer && given && solution && given.length === solution.length && typeof given[0] === 'number') {
    await test.step('given cells match the answer', () => {
      const bad = [];
      for (let k = 0; k < given.length; k++) if (given[k] > 0 && given[k] !== solution[k]) bad.push(`cell ${k}: given ${given[k]}, answer ${solution[k]}`);
      expect(bad, 'givens that differ from the answer').toEqual([]);
    });
  }

  if (extra.answer) {
    await test.step('answer fits the puzzle rules', () => {
      expect(extra.answer(r.q, cfg), `${slug} rules`).toEqual([]);
    });
  }

  if (!MARKS_STATE.has(kind)) await test.step('one change breaks the answer', () => {
    const bad = oneChangeBreaks(cfg, r.q, r.end);
    if (bad) expect(bad, 'changes that still count as solved').toEqual([]);
  });
}

const url = (slug) => 'file://' + path.join(root, slug, 'index.html');

// A short text that changes whenever the board changes.
// Grid labels (.gl) are layout, not game state: their place can move by
// a pixel when the zoom is not a whole number.
const boardSig = () => [...document.querySelectorAll('#board-wrap *:not(.gl)')].map((e) => {
  const cls = typeof e.className === 'string' ? e.className : (e.className?.baseVal) || '';
  const val = e.value !== undefined && e.tagName === 'INPUT' ? e.value : '';
  const style = e.getAttribute('style') || '';
  return cls + ':' + val + ':' + style + ':' + (e.childElementCount ? '' : e.textContent);
}).join('|');

async function play(page) {
  await page.click('#play-btn');
  await page.waitForFunction(() => !document.getElementById('game-screen').hidden && document.querySelector('#board-wrap > *'), null, { timeout: 30000 });
}

// One move: open a hint and apply it.
async function move(page) {
  await page.click('#btn-topbar-hint');
  await page.click('#btn-hint-apply');
}

// Applies hints until none is left.
async function solveByHints(page) {
  const applied = await page.evaluate(async () => {
    const $ = (s) => document.querySelector(s);
    // Open the hint, apply it, again: until no hint is left (n = hints applied).
    const next = async (n) => {
      if (n >= 1000) return n;
      $('#btn-topbar-hint').click();
      await new Promise((r) => setTimeout(r, 0));
      if ($('#btn-hint-apply').hidden) return n;
      $('#btn-hint-apply').click();
      return next(n + 1);
    };
    const n = await next(0);
    $('#btn-hint-close').click();
    return n;
  });
  expect(applied).toBeGreaterThan(0);
}

function uiTests(slug) {
  test('setup screen shows the example @ui', async ({ page }) => {
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto(url(slug));
    await expect(page.locator('#menu-example figure')).toHaveCount(2, { timeout: 30000 });
    // Other names of the puzzle, from the manifest.
    const aka = MANIFEST.find((g) => g.slug === slug)?.aka;
    if (aka) await expect(page.locator('#menu-screen .aka')).toHaveText(`This puzzle is also known as ${aka.join(', ')}.`);
    else await expect(page.locator('#menu-screen .aka')).toHaveCount(0);
    expect(errors).toEqual([]);
  });

  test('hints solve the board and Submit says Correct @ui', async ({ page }) => {
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto(url(slug));
    await play(page);
    await solveByHints(page);
    await page.click('#submit-btn');
    await expect(page.locator('#modal-title')).toContainText('Correct');
    expect(errors).toEqual([]);
  });

  // Each special rule: switch it on the setup screen, play with hints.
  // The game screen names the rule.
  for (const rule of specialRules(loadGame(slug))) {
    test(`rule ${rule.id}: toggle, note, hints solve @ui`, async ({ page }) => {
      const errors = [];
      page.on('pageerror', (e) => errors.push(e.message));
      await page.goto(url(slug));
      await page.setChecked(`#opt-${rule.id}`, !rule.def);
      await expect(page.locator('#size-reset')).toBeEnabled();
      await play(page);
      if (!rule.def) await expect(page.locator('#rule-notes')).toBeVisible();
      await solveByHints(page);
      await page.click('#submit-btn');
      await expect(page.locator('#modal-title')).toContainText('Correct');
      // Reset on the setup screen brings back the default.
      await page.click('#modal-close');
      await page.click('#size-reset');
      await expect(page.locator(`#opt-${rule.id}`)).toBeChecked({ checked: rule.def });
      expect(errors).toEqual([]);
    });
  }

  // "Show solution" and Submit: the red/green view must mark a wrong
  // cell red, mark nothing on a correct part, and mark the missing part
  // of a half filled board yellow.
  test('red/green view marks mistakes and missing parts @ui', async ({ page }) => {
    await page.goto(url(slug));
    await page.waitForFunction(() => window.__puzzleTest);
    const r = await page.evaluate(() => {
      const { cfg } = window.__puzzleTest;
      let p = null;
      for (let t = 0; t < 2 && !p; t++) p = cfg.generate(cfg.size.min);
      const s = cfg.newState(p);
      for (let i = 0; i < 3000 && !cfg.check(p, s); i++) { const h = cfg.hints(p, s); if (!h.length) { break; } cfg.applyHint(p, s, h[0]); }
      const view = (st) => cfg.render(p, st, { readonly: true, result: true });
      const bad = (st) => (cfg.mistakes ? cfg.mistakes(p, st) : view(st).querySelectorAll('.bad, .wrong, [class*="-bad"]').length);
      const miss = (st) => view(st).querySelectorAll('.show, .miss, [class*="-miss"]').length;
      if (!Array.isArray(s) && !ArrayBuffer.isView(s)) return { skip: true };
      const copy = (x) => {
        if (typeof x[0] === 'object') return x.map((y) => y.slice());
        if (x.slice) return x.slice();
        return Array.from(x);
      };
      // Without the steps that are done at the start.
      const empty = cfg.newState({ ...p, preset: undefined });
      const pieces = typeof s[0] === 'object';
      const half = halfOf(s, empty);
      const out = { solvedState: bad(s) ? JSON.stringify(Array.from(s)) + ' answer ' + JSON.stringify(p.solution) : '', solved: bad(s), half: bad(half), missing: miss(half), halfDone: !!cfg.check(p, half), wrongAt: -1, wrong: 0 };
      Object.assign(out, pieces ? shrinkOne(copy(s)) : firstWrong());

      // Every second cell (or piece) of the answer.
      function halfOf(full, none) {
        if (typeof full[0] === 'object') return full.filter((_, j) => j % 2);
        const h = copy(full);
        h.forEach((v, i) => { if (i % 2) h[i] = none[i]; });
        return h;
      }
      // A list of pieces: shrink one.
      function shrinkOne(w) {
        const i = w.findIndex((x) => x.length > 1 && (x.length !== 4 || x[0] !== x[2] || x[1] !== x[3]));
        if (i < 0) return {};
        if (w[i].length === 4 && p.R && w[i].every((v) => typeof v === 'number' && v < Math.max(p.R, p.C))) {
          w[i] = w[i][0] < w[i][2] ? [w[i][0], w[i][1], w[i][2] - 1, w[i][3]] : [w[i][0], w[i][1], w[i][2], w[i][3] - 1];
        } else w[i] = w[i].slice(0, -1);
        return { wrongAt: i, wrong: bad(w) };
      }
      // Wrong: a cell gets a non-empty value the answer does not have there.
      function firstWrong() {
        const vals = [...new Set([...Array.from(s), ...Array.from(empty)])];
        for (let i = 0; i < s.length; i++) {
          for (const v of vals) {
            if (v === s[i] || v === empty[i]) continue; // a change, not an emptied cell
            if (v === 0 && empty[i]) continue; // a given number can not be emptied
            const w = copy(s);
            w[i] = v;
            if (!cfg.check(p, w)) return { wrongAt: i, wrong: bad(w), change: `${s[i]} -> ${v}` };
          }
        }
        return {};
      }
      return out;
    });
    if (r.skip) return;
    expect(r.solved, `red marks on the solved board ${r.solvedState || ''}`).toBe(0);
    expect(r.half, 'red marks on a half filled correct board').toBe(0);
    if (!r.halfDone) expect(r.missing, 'yellow marks on a half filled board').toBeGreaterThan(0);
    if (r.wrongAt >= 0) expect(r.wrong, `red marks when cell ${r.wrongAt} is wrong (${r.change || 'piece'})`).toBeGreaterThan(0);
  });

  test('undo and redo @ui', async ({ page }) => {
    await page.goto(url(slug));
    await play(page);
    const s0 = await page.evaluate(boardSig);
    await expect(page.locator('#btn-topbar-undo')).toBeDisabled();
    await move(page);
    const s1 = await page.evaluate(boardSig);
    expect(s1).not.toBe(s0);
    await page.click('#btn-topbar-undo');
    expect(await page.evaluate(boardSig)).toBe(s0);
    await page.click('#btn-topbar-redo');
    expect(await page.evaluate(boardSig)).toBe(s1);
    await expect(page.locator('#btn-topbar-redo')).toBeDisabled();
  });

  test('"Current state" share link restores the board @ui', async ({ page }) => {
    await page.goto(url(slug));
    await play(page);
    await move(page);
    const before = await page.evaluate(boardSig);
    await page.click('#btn-topbar-share');
    const link = await page.locator('#share-state-url').inputValue();
    expect(link).toContain('game-id=');
    // Open the link in a fresh page (no saved game there).
    const other = await page.context().newPage();
    await other.goto(link);
    await other.waitForFunction(() => document.querySelector('#board-wrap > *'), null, { timeout: 30000 });
    expect(await other.evaluate(boardSig)).toBe(before);
  });
}

// Group name of a puzzle's tests, like "lits (binary)".
const title = (slug) => `${slug} (${kindOf(slug)})`;

// Adds the tests of one puzzle (call it inside its test.describe).
function puzzleTests(slug, extra = {}) {
  logicTests(slug, loadGame(slug), extra);
  extraTests(slug);
  uiTests(slug);
  // Code coverage: only with COVERAGE=1 (npm run test:coverage).
  if (process.env.COVERAGE) {
    test('coverage workout @coverage', async ({ page }) => {
      test.setTimeout(600000);
      const errors = await workout(page, slug, extra.workout);
      test.info().annotations.push({ type: 'page errors', description: String(errors.length) });
    });
  }
}

module.exports = { puzzleTests, title, test, expect };
