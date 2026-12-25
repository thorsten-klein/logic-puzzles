// Settings popup: reload, the language (English or German), and that no text of
// the games is missing in German.

const { test, expect } = require('@playwright/test');
const fs = require('node:fs');
const path = require('node:path');
const { root, playableGames, loadGame } = require('../lib/games');

const url = 'file://' + path.join(root, 'index.html');
const game = (slug) => url.replace('index.html', `${slug}/index.html`);

test('every game has German texts @logic', () => {
  const read = (file, name) => new Function(`${fs.readFileSync(path.join(root, 'src', file), 'utf8')}; return ${name};`)(); // NOSONAR: the site's own files
  const texts = read('de.js', 'DE_TEXTS'), rules = read('de-rules.js', 'DE_RULES');
  const missing = [];
  for (const slug of playableGames()) {
    const cfg = loadGame(slug);
    if (!rules[slug]) missing.push(`${slug}: rules`);
    for (const text of [cfg.controls, cfg.size.label, ...(cfg.options || []).map((o) => o.label)]) {
      if (text && !texts[text]) missing.push(`${slug}: ${text}`);
    }
  }
  expect(missing).toEqual([]);
  // The same {names} on both sides.
  const names = (s) => (s.match(/\{\w+\}/g) || []).sort().join();
  expect(Object.entries(texts).filter(([en, de]) => names(en) !== names(de))).toEqual([]);
});

test('settings: pick the language by flag @ui', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(url);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await page.click('#settings-btn');
  await expect(page.locator('.lang-btn svg')).toHaveCount(2);
  await expect(page.locator('[data-lang="en"]')).toHaveAttribute('aria-pressed', 'true');
  await page.click('#btn-settings-close');
  await expect(page.locator('#modal-settings')).toBeHidden();
  await page.click('#settings-btn');
  await page.click('[data-lang="de"]');

  // Main page.
  await expect(page.locator('html')).toHaveAttribute('lang', 'de');
  await expect(page).toHaveTitle('Logikrätsel');
  await expect(page.locator('#random-btn')).toHaveText('Zufälliges Rätsel spielen');
  await expect(page.locator('.game-card[href="kakuro/index.html"] p')).toContainText('Fülle die weißen Felder');
  await page.fill('#game-search', 'Schlange');
  await expect(page.locator('.game-card[href="snake/index.html"]')).toBeVisible();

  // Game page, back to English in the middle of a game: the board stays.
  await page.goto(game('nurikabe'));
  await expect(page.locator('#menu-screen .rules')).toContainText('Schwärze das Meer.');
  await page.click('#play-btn');
  await expect(page.locator('#submit-btn')).toHaveText('Prüfen', { timeout: 40000 });
  await page.locator('#board-wrap .cell').first().waitFor({ timeout: 40000 });
  await page.click('#submit-btn');
  await expect(page.locator('#modal-title')).toContainText('Noch nicht gelöst');
  await page.click('#modal-continue');
  const id = () => page.evaluate(() => JSON.parse(localStorage.getItem('nurikabe.savedGame')).id);
  const before = await id();
  await page.click('#settings-btn');
  await page.click('[data-lang="en"]');
  await expect(page.locator('#submit-btn')).toHaveText('Submit');
  await expect(page.locator('#game-screen')).toBeVisible();
  expect(await id()).toBe(before);
  expect(errors).toEqual([]);
});

test('settings: reload the page, the board stays @ui', async ({ page }) => {
  await page.goto(url);
  await page.click('#settings-btn');
  await Promise.all([page.waitForEvent('load'), page.click('#reload-btn')]);
  await expect(page.locator('#modal-settings')).toBeHidden();
  await page.goto(game('nurikabe'));
  await page.click('#play-btn');
  await page.locator('#board-wrap .cell').first().waitFor({ timeout: 40000 });
  const id = () => page.evaluate(() => JSON.parse(localStorage.getItem('nurikabe.savedGame')).id);
  const before = await id();
  await page.click('#settings-btn');
  await expect(page.locator('#reload-btn')).toHaveText('Reload page');
  await Promise.all([page.waitForEvent('load'), page.click('#reload-btn')]);
  await expect(page.locator('#game-screen')).toBeVisible();
  expect(await id()).toBe(before);
});

test('settings: reload without a connection keeps the page @ui', async ({ page }) => {
  // The site from a web address, answered with the local files.
  let online = true;
  await page.route('http://site.test/**', (route) => (online
    ? route.fulfill({ path: path.join(root, new URL(route.request().url()).pathname) }) : route.abort()));
  await page.goto('http://site.test/index.html');
  online = false;
  await page.click('#settings-btn');
  await page.click('#reload-btn');
  await expect(page.locator('#reload-status')).toContainText('No connection');
  await expect(page.locator('.game-card').first()).toBeAttached();
  online = true;
  await Promise.all([page.waitForEvent('load'), page.click('#reload-btn')]);
  await expect(page.locator('#modal-settings')).toBeHidden();
  await expect(page.locator('.game-card').first()).toBeVisible();
});

test('the top bar fits on phones @ui', async ({ page }) => {
  await page.goto(game('nurikabe'));
  await page.click('#play-btn');
  await page.locator('#board-wrap .cell').first().waitFor({ timeout: 40000 });
  for (const lang of ['en', 'de']) {
    await page.evaluate((l) => localStorage.setItem('logic-puzzles:lang', l), lang);
    for (const width of [320, 360, 390, 600, 800]) {
      await page.setViewportSize({ width, height: 740 });
      await page.reload();
      const out = await page.evaluate(() => {
        const left = document.querySelector('#topbar-left .brand').getBoundingClientRect();
        const buttons = [...document.querySelectorAll('#topbar-actions .topbar-btn')].map((b) => b.getBoundingClientRect()).filter((r) => r.width);
        return { wide: document.documentElement.scrollWidth - window.innerWidth, over: left.right - Math.min(...buttons.map((r) => r.left)), right: Math.max(...buttons.map((r) => r.right)) - window.innerWidth };
      });
      for (const [k, v] of Object.entries(out)) expect(v, `${lang} ${width}px: ${k}`).toBeLessThanOrEqual(0);
    }
  }
});
