// Makes the pictures of the main page cards: thumbs/<slug>-example.webp
// and thumbs/<slug>-solution.webp. They show the example board of the
// game menu and its solution, without titles (the card shows them), on a
// clear background (so they fit the light and the dark page).
//
// node tests/make-thumbs.js            all playable games
// node tests/make-thumbs.js <slugs>    only these games

const { chromium } = require('@playwright/test');
const fs = require('node:fs');
const path = require('node:path');
const { root, playableGames } = require('./lib/games');

// Saves one board as a WebP picture with a clear background.
async function save(page, el, file) {
  const png = await el.screenshot({ omitBackground: true });
  // The browser turns the picture into WebP (it keeps the clear parts).
  const webp = await page.evaluate(async (data) => {
    const img = new Image();
    img.src = `data:image/png;base64,${data}`;
    await img.decode();
    const canvas = document.createElement('canvas');
    canvas.width = img.width;
    canvas.height = img.height;
    canvas.getContext('2d').drawImage(img, 0, 0);
    return canvas.toDataURL('image/webp', 0.9).split(',')[1];
  }, png.toString('base64'));
  fs.writeFileSync(file, Buffer.from(webp, 'base64'));
}

async function thumb(page, slug) {
  await page.goto('file://' + path.join(root, slug, 'index.html'));
  const boards = page.locator('#menu-example .info-zoom');
  await boards.nth(1).waitFor({ timeout: 30000 });
  // Light colours and no background around the boards.
  await page.evaluate(() => {
    document.documentElement.dataset.theme = 'light';
    for (let el = document.getElementById('menu-example'); el; el = el.parentElement) el.style.background = 'transparent';
  });
  await save(page, boards.nth(0), path.join(root, 'thumbs', `${slug}-example.webp`));
  await save(page, boards.nth(1), path.join(root, 'thumbs', `${slug}-solution.webp`));
}

async function main() {
  const want = process.argv.slice(2);
  const slugs = want.length ? want : playableGames();
  const browser = await chromium.launch({ channel: 'chrome' });
  // Sharper pictures: the cards show them at about 460 px wide.
  const page = await browser.newPage({ viewport: { width: 900, height: 900 }, deviceScaleFactor: 1.4 });
  // A light page, whatever the system setting.
  await page.emulateMedia({ colorScheme: 'light' });
  let failed = 0;
  for (const slug of slugs) {
    try {
      await thumb(page, slug);
    } catch (e) {
      failed++;
      console.log(`${slug}: ${e.message.split('\n')[0]}`);
    }
  }
  await browser.close();
  console.log(`${slugs.length - failed} of ${slugs.length} pictures made`);
  process.exitCode = failed ? 1 : 0;
}

main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
