// A player who has to shade a cell, or leave it empty, clicks that cell.
// This must work in every game, also where the board is made of lines or
// walls.

const { test, expect } = require('@playwright/test');
const fs = require('node:fs');
const path = require('node:path');
const { root, playableGames, loadGame } = require('./lib/games');

const GAMES = ['koburin', 'yajilin', 'santoitchi', 'tren', 'sukima', 'furisuri', 'mubunanba', 'neibadomino', 'kapetto'];
const DARK = '#board-wrap :is(.kb-black, .yj-black, .pt-out)';

test('games with shading say how to click a cell @logic', () => {
  const missing = playableGames().filter((slug) => {
    const { rules, controls } = loadGame(slug);
    const shades = /\b(shade|blacken)\b|on the loop or black/i.test(rules) || GAMES.includes(slug);
    return shades && !/^(Click|Pick .*: click) an? (cell|arrow)\b/.test(controls);
  });
  expect(missing).toEqual([]);
});

// The first board of the human tests.
function boardUrl(slug) {
  const file = fs.readFileSync(path.join(root, 'tests', 'human', slug, 'board-01.spec.js'), 'utf8');
  return `file://${path.join(root, slug, 'index.html')}?game-id=${/id: '([^']+)'/.exec(file)[1]}`;
}

for (const touch of [false, true]) {
  const how = touch ? 'tap' : 'click';
  test.describe(how, () => {
    test.use(touch ? { hasTouch: true, isMobile: true, viewport: { width: 390, height: 800 } } : {});

    for (const slug of GAMES) {
      test(`${slug}: ${how} a cell to shade it, again to clear it @ui`, async ({ page }) => {
        await page.goto(boardUrl(slug));
        const cell = page.locator('#board-wrap :is(.lp-cell, .gx-tap)').first();
        const press = () => (touch ? cell.tap() : cell.click());
        await expect(cell).toBeVisible();
        const before = await page.locator(DARK).count();
        await press();
        await expect.poll(() => page.locator(DARK).count()).toBeGreaterThan(before);
        const shaded = await page.locator(DARK).count();
        await press();
        await expect.poll(() => page.locator(DARK).count()).toBeLessThan(shaded);

        // The other button: now only the gaps between cells react.
        await expect(page.locator('#mode-shade')).toHaveAttribute('aria-pressed', 'true');
        await page.click('#mode-line');
        await expect(page.locator('#mode-line')).toHaveAttribute('aria-pressed', 'true');
        await expect(page.locator('#mode-shade')).toHaveAttribute('aria-pressed', 'false');
        await expect(page.locator('#board-wrap :is(.lp-cell, .gx-tap)')).toHaveCount(0);
        await expect(page.locator('#board-wrap :is(.lp-hit, .gx-hit)')).not.toHaveCount(0);
      });
    }
  });
}
