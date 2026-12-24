// E-book readers: no animations. Browsers that ignore the fullscreen
// request: the button goes away.

const { test, expect } = require('@playwright/test');
const path = require('node:path');
const { root } = require('../lib/games');

const url = 'file://' + path.join(root, 'index.html');
const READER = 'Mozilla/5.0 (Linux) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36 PocketBook/635';

// Elements that move or would move on a change.
const moving = (page) => page.evaluate(() => [...document.querySelectorAll('body *')].filter((e) => {
  const s = getComputedStyle(e);
  return s.animationName !== 'none' || Number.parseFloat(s.transitionDuration) > 0;
}).length);

// Shown elements with a blurred shadow (sharp ones mark cells on boards).
// The browser gives a shadow as: colour x y blur.
const softShadows = (page) => page.evaluate(() => [...document.querySelectorAll('body *')].filter((e) => {
  const s = getComputedStyle(e);
  return e.getClientRects().length && (/\) \S+ \S+ [1-9]/.test(s.boxShadow) || s.filter.includes('drop-shadow'));
}).map((e) => e.id || e.className));

// Different pictures of the page within about 2 seconds (1 = nothing
// moves). This also sees animations inside images, like the logo.
const pictures = async (page) => {
  const seen = new Set();
  for (let i = 0; i < 6; i++) {
    seen.add((await page.screenshot({ animations: 'allow' })).toString('base64'));
    await page.waitForTimeout(300);
  }
  return seen.size;
};

test.describe('e-book reader', () => {
  test.use({ userAgent: READER });
  test('no animations @ui', async ({ page }) => {
    await page.goto(url);
    expect(await moving(page)).toBe(0);
    expect(await pictures(page), 'main page').toBe(1);
    expect(await softShadows(page)).toEqual([]);
    // No glow or shadow: right beside the bulb it looks like the page.
    const { x, y } = await page.locator('.hero-logo').boundingBox();
    const spot = (px, py) => page.screenshot({ clip: { x: px, y: py, width: 8, height: 24 } });
    expect((await spot(x + 24, y + 62)).equals(await spot(x - 150, y + 62)), 'no glow').toBe(true);
    await page.hover('.hero-logo');
    expect(await pictures(page), 'mouse on the logo').toBe(1);
    await page.goto(url.replace('index.html', 'kakuro/index.html'));
    expect(await moving(page)).toBe(0);
    expect(await pictures(page), 'game page').toBe(1);
    // The result popup: first the sad emoji, then the happy one.
    await page.click('#play-btn');
    await page.click('#submit-btn');
    const emoji = page.locator('#modal-title .title-emoji');
    await expect(emoji).toHaveClass(/sad/);
    expect(await softShadows(page)).toEqual([]);
    expect(await pictures(page), 'popup: not solved').toBe(1);
    await emoji.evaluate((e) => { e.className = 'title-emoji happy'; });
    expect(await pictures(page), 'popup: solved').toBe(1);
  });
});

test('other browsers keep the animations @ui', async ({ page }) => {
  await page.goto(url);
  expect(await moving(page)).toBeGreaterThan(0);
  expect(await pictures(page)).toBeGreaterThan(1);
  expect(await softShadows(page)).toContain('scroll-hint');
});

test('fullscreen button goes away when the browser ignores it @ui', async ({ page }) => {
  await page.addInitScript(() => {
    Element.prototype.requestFullscreen = () => new Promise(() => {});
  });
  await page.goto(url);
  const btn = page.locator('#btn-topbar-fullscreen');
  await btn.click();
  await expect(btn).toBeHidden();
  await page.reload();
  await expect(page.locator('#theme-btn')).toBeVisible();
  await expect(btn).toBeHidden();
});

test('fullscreen button stays when the browser answers @ui', async ({ page }) => {
  await page.goto(url);
  const btn = page.locator('#btn-topbar-fullscreen');
  await btn.click();
  await page.waitForTimeout(1800);
  await expect(btn).toBeVisible();
  await btn.click();
  await expect(btn).toHaveAttribute('title', 'Fullscreen');
  // A clear "no" is an answer too.
  await page.evaluate(() => { Element.prototype.requestFullscreen = () => Promise.reject(new TypeError('no')); });
  await btn.click();
  await page.waitForTimeout(1800);
  await expect(btn).toBeVisible();
});
