// Board size: by default the board is as big as possible with the Next
// button on the screen, without scrolling. The fit button makes the board as big as possible,
// still fully on the screen.

const { test, expect } = require('@playwright/test');
const path = require('node:path');
const { root, playableGames } = require('../lib/games');

const SIZES = [[1920, 1080], [1280, 900], [1280, 650], [800, 1280], [390, 844]];

// Free space (px) below the Next button and around the board.
const measure = (page) => page.evaluate(() => {
  const box = (s) => document.querySelector(s).getBoundingClientRect();
  const board = box('#board-wrap > *'), wrap = box('#board-wrap'), foot = box('#site-footer').top;
  // Part of an SVG board that is cut off: it must be as wide as it is drawn.
  const el = document.querySelector('#board-wrap > *');
  const drawn = Number.parseFloat(el.getAttribute('width')) * Number(document.getElementById('board-wrap').style.getPropertyValue('--board-zoom'));
  return {
    cut: el.matches('svg') && drawn ? drawn - board.width : 0,
    scroll: window.scrollY,
    next: foot - box('#btn-regen-similar').bottom,
    above: board.top - box('#topbar').bottom,
    below: foot - wrap.bottom,  // with the margin of the board
    width: board.width,
    side: wrap.width - board.width,
  };
});

for (const slug of playableGames()) {
  test(`${slug}: default and fit board size @ui`, async ({ page }) => {
    await page.goto('file://' + path.join(root, slug, 'index.html'));
    await page.click('#play-btn');
    await page.locator('#board-wrap > *').first().waitFor({ timeout: 40000 });
    const fit = page.locator('#btn-zoom-fit');
    for (const [width, height] of SIZES) {
      const at = `${width}x${height}`;
      await page.setViewportSize({ width, height });
      // Wait until the page has handled the new size.
      await page.waitForFunction(([w, h]) => window.innerWidth === w && window.innerHeight === h, [width, height]);
      await page.evaluate(() => new Promise((done) => { requestAnimationFrame(() => requestAnimationFrame(done)); }));
      await expect.poll(async () => (await measure(page)).next, `${at}: Next is on the screen`).toBeGreaterThanOrEqual(0);
      const d = await measure(page);
      expect(d.scroll).toBe(0);
      expect(d.cut, `${at}: default board not cut off`).toBeLessThanOrEqual(2);
      expect(d.side, `${at}: default board not too wide`).toBeGreaterThanOrEqual(-2);
      expect(Math.min(d.next, d.side), `${at}: default board fills the space`).toBeLessThanOrEqual(16);
      await fit.click();
      const m = await measure(page);
      expect(m.scroll).toBe(0);
      expect(m.cut, `${at}: board not cut off`).toBeLessThanOrEqual(2);
      expect(m.above, `${at}: board below the top bar`).toBeGreaterThanOrEqual(0);
      expect(m.below, `${at}: board above the footer`).toBeGreaterThanOrEqual(0);
      expect(m.side, `${at}: board not too wide`).toBeGreaterThanOrEqual(-2);
      // As big as possible: it fills the height or the width.
      expect(Math.min(m.below, width - 32 - m.width), `${at}: board fills the space`).toBeLessThanOrEqual(16);
      await fit.click();
    }
  });
}
