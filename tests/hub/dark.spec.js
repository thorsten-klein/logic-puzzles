// Dark mode keeps every game board as it is in light mode (boards stay
// light, like paper). Compares a picture of each board in both modes.

const { test, expect } = require('@playwright/test');
const path = require('node:path');
const { root, playableGames } = require('../lib/games');

for (const slug of playableGames()) {
  test(`${slug}: board looks the same in dark mode @ui`, async ({ page }) => {
    await page.goto('file://' + path.join(root, slug, 'index.html'));
    await page.click('#play-btn');
    const board = page.locator('#board-wrap > *').first();
    await board.waitFor({ timeout: 40000 });
    // The same plain page around the board in both modes.
    await page.addStyleTag({ content: 'html, body, body * :has(#board-wrap), #board-wrap { background: #808080 !important; }' });
    const shot = async (theme) => {
      await page.evaluate((t) => { document.documentElement.dataset.theme = t; }, theme);
      return board.screenshot();
    };
    const light = await shot('light');
    expect((await shot('dark')).equals(light), 'the board is the same in dark mode').toBe(true);
  });
}
