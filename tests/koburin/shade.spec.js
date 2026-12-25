// Koburin: a click on a cell shades it, a second click clears it.

const { test, expect } = require('@playwright/test');
const path = require('node:path');
const { root } = require('../lib/games');

// 5x5: row 1 is "2.1..", row 2 is ".2...", row 3 is "10.1.", rows 4 and 5 are empty.
const ID = 'eyJ2IjoxLCJnIjoia29idXJpbiIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjIuMS4uLjIuLi4xMC4xLi4uLi4uLi4uLi4ifX0';

for (const touch of [false, true]) {
  test.describe(touch ? 'phone' : 'mouse', () => {
    test.use(touch ? { hasTouch: true, isMobile: true, viewport: { width: 390, height: 800 } } : {});

    test(`click a cell to shade it (${touch ? 'phone' : 'mouse'}) @ui`, async ({ page }) => {
      await page.goto(`file://${path.join(root, 'koburin', 'index.html')}?game-id=${ID}`);
      const black = page.locator('#board-wrap .kb-black'), cross = page.locator('#board-wrap .lp-cross');
      const cell = (k) => page.locator(`#board-wrap .lp-cell[data-k="${k}"]`);
      const press = (k) => (touch ? cell(k).tap() : cell(k).click());
      await expect(cell(18)).toBeVisible();

      // Shade and clear.
      await press(18);
      await expect(black).toHaveCount(1);
      await expect(cross).toHaveCount(4);
      await press(18);
      await expect(black).toHaveCount(0);
      await expect(cross).toHaveCount(0);

      // Clearing a cell keeps a shaded neighbour.
      await press(18);
      await press(17);
      await expect(black).toHaveCount(2);
      await press(17);
      await expect(black).toHaveCount(1);
      await expect(cross).toHaveCount(4);

      // Draw a line in the mode Loop. Shading a cell takes its line away.
      await page.click('#mode-line');
      const spot = await page.locator('#board-wrap .lp-hit').last().evaluate((e) => {
        e.scrollIntoView({ block: 'center' });
        const r = e.getBoundingClientRect();
        return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
      });
      await page.mouse.click(spot.x, spot.y);
      await expect(page.locator('#board-wrap .lp-line')).toHaveCount(1);
      await page.click('#mode-shade');
      await press(24);
      await expect(page.locator('#board-wrap .lp-line')).toHaveCount(0);
      await expect(black).toHaveCount(2);

      // Numbered cells can not be shaded.
      await expect(page.locator('#board-wrap .lp-cell')).toHaveCount(await page.evaluate(() =>
        25 - document.querySelectorAll('#board-wrap .kb-clue').length));
    });
  });
}
