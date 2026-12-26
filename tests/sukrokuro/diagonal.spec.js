// Sukrokuro with diagonal sums: the rules text always fits the board.

const { test, expect } = require('@playwright/test');
const path = require('node:path');
const { root, loadGame } = require('../lib/games');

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
