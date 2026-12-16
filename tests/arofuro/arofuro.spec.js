// Tests for the look of the arrows in Arofuro: every arrow sits in the
// middle of its cell, and entered arrows differ in color from given ones.
//
// The position is also checked in WebKit (Safari, iPhone), which lays out
// sizes in percent differently from Chrome. Without WebKit these tests are
// skipped on your computer; install it with: npx playwright install webkit

const { test, expect, webkit } = require('@playwright/test');
const fs = require('node:fs');
const path = require('node:path');
const { root } = require('../lib/games');

// A fixed board with four given arrows (cells 8, 18, 21 and 23).
const BOARD = { v: 1, g: 'arofuro', d: { n: 5, g: '.2.4..c........3.........', v: '0000000040000000040003030' }, s: '0'.repeat(25) };
const GIVEN = 4, ENTERED = 4;
const url = 'file://' + path.join(root, 'arofuro', 'index.html') + '?game-id=' + encodeURIComponent(Buffer.from(JSON.stringify(BOARD)).toString('base64'));

const ACCENT = 'rgb(25, 118, 210)'; // --accent
const FG = 'rgb(34, 34, 34)'; // --fg

// Opens the board, enters some arrows (with hints) and opens one more hint.
async function openHint(page) {
  await page.goto(url);
  await expect(page.locator('#board-wrap .cell')).toHaveCount(25);
  for (let i = 0; i < ENTERED; i++) {
    await page.click('#btn-topbar-hint');
    await page.click('#btn-hint-apply');
  }
  await page.click('#btn-topbar-hint');
  await expect(page.locator('#hint-board .cell')).toHaveCount(25);
}

// Arrows of a board that are not centered in their cell or stick out of it.
const misplaced = (page, board) => page.locator(`${board} .cell:has(.pz-arrow)`).evaluateAll((cells) => cells.map((el) => {
  const c = el.getBoundingClientRect(), a = el.querySelector('svg').getBoundingClientRect();
  const dx = (a.x + a.width / 2 - c.x - c.width / 2) / c.width, dy = (a.y + a.height / 2 - c.y - c.height / 2) / c.height;
  const ok = Math.abs(dx) < 0.05 && Math.abs(dy) < 0.05 && a.width < c.width && a.height < c.height;
  return ok ? '' : `cell ${el.dataset.k}: off by ${dx.toFixed(2)}, ${dy.toFixed(2)} cells, size ${(a.width / c.width).toFixed(2)} × ${(a.height / c.height).toFixed(2)} cells`;
}).filter(Boolean));

// The hint board also shows the hinted arrow in its cell.
const shown = (board) => GIVEN + ENTERED + (board === '#hint-board' ? 1 : 0);

async function checkPositions(page) {
  await openHint(page);
  for (const board of ['#board-wrap', '#hint-board']) {
    await expect(page.locator(`${board} .pz-arrow`)).toHaveCount(shown(board));
    expect(await misplaced(page, board), `misplaced arrows in ${board}`).toEqual([]);
  }
}

test.describe('arofuro arrows', () => {
  test('arrows are centered in their cells @ui', async ({ page }) => {
    await checkPositions(page);
  });

  for (const viewport of [{ width: 900, height: 900 }, { width: 390, height: 800 }]) {
    test(`arrows are centered in their cells in WebKit, ${viewport.width} px wide @ui`, async () => {
      test.skip(!process.env.CI && !fs.existsSync(webkit.executablePath()), 'WebKit is not installed');
      // No channel: the config's one is for Chrome only.
      const browser = await webkit.launch({ channel: undefined });
      try {
        await checkPositions(await browser.newPage({ viewport }));
      } finally {
        await browser.close();
      }
    });
  }

  test('entered arrows are blue, given arrows are dark @ui', async ({ page }) => {
    await openHint(page);
    const colors = (sel) => page.locator(sel).evaluateAll((els) => els.map((el) => getComputedStyle(el.querySelector('svg')).fill));
    for (const board of ['#board-wrap', '#hint-board']) {
      expect(await colors(`${board} .cell.given`), `given arrows in ${board}`).toEqual(new Array(GIVEN).fill(FG));
      expect(await colors(`${board} .cell:not(.given):not(.hint):has(.pz-arrow)`), `entered arrows in ${board}`).toEqual(new Array(ENTERED).fill(ACCENT));
    }
    await expect(page.locator('#hint-board .cell.hint .pz-arrow')).toHaveCount(1);
  });
});
