// Dark mode keeps every game board as it is in light mode (boards stay
// light, like paper). Compares a picture of each board in both modes.

const { test, expect } = require('@playwright/test');
const path = require('node:path');
const { root, playableGames } = require('../lib/games');

// Compares two pictures: the strongest change of a pixel, and the share of
// pixels that changed.
function difference(page, a, b) {
  return page.evaluate(async (pictures) => {
    const [x, y] = await Promise.all(pictures.map(async (data) => {
      const img = new Image();
      img.src = `data:image/png;base64,${data}`;
      await img.decode();
      const canvas = new OffscreenCanvas(img.width, img.height), ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);
      return ctx.getImageData(0, 0, img.width, img.height);
    }));
    if (x.width !== y.width || x.height !== y.height) return { most: 255, share: 1 };
    let most = 0, changed = 0;
    for (let i = 0; i < x.data.length; i += 4) {
      const d = Math.max(...[0, 1, 2].map((c) => Math.abs(x.data[i + c] - y.data[i + c])));
      most = Math.max(most, d);
      if (d) changed++;
    }
    return { most, share: changed / (x.width * x.height) };
  }, [a.toString('base64'), b.toString('base64')]);
}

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
    // Wait until the page has finished drawing: two equal pictures in a row.
    let light = await shot('light');
    await expect.poll(async () => {
      const before = light;
      light = await shot('light');
      return light.equals(before);
    }, { message: 'the board stands still' }).toBe(true);
    const dark = await shot('dark');
    const { most, share } = await difference(page, light, dark);
    if (most) {
      await test.info().attach('light', { body: light, contentType: 'image/png' });
      await test.info().attach('dark', { body: dark, contentType: 'image/png' });
    }
    // Chrome may smooth the edge of a circle a bit differently each time.
    // Another colour changes more: stronger, or on more of the board.
    expect(most, 'the strongest change of a pixel (0 to 255)').toBeLessThan(80);
    expect(share, 'the share of changed pixels').toBeLessThan(0.003);
  });
}
