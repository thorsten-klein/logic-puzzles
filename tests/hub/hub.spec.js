// Tests for the main page (all puzzles): search, tags, sort, views, the
// random button and the shaking logo.

const { test, expect } = require('@playwright/test');
const path = require('node:path');
const { root } = require('../lib/games');
const { collect } = require('../lib/coverage');
const { inOrder } = require('../lib/steps');

const url = 'file://' + path.join(root, 'index.html');

async function steps(page) {
  await page.goto(url);
  const cards = page.locator('#game-grid .game-card');
  const all = await cards.count();
  expect(all).toBeGreaterThan(200);

  // "Scroll down" badge: until the first game is fully in sight. A click
  // scrolls to the games. A tall window shows a game at once: no badge.
  await expect(page.locator('#scroll-hint')).toBeVisible();
  await page.click('#scroll-hint');
  await expect(page.locator('#scroll-hint')).toBeHidden();
  // The first game ends up just below the top bar, not under it.
  await page.waitForFunction(() => Math.abs(document.getElementById('game-grid').getBoundingClientRect().top - 64) < 3);
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(page.locator('#scroll-hint')).toBeVisible();
  const size = page.viewportSize();
  await page.setViewportSize({ width: size.width, height: 1600 });
  await expect(page.locator('#scroll-hint')).toBeHidden();
  await page.setViewportSize(size);

  // Views: Details is the default, then Icons and List.
  await expect(page.locator('[data-view="details"]')).toHaveAttribute('aria-pressed', 'true');
  await inOrder(['icons', 'list', 'details'], async (v) => {
    await page.click(`[data-view="${v}"]`);
    await expect(page.locator(`[data-view="${v}"]`)).toHaveAttribute('aria-pressed', 'true');
  });

  // Search narrows the list and says how many match.
  await page.fill('#game-search', 'masyu');
  await expect(page.locator('#hub-stats')).toContainText('match');
  expect(await cards.count()).toBeLessThan(all);
  await page.fill('#game-search', 'no such puzzle xyz');
  await expect(page.locator('.hub-empty')).toBeVisible();
  await page.fill('#game-search', '');

  // Tags: pick one, pick it again to drop it, then "All".
  const chip = page.locator('#tag-filter .chip[data-tag]:not([data-tag=""])').first();
  await chip.click();
  expect(await cards.count()).toBeLessThan(all);
  await page.locator('#tag-filter .chip[data-tag]:not([data-tag=""])').first().click();
  await page.locator('#tag-filter .chip[data-tag]:not([data-tag=""])').nth(1).click();
  await page.locator('#tag-filter .chip[data-tag=""]').click();
  await page.locator('#tag-filter').click({ position: { x: 1, y: 1 } });
  expect(await cards.count()).toBe(all);

  // Sort orders.
  await inOrder(['name-desc', 'playable', 'original', 'name'], (v) => page.selectOption('#game-sort', v));
  // Last played: newest first; never played games last.
  await page.evaluate(() => localStorage.setItem('logic-puzzles:last-played', JSON.stringify({ masyu: 2, nurikabe: 1 })));
  const firstTwo = () => cards.evaluateAll((els) => els.slice(0, 2).map((a) => a.getAttribute('href')));
  await page.selectOption('#game-sort', 'last');
  expect(await firstTwo()).toEqual(['masyu/index.html', 'nurikabe/index.html']);
  await page.selectOption('#game-sort', 'name');
  await page.evaluate(() => localStorage.setItem('logic-puzzles:last-played', '[]'));
  await page.selectOption('#game-sort', 'last');
  await page.selectOption('#game-sort', 'name');
  await page.evaluate(() => localStorage.setItem('logic-puzzles:last-played', '{broken'));
  await page.selectOption('#game-sort', 'last');
  await page.evaluate(() => localStorage.removeItem('logic-puzzles:last-played'));
  await page.selectOption('#game-sort', 'name');

  // The logo shakes now and then.
  await page.waitForFunction(() => document.querySelector('.hero-logo').classList.contains('is-shaking'), null, { timeout: 8000 });
  await page.waitForFunction(() => !document.querySelector('.hero-logo').classList.contains('is-shaking'), null, { timeout: 4000 });

  // Settings are kept after a reload.
  await page.click('[data-view="list"]');
  await page.reload();
  await expect(page.locator('[data-view="list"]')).toHaveAttribute('aria-pressed', 'true');
  await page.click('[data-view="details"]');

  // "My recent games": empty, then a broken list, then a played game.
  await page.click('#history-btn');
  await expect(page.locator('#history-empty')).toBeVisible();
  await page.click('#btn-history-close');
  await page.evaluate(() => localStorage.setItem('logic-puzzles:history', '{broken'));
  await page.click('#history-btn');
  await expect(page.locator('#history-empty')).toBeVisible();
  await page.locator('#modal-history').click({ position: { x: 2, y: 2 } });
  await expect(page.locator('#modal-history')).toBeHidden();
  await recentGames(page);

  // "Clear saved data": clear one kind, then all; "Full reload of the page".
  await page.evaluate(() => { localStorage.setItem('logic-puzzles:favourites', '["masyu"]'); localStorage.setItem('zoomstep:masyu', '2'); });
  await page.click('#clear-btn');
  await page.locator('#modal-clear').click({ position: { x: 2, y: 2 } });
  await page.click('#clear-btn');
  await page.click('#btn-clear-cancel');
  await page.click('#clear-btn');
  await page.locator('#clear-list input[value="favs"]').check();
  await Promise.all([page.waitForEvent('load'), page.click('#btn-clear-selected')]);
  expect(await page.evaluate(() => localStorage.getItem('logic-puzzles:favourites'))).toBeNull();
  await page.click('#clear-btn');
  await Promise.all([page.waitForEvent('load'), page.click('#btn-clear-all')]);
  expect(await page.evaluate(() => localStorage.getItem('zoomstep:masyu'))).toBeNull();
  await page.click('#clear-btn');
  await Promise.all([page.waitForEvent('load', { timeout: 60000 }), page.click('#btn-clear-files')]);

  // "Play random puzzle" opens a playable game.
  await page.click('#random-btn');
  await page.waitForURL(/\/[a-z0-9-]+\/index\.html/);
  // The game starts a board at once, without its setup screen.
  await page.waitForSelector("#board-wrap > *", { timeout: 30000 });
  await expect(page.locator("#menu-screen")).toBeHidden();
  expect(page.url()).not.toContain("start=");
  expect(page.url()).not.toBe(url);
}

