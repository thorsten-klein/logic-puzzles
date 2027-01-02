// Extra clues on the page: the level in the settings, the level of one
// game, and the Adapt popup.

const { test, expect } = require('@playwright/test');
const path = require('node:path');
const { root } = require('./lib/games');

const url = (slug) => 'file://' + path.join(root, slug, 'index.html');
const level = (page, box, n) => page.locator(`${box} [data-level="${n}"]`);
const extra = (page) => page.locator('#clues-val');
const puzzle = (page) => page.evaluate(() => {
  const { puzzle: p } = window.__puzzleTest.st;
  return { answer: Array.from(p.solution).join(), sum: Boolean(p.sum), clues: p.clues.filter(Boolean).length };
});

test.beforeEach(({ page }) => {
  page.errors = [];
  page.on('pageerror', (e) => page.errors.push(e.message));
});
test.afterEach(({ page }) => expect(page.errors).toEqual([]));

async function play(page) {
  await page.click('#play-btn');
  await expect(page.locator('#game-screen')).toBeVisible({ timeout: 60000 });
}

test('general level: five pictures, beginner first @ui', async ({ page }) => {
  await page.goto(url('skyscrapers'));
  await expect(extra(page)).toHaveText('+5');
  await page.click('#settings-btn');
  const pictures = page.locator('#modal-settings .level-btn img');
  await expect(pictures).toHaveCount(5);
  expect(await pictures.evaluateAll((list) => list.every((i) => i.complete && i.naturalWidth > 0))).toBe(true);
  await expect(level(page, '#modal-settings', 4)).toHaveAttribute('aria-pressed', 'true');
  await level(page, '#modal-settings', 0).click();
  await expect(level(page, '#modal-settings', 0)).toHaveAttribute('aria-pressed', 'true');
  await expect(extra(page)).toHaveText('+0');
  await page.reload();
  await expect(extra(page)).toHaveText('+0');
});

test('a game can have its own level, also after a reload @ui', async ({ page }) => {
  await page.goto(url('skyscrapers'));
  // All pictures are in one line, on phones too.
  const tops = () => page.locator('#game-level .level-btn').evaluateAll((list) => new Set(list.map((b) => Math.round(b.getBoundingClientRect().top))).size);
  expect(await tops()).toBe(1);
  const size = page.viewportSize();
  await page.setViewportSize({ width: 360, height: 740 });
  expect(await tops()).toBe(1);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await page.setViewportSize(size);
  await level(page, '#game-level', 0).click();
  await expect(extra(page)).toHaveText('+0');
  await page.reload();
  await expect(level(page, '#game-level', 0)).toHaveAttribute('aria-pressed', 'true');
  await expect(extra(page)).toHaveText('+0');
  // Other games keep the general level.
  await page.goto(url('futoshiki'));
  await expect(level(page, '#game-level', 4)).toHaveAttribute('aria-pressed', 'true');
  // The note is in the middle, and leads to the general settings.
  const middle = (sel) => page.locator(sel).evaluate((el) => { const r = el.getBoundingClientRect(); return (r.left + r.right) / 2; });
  expect(Math.abs(await middle('#game-level') - await page.evaluate(() => document.documentElement.clientWidth / 2))).toBeLessThan(3);
  const [left, right] = await page.locator('#game-level p').evaluate((p) => {
    const box = p.getBoundingClientRect(), kids = [...p.children].map((x) => x.getBoundingClientRect());
    return [Math.min(...kids.map((r) => r.left)) - box.left, box.right - Math.max(...kids.map((r) => r.right))];
  });
  expect(Math.abs(left - right)).toBeLessThan(3);
  await page.click('#level-settings-btn');
  await expect(page.locator('#modal-settings')).toBeVisible();
  // The general level again: the game follows the settings. Then the number by hand, and Reset.
  await page.goto(url('skyscrapers'));
  await level(page, '#game-level', 4).click();
  expect(await page.evaluate(() => window.__puzzleTest.st.level)).toBeNull();
  await expect(extra(page)).toHaveText('+5');
  await page.click('#clues-inc');
  await page.click('#clues-inc');
  await page.click('#clues-dec');
  await page.reload();
  await expect(extra(page)).toHaveText('+6');
  await page.click('#size-reset');
  await expect(extra(page)).toHaveText('+5');
});

test('Adapt changes the open puzzle only @ui', async ({ page }) => {
  await page.goto(url('skyscrapers'));
  await level(page, '#game-level', 0).click();
  await play(page);
  const before = await puzzle(page);
  await page.click('#btn-adapt');
  await expect(page.locator('#modal-adapt')).toBeVisible();
  await expect(page.locator('#size-inc')).toBeHidden();
  await expect(page.locator('#game-level')).toBeHidden();
  // Cancel changes nothing.
  await page.click('#clues-inc');
  await page.click('#btn-adapt-cancel');
  expect(await puzzle(page)).toEqual(before);
  // One more: the same puzzle with one more view clue.
  await page.click('#btn-adapt');
  await expect(extra(page)).toHaveText('+0');
  await page.click('#clues-inc');
  await page.click('#btn-adapt-start');
  await expect(page.locator('#modal-adapt')).toBeHidden();
  expect(await puzzle(page)).toEqual({ ...before, clues: before.clues + 1 });
  // It is still there after a reload, and can go away again.
  await page.reload();
  expect((await puzzle(page)).clues).toBe(before.clues + 1);
  await page.click('#btn-adapt');
  await expect(extra(page)).toHaveText('+1');
  await page.click('#clues-dec');
  await page.click('#btn-adapt-start');
  expect(await puzzle(page)).toEqual(before);
  // The way to the general settings.
  await page.click('#btn-adapt');
  await page.click('#btn-adapt-general');
  await expect(page.locator('#modal-settings')).toBeVisible();
});

test('Adapt switches a special rule in the same puzzle @ui', async ({ page }) => {
  await page.goto(url('skyscrapers'));
  await play(page);
  const before = await puzzle(page);
  await page.click('#btn-adapt');
  await expect(page.locator('#opt-sum')).toBeVisible();
  await page.setChecked('#opt-sum', true);
  await page.click('#btn-adapt-start');
  await expect(page.locator('#modal-adapt')).toBeHidden();
  const after = await puzzle(page);
  expect(after.sum).toBe(true);
  expect(after.answer).toBe(before.answer);
  await expect(page.locator('#rule-notes')).toBeVisible();
});
