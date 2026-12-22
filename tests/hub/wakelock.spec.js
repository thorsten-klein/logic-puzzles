// The screen stays on while a page is shown (Screen Wake Lock).
// A fake wakeLock counts the requests, so the test works in any browser.

const { test, expect } = require('@playwright/test');
const path = require('node:path');
const { root } = require('../lib/games');

// Fake lock. window.hide() acts like the page going to the background:
// the browser drops the lock and the page is hidden.
const fakeLock = () => {
  window.locks = [];
  window.lockFails = 0;
  let state = 'visible';
  Object.defineProperty(document, 'visibilityState', { get: () => state });
  Object.defineProperty(navigator, 'wakeLock', {
    value: {
      request: async (type) => {
        if (window.lockFails > 0) { window.lockFails--; throw new Error('NotAllowedError'); }
        const lock = { type, released: false };
        window.locks.push(lock);
        return lock;
      },
    },
  });
  window.hide = () => {
    state = 'hidden';
    for (const l of window.locks) l.released = true;
    document.dispatchEvent(new Event('visibilitychange'));
  };
  window.show = () => { state = 'visible'; document.dispatchEvent(new Event('visibilitychange')); };
};

const held = (page) => page.evaluate(() => window.locks.filter((l) => !l.released).map((l) => l.type));

for (const page of ['index.html', 'slitherlink/index.html']) {
  test(`${page}: keeps the screen on @ui`, async ({ page: p }) => {
    await p.addInitScript(fakeLock);
    await p.goto('file://' + path.join(root, page));
    await expect.poll(() => held(p)).toEqual(['screen']);
    // Hidden: the lock is gone. Shown again: a new lock, only one.
    await p.evaluate(() => window.hide());
    expect(await held(p)).toEqual([]);
    await p.evaluate(() => window.show());
    await expect.poll(() => held(p)).toEqual(['screen']);
    expect(await p.evaluate(() => window.locks.length)).toBe(2);
  });
}

test('a tap takes the lock if the first try was refused @ui', async ({ page }) => {
  await page.addInitScript(fakeLock);
  await page.addInitScript(() => { window.lockFails = 1; });
  await page.goto('file://' + path.join(root, 'index.html'));
  await page.waitForLoadState('load');
  expect(await held(page)).toEqual([]);
  await page.mouse.click(5, 5);
  await expect.poll(() => held(page)).toEqual(['screen']);
  // More taps do not take more locks.
  await page.mouse.click(5, 5);
  expect(await page.evaluate(() => window.locks.length)).toBe(1);
});
