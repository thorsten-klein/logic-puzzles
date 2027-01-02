// Checks for extra clues, the Adapt popup and the special rules that can
// change in an open puzzle (see adapt and changeRules in src/shell.js).

const vm = require('node:vm');
const { test, expect } = require('@playwright/test');
const { loadGame, isHard, ser, clone } = require('./games');
const { inOrder } = require('./steps');

const fromPage = (cfg, name) => vm.runInContext(name, cfg.__ctx); // NOSONAR: reads a global of the game's own scripts

// Like the page: one more try if the first one runs out of time.
function make(cfg, n, opts) {
  let p = null;
  for (let t = 0; t < 2 && !p; t++) p = cfg.generate(n, opts);
  return p;
}

// Hints solve the board from `state`, with steps a person can follow.
// Returns the solved state.
function solve(cfg, p, state, what) {
  let s = state;
  const limit = 4 * (Math.max(ser(s).length, p.R * p.C || 0) + 20), hard = [];
  for (let i = 0; i < limit && !cfg.check(p, s); i++) {
    const h = cfg.hints(p, s)?.[0];
    expect(h, `${what}: a hint (step ${i})`).toBeTruthy();
    if (isHard(h.reason)) hard.push(h.reason);
    cfg.applyHint(p, s, h);
    s = cfg.loadState(p, clone(cfg.saveState(s)));
  }
  expect(cfg.check(p, s), `${what}: hints solve it`).toBeTruthy();
  expect(hard, `${what}: steps that are too hard`).toEqual([]);
  return s;
}

function extraTests(slug) {
  const cfg = loadGame(slug), shell = fromPage(cfg, 'PuzzleShell'), n = cfg.size.def;

  test('extra clues for beginners @logic', () => {
    const want = Math.min(30, fromPage(cfg, 'Levels').extra(4, n));
    const p = make(cfg, n, { extraClues: want });
    expect(p, 'a board').toBeTruthy();
    expect(shell.extrasOf(p).at).toBeLessThanOrEqual(want);
    expect(cfg.check(p, cfg.newState(p)), 'solved at the start').toBeFalsy();
    solve(cfg, p, cfg.newState(p), 'beginner');
  });

  test('Adapt keeps the puzzle and the entries @logic', () => {
    const p = make(cfg, n, { extraClues: 0 });
    expect(p, 'a board').toBeTruthy();
    // Up to two steps by the player. Small boards are solved by then: skip those steps.
    const copy = (s) => cfg.loadState(p, clone(cfg.saveState(s)));
    let mine = cfg.newState(p);
    for (let i = 0; i < 2; i++) {
      const next = copy(mine);
      cfg.applyHint(p, next, cfg.hints(p, next)[0]);
      if (cfg.check(p, next)) break;
      mine = copy(next);
    }
    const answer = solve(cfg, p, copy(mine), 'before');
    let now = { puzzle: p, state: mine };
    // One more each time, until there are no more.
    for (let k = 1; k <= 4; k++) {
      const before = shell.extrasOf(now.puzzle).at;
      now = shell.adapt(cfg, now.puzzle, k, now.state);
      const { at } = shell.extrasOf(now.puzzle);
      expect([before, k], `clues after asking for +${k}`).toContain(at);
      const q = now.puzzle;
      // (An empty cell of the answer can have got a clue: then the lists differ.)
      expect(ser(q.solution) === ser(p.solution) || cfg.check(q, cfg.loadState(q, clone(cfg.saveState(answer)))), 'same answer').toBeTruthy();
      expect(cfg.check(now.puzzle, now.state), 'not solved by extra clues').toBeFalsy();
    }
    solve(cfg, now.puzzle, now.state, 'adapted');
    const back = shell.adapt(cfg, now.puzzle, 0, now.state);
    expect(ser(cfg.encode(back.puzzle)), 'back to no extra clues').toBe(ser(cfg.encode(p)));
  });

  for (const o of cfg.options || []) {
    test(`rule ${o.id} switched in an open puzzle @logic`, async () => {
      const defaults = Object.fromEntries(cfg.options.map((x) => [x.id, x.def]));
      await inOrder([false, true], (on) => {
        const p = make(cfg, n, { ...defaults, [o.id]: on, extraClues: 0 });
        expect(p, 'a board').toBeTruthy();
        const q = shell.changeRules(cfg, p, { ...defaults, [o.id]: !on });
        // Not every puzzle fits the other rule.
        test.info().annotations.push({ type: 'rule', description: `${o.id} ${!on}: ${q ? 'fits' : 'does not fit'}` });
        if (!q) return;
        expect(Boolean(q[o.id])).toBe(!on);
        solve(cfg, q, cfg.newState(q), `${o.id} ${!on}`);
      });
    });
  }
}

module.exports = { extraTests };
