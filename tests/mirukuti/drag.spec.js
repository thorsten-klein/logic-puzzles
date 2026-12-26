// Mirukuti: the player draws the lines. A drag draws a straight line up
// to the next circle, a second drag erases it. A finished T turns brown.

const { test, expect } = require('@playwright/test');
const fs = require('node:fs');
const path = require('node:path');
const { root } = require('../lib/games');

// The first board of the human tests.
const file = fs.readFileSync(path.join(root, 'tests', 'human', 'mirukuti', 'board-01.spec.js'), 'utf8');
const url = `file://${path.join(root, 'mirukuti', 'index.html')}?game-id=${/id: '([^']+)'/.exec(file)[1]}`;

// The first T of the answer: its circles, joint and edges.
const firstT = (page) => page.evaluate(() => {
  const { puzzle } = window.__puzzleTest.st;
  const { black, joint, whites, bar, stem } = puzzle.opts.find((o) => o.edges.every((e) => puzzle.solution[e] === 1));
  return { black, joint, whites, bar, stem };
});
const lines = (page) => page.evaluate(() => [...window.__puzzleTest.st.state.entries()].filter(([, v]) => v === 1).map(([e]) => e));
const sorted = (a) => [...a].sort((x, y) => x - y);

// The middle of cell k on the screen.
const spot = (page, k) => page.evaluate((x) => {
  const { R, C } = window.__puzzleTest.st.puzzle;
  const b = document.querySelector('#board-wrap .mk-board').getBoundingClientRect();
  return { x: b.left + ((x % C + 0.5) * b.width) / C, y: b.top + ((Math.floor(x / C) + 0.5) * b.height) / R };
}, k);

async function mouseDrag(page, a, b) {
  await page.mouse.move(a.x, a.y);
  await page.mouse.down();
  await page.mouse.move(b.x, b.y, { steps: 6 });
  await page.mouse.up();
}

async function fingerDrag(page, a, b) {
  const cdp = await page.context().newCDPSession(page);
  const send = (type, touchPoints) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints });
  await send('touchStart', [a]);
  for (let i = 1; i <= 6; i++) await send('touchMove', [{ x: a.x + ((b.x - a.x) * i) / 6, y: a.y + ((b.y - a.y) * i) / 6 }]);
  await send('touchEnd', []);
}

for (const touch of [false, true]) {
  const how = touch ? 'finger' : 'mouse';
  test.describe(how, () => {
    test.use(touch ? { hasTouch: true, isMobile: true, viewport: { width: 390, height: 800 } } : {});

    test(`drag with the ${how} to draw a T, and to erase a line @ui`, async ({ page }) => {
      await page.goto(url);
      await page.locator('#board-wrap .mk-board').waitFor();
      const t = await firstT(page);
      const drag = async (a, b) => (touch ? fingerDrag : mouseDrag)(page, await spot(page, a), await spot(page, b));

      await drag(...t.whites);
      expect(await lines(page)).toEqual(sorted(t.bar));
      await expect(page.locator('#board-wrap .done')).toHaveCount(0);
      await drag(t.black, t.joint);
      expect(await lines(page)).toEqual(sorted([...t.bar, ...t.stem]));
      await expect(page.locator('#board-wrap .done')).toHaveCount(3);

      await drag(...t.whites);
      expect(await lines(page)).toEqual(sorted(t.stem));
      // On a phone, Undo is below the board.
      await page.locator('#btn-topbar-undo:visible, #undo-btn:visible').first().click();
      expect(await lines(page)).toEqual(sorted([...t.bar, ...t.stem]));
    });
  });
}
