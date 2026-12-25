// Sukrokuro with diagonal sums: the rules text always fits the board.

const { test, expect } = require('@playwright/test');
const path = require('node:path');
const { root, loadGame, clone, HONEST } = require('../lib/games');

const url = `file://${path.join(root, 'sukrokuro', 'index.html')}`;
const DIAGONAL = 'on the diagonal that starts at this corner', STRAIGHT = 'to its right';

async function expectRules(page, box, yes, no) {
  await expect(page.locator(`${box} .game-rules`)).toContainText(yes);
  await expect(page.locator(`${box} .game-rules`)).not.toContainText(no);
}

test('the rules follow the switch and the board @ui', async ({ page }) => {
  // Setup screen.
  await page.goto(url);
  await expectRules(page, '#menu-screen', STRAIGHT, DIAGONAL);
  await page.check('#opt-diag');
  await expectRules(page, '#menu-screen', DIAGONAL, STRAIGHT);
  await expect(page.locator('#menu-example .has-diag')).not.toHaveCount(0);
  await expect(page.locator('#menu-example .has-clue:not(.has-diag)')).toHaveCount(0);

  // Playing: the popup and the note above the board.
  await page.click('#play-btn');
  await expect(page.locator('#board-wrap .has-diag')).not.toHaveCount(0);
  await expect(page.locator('#rule-notes')).toContainText('Sums run diagonally');
  await page.click('#btn-topbar-info');
  await expectRules(page, '#modal-info', DIAGONAL, STRAIGHT);
  await expect(page.locator('#info-example .has-diag')).not.toHaveCount(0);
});

test('a shared board brings its own rules @ui', async ({ page }) => {
  const cfg = loadGame('sukrokuro');
  const link = (opts) => {
    const d = cfg.encode(cfg.generate(5, opts));
    return `${url}?game-id=${Buffer.from(JSON.stringify({ v: 1, g: 'sukrokuro', d })).toString('base64url')}`;
  };
  // The switch is off, the board has diagonal sums.
  await page.goto(link({ diag: true }));
  await page.click('#btn-topbar-info');
  await expectRules(page, '#modal-info', DIAGONAL, STRAIGHT);
  // And a board with the usual sums.
  await page.goto(link({}));
  await page.click('#btn-topbar-info');
  await expectRules(page, '#modal-info', STRAIGHT, DIAGONAL);
});

// New boards of every size, solved step by step from what the player sees.
for (const size of [5, 6, 7, 8]) {
  test(`a person can deduce every step, size ${size} @logic`, () => {
    const cfg = loadGame('sukrokuro');
    let sumSteps = 0;
    for (let i = 0; i < 5; i++) {
      const p = cfg.decode(clone(cfg.encode(cfg.generate(size, { diag: true })))), s = cfg.newState(p);
      for (let n = 0; n < size * size && !cfg.check(p, s); n++) {
        const [h] = cfg.hints(p, s);
        // No reveal, no value tried out, only the deciding line.
        expect(h.reason).not.toMatch(HONEST);
        expect(h.reason).not.toContain('Suppose');
        if (/The sum \d+ diagonally/.test(h.reason)) sumSteps++;
        cfg.applyHint(p, s, h);
      }
      expect(cfg.check(p, s), 'solved').toBe(true);
    }
    // On small boards the dots can be enough.
    if (size >= 7) expect(sumSteps, 'steps that use a diagonal sum').toBeGreaterThan(0);
  });
}
