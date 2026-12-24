// Every page (main page and all games) shows the logo as its tab icon.

const { test, expect } = require('@playwright/test');
const fs = require('node:fs');
const path = require('node:path');
const { root } = require('../lib/games');

const logo = path.join(root, 'img', 'logo.svg');
const pages = ['.', ...fs.readdirSync(root)]
  .map((dir) => path.join(root, dir, 'index.html'))
  .filter((file) => !file.includes('playwright-report') && fs.existsSync(file));

test('every page has the favicon @ui', () => {
  expect(pages.length).toBeGreaterThan(200);
  const missing = pages.filter((file) => {
    const href = /<link rel="icon" type="image\/svg\+xml" href="([^"]+)">/.exec(fs.readFileSync(file, 'utf8'))?.[1];
    return !href || path.resolve(path.dirname(file), href) !== logo;
  });
  expect(missing.map((file) => path.relative(root, file)), 'pages without the favicon').toEqual([]);
});

test('the favicon of a game page loads @ui', async ({ page }) => {
  await page.goto('file://' + path.join(root, 'kakuro', 'index.html'));
  await expect(page.locator('link[rel="icon"]')).toHaveCount(1);
  const width = await page.evaluate(async () => {
    const img = new Image();
    img.src = document.querySelector('link[rel="icon"]').href;
    await img.decode();
    return img.naturalWidth;
  });
  expect(width).toBeGreaterThan(0);
});
