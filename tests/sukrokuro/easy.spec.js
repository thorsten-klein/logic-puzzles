// Sukrokuro: a person can deduce every step, in both versions.

const { test, expect } = require('@playwright/test');
const { loadGame, clone, HONEST, isHard } = require('../lib/games');

// Solves a new board with hints. Returns the hint texts.
function solve(cfg, size, diag) {
  const p = cfg.decode(clone(cfg.encode(cfg.generate(size, { diag })))), s = cfg.newState(p), texts = [];
  for (let n = 0; n < size * size && !cfg.check(p, s); n++) {
    const [h] = cfg.hints(p, s);
    texts.push(h.reason);
    cfg.applyHint(p, s, h);
  }
  expect(cfg.check(p, s), 'solved').toBe(true);
  return texts;
}

for (const diag of [false, true]) {
  for (const size of [5, 6, 7, 8]) {
    test(`every step is easy: size ${size}, ${diag ? 'diagonal' : 'normal'} sums @logic`, () => {
      const cfg = loadGame('sukrokuro');
      for (let i = 0; i < 3; i++) {
        const texts = solve(cfg, size, diag);
        // No reveal, nothing to try out, short hints.
        expect(texts.filter((t) => HONEST.test(t) || isHard(t))).toEqual([]);
      }
    });
  }
}

// A board from an old link that needs harder steps can still be solved.
test('hints still solve an old, harder board @logic', () => {
  const cfg = loadGame('sukrokuro');
  const p = cfg.decode({ S: 6, g: '...#...#....#.......#.......#......#', dots: '000022003000010012320300012000001000', sums: '15:12,40:8' });
  const s = cfg.newState(p);
  for (let n = 0; n < 36 && !cfg.check(p, s); n++) cfg.applyHint(p, s, cfg.hints(p, s)[0]);
  expect(cfg.check(p, s)).toBe(true);
});
