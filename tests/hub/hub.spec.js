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

  // The "All" button shows the number of games.
  const allCount = page.locator('#tag-filter .chip[data-tag=""] span');
  await expect(allCount).toHaveText(String(all));
  // Without a search or filter there is no match count.
  await expect(page.locator('#hub-stats')).toBeHidden();
  await expect(page.locator('#hub-stats')).toHaveText('');
  // Search narrows the list and says how many match.
  await page.fill('#game-search', 'masyu');
  await expect(page.locator('#hub-stats')).toContainText('match');
  await expect(allCount).toHaveText(String(await cards.count()));
  expect(await cards.count()).toBeLessThan(all);
  // Other names count too: "Tectonic" is Suguru.
  await page.fill('#game-search', 'tectonic');
  await expect(page.locator('#game-grid .game-card[href="suguru/index.html"]')).toBeVisible();
  await page.fill('#game-search', 'no such puzzle xyz');
  await expect(page.locator('.hub-empty')).toBeVisible();
  await page.fill('#game-search', '');
  await expect(page.locator('#hub-stats')).toBeHidden();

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
  await collections(page);

  // "Clear saved data" is in the settings: clear one kind, then all.
  await page.evaluate(() => { localStorage.setItem('logic-puzzles:favourites', '["masyu"]'); localStorage.setItem('zoomstep:masyu', '2'); });
  const openClear = async () => {
    await page.click('#settings-btn');
    await page.click('#clear-btn');
    await expect(page.locator('#modal-settings')).toBeHidden();
    await expect(page.locator('#modal-clear')).toBeVisible();
  };
  await openClear();
  await page.locator('#modal-clear').click({ position: { x: 2, y: 2 } });
  await openClear();
  await page.click('#btn-clear-cancel');
  await openClear();
  await page.locator('#clear-list input[value="favs"]').check();
  await Promise.all([page.waitForEvent('load'), page.click('#btn-clear-selected')]);
  expect(await page.evaluate(() => localStorage.getItem('logic-puzzles:favourites'))).toBeNull();
  await openClear();
  await Promise.all([page.waitForEvent('load'), page.click('#btn-clear-all')]);
  expect(await page.evaluate(() => localStorage.getItem('zoomstep:masyu'))).toBeNull();
  // "Full reload of the page" is in the settings too, not in the clear popup.
  await expect(page.locator('#modal-clear #reload-btn')).toHaveCount(0);
  await page.click('#settings-btn');
  await Promise.all([page.waitForEvent('load', { timeout: 60000 }), page.click('#reload-btn')]);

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

