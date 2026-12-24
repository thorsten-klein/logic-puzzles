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

test.describe('e-book reader', () => {
  test.use({ userAgent: READER });
  test('no animations @ui', async ({ page }) => {
    await page.goto(url);
    expect(await moving(page)).toBe(0);
    await page.goto(url.replace('index.html', 'kakuro/index.html'));
    expect(await moving(page)).toBe(0);
  });
});

test('other browsers keep the animations @ui', async ({ page }) => {
  await page.goto(url);
  expect(await moving(page)).toBeGreaterThan(0);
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
