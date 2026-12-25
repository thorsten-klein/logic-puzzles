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

      // A cell with a line stays as it is.
      const [a, b] = [await cell(19).boundingBox(), await cell(24).boundingBox()];
      await page.mouse.click(a.x + a.width / 2, (a.y + b.y + b.height) / 2);
      await expect(page.locator('#board-wrap .lp-line')).toHaveCount(1);
      await press(24);
      await expect(page.locator('#board-wrap .lp-line')).toHaveCount(1);
      await expect(black).toHaveCount(1);

      // Numbered cells can not be shaded.
      await expect(page.locator('#board-wrap .lp-cell')).toHaveCount(await page.evaluate(() =>
        25 - document.querySelectorAll('#board-wrap .kb-clue').length));
      if (process.env.SHOT) await page.screenshot({ path: `${process.env.SHOT}-${touch}.png` });
    });
  });
}