// "My collections": made in a game's share popup; then on the main page
// open, rename, download, import (with a broken file) and remove.
async function collections(page) {
  await page.click('#collections-btn');
  await expect(page.locator('#collections-empty')).toBeVisible();
  await page.click('#btn-collections-close');
  await page.goto('file://' + path.join(root, 'nurikabe', 'index.html') + '?start=new');
  await page.waitForSelector('#board-wrap > *');
  await page.click('#btn-topbar-share');
  await page.click('#btn-share-collect');
  await expect(page.locator('.collect-none')).toBeVisible();
  // "+ New collection": Cancel, a name in use (stays open), new names.
  await page.click('#btn-collect-new');
  await page.click('#btn-collect-new-cancel');
  await inOrder(['Weekend', 'weekend', 'Empty one'], async (name) => {
    if (!(await page.isVisible('#collect-name'))) await page.click('#btn-collect-new');
    await page.fill('#collect-name', name);
    await page.press('#collect-name', 'Enter');
  });
  await expect(page.locator('#collect-new-status')).toBeHidden();
  await page.locator('.collect-pick', { hasText: 'Weekend' }).click();
  await expect(page.locator('.collect-pick.added')).toHaveText(/Weekend/);
  await page.goto(url);
  await page.click('#collections-btn');
  const coll = page.locator('.coll').first();
  await expect(page.locator('.coll')).toHaveCount(2);
  await coll.locator('summary').click();
  await expect(coll.locator('.history-item')).toHaveCount(1);
  await page.locator('.coll').nth(1).locator('summary').click();
  await expect(page.locator('.coll-none')).toBeVisible();
  // Rename: a name in use, Escape, then a new name.
  await inOrder([['Empty one', 'Enter'], ['Nope', 'Escape'], ['Sunday', 'Enter']], async ([name, key]) => {
    await coll.locator('.coll-rename').click();
    await page.locator('.coll-name-input').click();
    await page.fill('.coll-name-input', name);
    await page.press('.coll-name-input', key);
  });
  await expect(page.locator('.coll-title b').first()).toHaveText('Sunday');
  await page.locator('.coll').nth(1).locator('.coll-rename').click();
  await page.locator('.coll-name-input').blur();  // leaving the field saves
  // Download, then import it back next to a broken file.
  const [file] = await Promise.all([page.waitForEvent('download'), coll.locator('.coll-download').click()]);
  const data = JSON.parse(require('node:fs').readFileSync(await file.path(), 'utf8'));
  expect(data.items).toHaveLength(1);
  await page.setInputFiles('#collections-file', [
    { name: 'mine.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify({ ...data, name: 'Imported' })) },
    { name: 'bad.json', mimeType: 'application/json', buffer: Buffer.from('nope') },
  ]);
  await expect(page.locator('#collections-status')).toContainText('not a collection file');
  await page.setInputFiles('#collections-file', [{ name: 'again.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(data)) }]);
  await expect(page.locator('.coll')).toHaveCount(3);
  // Take the one puzzle out of the imported collection.
  // (An import opens the collection.)
  const imported = page.locator('.coll', { hasText: 'Imported' });
  await imported.locator('.history-item .coll-remove').click();
  await expect(imported.locator('.history-item')).toHaveCount(0);
  await expect(imported.locator('.coll-title span')).toContainText('0 puzzles');
  // Remove: Cancel, then Remove.
  await coll.locator('summary .coll-remove').click();
  await page.click('#btn-coll-remove-cancel');
  await coll.locator('summary .coll-remove').click();
  await page.click('#btn-coll-remove');
  await expect(page.locator('.coll')).toHaveCount(2);
  await page.locator('#modal-collections').click({ position: { x: 2, y: 2 } });
  await expect(page.locator('#modal-collections')).toBeHidden();
}

test('main page: search, tags, sort, views, random @ui @coverage', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  if (process.env.COVERAGE) await collect(page, 'hub', steps);
  else await steps(page);
  expect(errors).toEqual([]);
});

// Dark mode: the button in the top bar switches it. The choice
// is kept, also for the game pages; "Clear saved data" can remove it.
test('main page: dark mode button @ui', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto(url);
  const theme = () => page.evaluate(() => document.documentElement.dataset.theme);
  const btn = page.locator('#theme-btn');
  // It sits right before the fullscreen button.
  expect(await page.evaluate(() => document.getElementById('theme-btn').nextElementSibling.id)).toBe('btn-topbar-fullscreen');
  expect(await theme()).toBe('light');
  await expect(btn).toHaveAttribute('aria-pressed', 'false');
  await btn.click();
  expect(await theme()).toBe('dark');
  await expect(btn).toHaveAttribute('aria-pressed', 'true');
  await expect(btn).toHaveAttribute('title', 'Light mode');
  // The page is dark; a game board stays light.
  const bg = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  expect(await bg()).toBe('rgb(22, 24, 28)');
  await page.reload();
  expect(await theme()).toBe('dark');
  // A game page has the button too, before the fullscreen button.
  await page.goto(url.replace('index.html', 'nurikabe/index.html'));
  expect(await theme()).toBe('dark');
  expect(await page.evaluate(() => document.getElementById('theme-btn').nextElementSibling.id)).toBe('btn-topbar-fullscreen');
  await page.click('#theme-btn');
  expect(await theme()).toBe('light');
  await page.click('#theme-btn');
  await page.goto(url);
  await btn.click();
  expect(await theme()).toBe('light');
  // Without a saved choice, the system setting counts.
  await page.evaluate(() => localStorage.removeItem('logic-puzzles:theme'));
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.reload();
  expect(await theme()).toBe('dark');
});

test('the fit button shows the whole board @ui', async ({ page }) => {
  await page.goto(url.replace('index.html', 'nurikabe/index.html'));
  await page.click('#play-btn');
  await expect(page.locator('#board-wrap > *').first()).toBeVisible({ timeout: 40000 });
  await page.click('#btn-zoom-fit');
  for (const size of [{ width: 1280, height: 900 }, { width: 800, height: 1280 }, { width: 844, height: 390 }]) {
    await page.setViewportSize(size);
    // Between the top bar and the footer.
    await expect.poll(() => page.evaluate(() => {
      const box = (s) => document.querySelector(s).getBoundingClientRect();
      const b = box('#board-wrap > *');
      return b.top >= box('#topbar').bottom && b.bottom <= box('#site-footer').top && b.right <= window.innerWidth;
    })).toBe(true);
  }
});

test('fullscreen: room above the top bar only on phones @ui', async ({ browser }) => {
  const cases = [
    { width: 390, height: 844, touch: true, pad: '25px' },
    { width: 844, height: 390, touch: true, pad: '25px' },
    { width: 800, height: 1280, touch: true, pad: '4px' },
    { width: 1280, height: 900, touch: false, pad: '4px' },
  ];
  for (const { width, height, touch, pad } of cases) {
    const context = await browser.newContext({ viewport: { width, height }, isMobile: touch, hasTouch: touch });
    const page = await context.newPage();
    await page.goto(url);
    await page.click('#btn-topbar-fullscreen');
    await expect.poll(() => page.evaluate(() => !!document.fullscreenElement)).toBe(true);
    await expect(page.locator('#topbar'), `${width}x${height}`).toHaveCSS('padding-top', pad);
    await context.close();
  }
});
