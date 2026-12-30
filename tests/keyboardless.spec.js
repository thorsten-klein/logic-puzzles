// Keyboardless mode: a switch in the settings, on by default. A click on
// a number cell then opens a popup with the values the cell may have.
// The phone runs in tests/human use this popup in every game.

const { test, expect } = require('@playwright/test');
const path = require('node:path');
const { root } = require('./lib/games');

const url = (slug) => 'file://' + path.join(root, slug, 'index.html');
const cell = (page) => page.locator('#board-wrap .digit-input').first();

async function open(page, slug) {
  await page.goto(url(slug));
  await page.click('#play-btn');
  await cell(page).waitFor({ timeout: 40000 });
}

const flip = async (page) => {
  await page.click('#settings-btn');
  await page.click('#keyboardless-btn');
  await page.click('#btn-settings-close');
};

test('mouse: on by default, the switch turns it off @ui', async ({ page }) => {
  await open(page, 'skyscrapers');
  const sw = page.locator('#keyboardless-btn');
  await expect(sw).toHaveAttribute('aria-checked', 'true');
  await cell(page).click();
  await expect(cell(page)).toHaveAttribute('inputmode', 'none');
  // Only the numbers 1 to the board size.
  const n = await page.evaluate(() => Math.sqrt(document.querySelectorAll('#board-wrap .digit-input, #board-wrap .given').length));
  await expect(page.locator('#pick-values button')).toHaveText(Array.from({ length: n }, (_, i) => String(i + 1)));
  await expect(page.locator('#pick-clear')).toBeDisabled();
  await page.click('#pick-values button >> nth=1');
  await expect(page.locator('#modal-pick')).toBeHidden();
  await expect(cell(page)).toHaveValue('2');

  // The value is marked, and can be cleared.
  await cell(page).click();
  await expect(page.locator('#pick-values [aria-pressed="true"]')).toHaveText('2');
  await page.click('#pick-clear');
  await expect(cell(page)).toHaveValue('');

  // Off: typing. The choice is kept.
  await flip(page);
  await expect(sw).toHaveAttribute('aria-checked', 'false');
  await page.reload();
  await expect(sw).toHaveAttribute('aria-checked', 'false');
  await cell(page).waitFor({ timeout: 40000 });
  await cell(page).click();
  await expect(page.locator('#modal-pick')).toHaveCount(0);
  await expect(cell(page)).toHaveAttribute('inputmode', 'numeric');
  await page.keyboard.type('1');
  await expect(cell(page)).toHaveValue('1');

  // On again: the popup is back.
  await flip(page);
  await expect(sw).toHaveAttribute('aria-checked', 'true');
  await cell(page).click();
  await expect(page.locator('#modal-pick')).toBeVisible();
});

test.describe('phone', () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 800 } });

  test('on by default @ui', async ({ page }) => {
    await open(page, 'calcudoku');
    await expect(page.locator('#keyboardless-btn')).toHaveAttribute('aria-checked', 'true');
    await cell(page).tap();
    await expect(page.locator('#modal-pick')).toBeVisible();
    await page.locator('#pick-values button').first().tap();
    await expect(cell(page)).toHaveValue('1');
    // A tap on a number does not select its text.
    await cell(page).tap();
    await expect(page.locator('#modal-pick')).toBeVisible();
    await expect(cell(page)).not.toBeFocused();
    await expect(cell(page)).toHaveCSS('user-select', 'none');
    expect(await cell(page).evaluate((el) => el.selectionEnd - el.selectionStart)).toBe(0);
  });
});