// Plays a Nurikabe board (one wrong Submit, then solved and submitted),
// then checks its row in "My recent games": preview, tick, share, open.
async function recentGames(page) {
  const game = 'file://' + path.join(root, 'nurikabe', 'index.html');
  await page.goto(game);
  await page.click('#play-btn');
  await page.waitForSelector('#board-wrap > *');
  await page.click('#submit-btn');
  await page.click('#modal-continue');
  await page.evaluate(() => {
    const { st, cfg } = window.__puzzleTest;
    for (let i = 0; i < 3000 && !cfg.check(st.puzzle, st.state); i++) cfg.applyHint(st.puzzle, st.state, cfg.hints(st.puzzle, st.state)[0]);
  });
  await page.click('#submit-btn');
  await expect(page.locator('#modal-close')).toHaveText('Exit');
  await page.click('#modal-continue');
  await page.goto(url);
  await page.click('#history-btn');
  const item = page.locator('.history-item');
  await expect(item).toHaveCount(1);
  await expect(item.locator('.history-tick')).toHaveCount(1);
  await expect(item.locator('.history-state')).toHaveText('Solved');
  await page.frameLocator('.history-preview iframe').locator('body > *').first().waitFor();
  // Share: copy the link; no clipboard (link shown); the share sheet.
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
  await item.locator('.history-share').click();
  await expect(page.locator('#history-status')).toContainText('copied');
  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { value: { writeText: () => Promise.reject(new Error('no')) }, configurable: true }));
  await item.locator('.history-share').click();
  await expect(page.locator('#history-status')).toContainText('Copy this link');
  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { value: undefined, configurable: true }));
  await page.locator('#history-status').evaluate((el) => { el.textContent = ''; });
  await item.locator('.history-share').click();
  await expect(page.locator('#history-status')).toContainText('Copy this link');
  await page.evaluate(() => { navigator.share = () => Promise.reject(new Error('closed')); });
  await item.locator('.history-share').click();
  // Open: the game with the solved board.
  await item.locator('.history-open').click();
  await page.waitForSelector('#board-wrap > *');
  expect(await page.evaluate(() => window.__puzzleTest.cfg.check(window.__puzzleTest.st.puzzle, window.__puzzleTest.st.state))).toBe(true);
  await page.goto(url);
}

test('main page: search, tags, sort, views, random @ui @coverage', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  if (process.env.COVERAGE) await collect(page, 'hub', steps);
  else await steps(page);
  expect(errors).toEqual([]);
});
