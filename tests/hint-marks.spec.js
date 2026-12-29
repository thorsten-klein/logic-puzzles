// The hint popup marks its board: the hinted cell is green, the other
// cells and clues that the text names get a circle.

const { test, expect } = require('@playwright/test');
const fs = require('node:fs');
const path = require('node:path');
const { root } = require('./lib/games');

const GREEN = 'rgb(165, 214, 167)';

async function openHint(page, slug, id) {
  await page.goto(`file://${path.join(root, slug, 'index.html')}?game-id=${id}`);
  await page.click('#btn-topbar-hint');
  await expect(page.locator('#modal-hint')).toBeVisible();
}

test('skyscrapers: green cell, circles on named cells and clues @ui', async ({ page }) => {
  // Hint: D2 is 4. It names D1, D3, D5 and the clues of column D and row 3.
  const d = { n: 5, c: '00031200003000300200', g: '0000000003000000001020000' };
  const s = Array.from({ length: 25 }, (_, k) => (k === 4 || k === 15 ? 5 : 0)).join(',');
  await openHint(page, 'skyscrapers', Buffer.from(JSON.stringify({ v: 1, g: 'skyscrapers', d, s })).toString('base64url'));
  await expect(page.locator('#hint-reason')).toContainText('column D (top 3) and row 3 (right 2)');
  const hinted = page.locator('#hint-board .cell.hint');
  await expect(hinted).toHaveCount(1);
  await expect(hinted).toHaveCSS('background-color', GREEN);
  // Cells count with the clue border: 7 per row.
  const ringed = await page.locator('#hint-board :is(.cell, .clue):has(> .hint-ring)').evaluateAll((l) => l.map((el) => Number(el.dataset.k)));
  expect(ringed).toEqual([4, 11, 25, 27, 39]);
});

test('open details mark the cells they name, closed ones do not @ui', async ({ page }) => {
  const d = { n: 5, c: '00031200003000300200', g: '0000000003000000001020000' };
  const s = '3,0,0,2,5,1,0,0,4,0,4,0,0,5,0,5,0,0,0,0,0,0,0,3,0';
  const id = Buffer.from(JSON.stringify({ v: 1, g: 'skyscrapers', d, s })).toString('base64url');
  await openHint(page, 'skyscrapers', id);
  const more = page.locator('#hint-more'), text = page.locator('#hint-details');
  await expect(page.locator('#hint-reason')).toContainText('row 5 (left 3)');
  await expect(text).toBeHidden();
  await more.locator('summary').click();
  await expect(text).toContainText('With 1 at B5, row 5 is 2 1 5 3 4: from the left you see only 2 and 5.');
  await page.click('#btn-hint-close');

  // A hint whose details name one more cell than its text.
  await page.evaluate(() => {
    window.__puzzleTest.cfg.hints = () => [{ cells: [21], v: 4, reason: 'B5 is 4, see C5.', details: 'Look at D1.' }];
  });
  await page.click('#btn-topbar-hint');
  // Cells count with the clue border: 7 per row.
  const ringed = () => page.locator('#hint-board .cell:has(> .hint-ring)').evaluateAll((l) => l.map((el) => Number(el.dataset.k)));
  await expect(text).toBeHidden();
  expect(await ringed()).toEqual([38]);
  await more.locator('summary').click();
  await expect.poll(ringed).toEqual([11, 38]);
  await more.locator('summary').click();
  await expect.poll(ringed).toEqual([38]);
});

// Boards made of lines: one circle per named cell, on the board.
for (const slug of ['slitherlink', 'kanjo', 'mirukuti', 'galaxies', 'satogaeri']) {
  test(`${slug}: circles on the named cells @ui`, async ({ page }) => {
    const file = fs.readFileSync(path.join(root, 'tests', 'human', slug, 'board-01.spec.js'), 'utf8');
    await openHint(page, slug, /id: '([^']+)'/.exec(file)[1]);
    const names = new Set(await page.locator('#hint-reason .cell-ref').allTextContents());
    expect(names.size).toBeGreaterThan(0);
    await expect(page.locator('#hint-board circle.hint-ring')).toHaveCount(names.size);
    const inside = await page.locator('#hint-board svg:has(> .hint-ring)').evaluate((svg) => {
      const b = svg.getBoundingClientRect();
      return [...svg.querySelectorAll('.hint-ring')].every((c) => {
        const r = c.getBoundingClientRect();
        return r.left >= b.left && r.top >= b.top && r.right <= b.right && r.bottom <= b.bottom;
      });
    });
    expect(inside).toBe(true);
  });
}
