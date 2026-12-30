// The "Detailed explanation" of a hint. Plays the first recorded boards of
// each game with hints alone and checks the long texts.

const { test, expect } = require('@playwright/test');
const fs = require('node:fs');
const path = require('node:path');
const { root, playableGames, loadGame, clone } = require('./lib/games');

const GAMES = {
  'number grids (latin.js)': ['bricks', 'calcudoku', 'futoshiki', 'mathrax', 'renban', 'sign-in', 'skyscrapers'],
  'units (shell.js)': ['doppelblock', 'dosun-fuwari', 'factorism', 'hebi-ichigo', 'kabingurodo', 'kakuro', 'kapama', 'kin-kon-kan',
    'round-trip', 'shakashaka', 'slash-pack', 'summandum', 'tenner-grid', 'terra-x', 'tontonbeya'],
  'rooms (parts.js)': ['anraikumozaiku', 'araf', 'deddoanguru', 'firumatto', 'foseruzu', 'furisuri', 'heki', 'jemini', 'kapetto', 'knossos',
    'mubunanba', 'neibadomino', 'raneko', 'renkatsu', 'santoitchi', 'sashigane', 'sashikazune', 'snake-pit', 'square-jam', 'sukima',
    'tetoron', 'tetroid', 'tren', 'yokibunkatsu', 'yunikumaka'],
  'rectangles (rects.js)': ['kazoku', 'meadows', 'nawabari', 'rekuto', 'sashikaku', 'tatamibari', 'usotatami'],
  'pieces (pieces.js)': ['area-division', 'douieru', 'light-and-shadow', 'neighbours', 'yonmasu'],
};

const MAX_LINES = 26;
// Skyscrapers goes through every case.
const maxLines = (slug) => (slug === 'skyscrapers' ? 48 : MAX_LINES);

// The details of all hints of a recorded board. Each hint must have some.
function detailsOf(cfg, slug, file) {
  const text = fs.readFileSync(path.join(root, 'tests', 'human', slug, file), 'utf8');
  const q = cfg.decode(clone(JSON.parse(Buffer.from(/id: '([^']+)'/.exec(text)[1], 'base64url').toString()).d));
  const out = [];
  let s = cfg.newState(q);
  for (let i = 0; i < 1000 && !cfg.check(q, s); i++) {
    const h = cfg.hints(q, s)[0];
    expect(h.details, `details of: ${h.reason}`).toBeTruthy();
    out.push({ reason: h.reason, details: h.details });
    cfg.applyHint(q, s, h);
    s = cfg.loadState(q, clone(cfg.saveState(s)));
  }
  expect(cfg.check(q, s), 'the hints solve the board').toBe(true);
  return out;
}

for (const [kind, slugs] of Object.entries(GAMES)) {
  for (const slug of slugs) {
    test(`${slug}: details of the hints, ${kind} @logic`, () => {
      const cfg = loadGame(slug);
      const all = ['board-01.spec.js', 'board-02.spec.js', 'board-03.spec.js'].flatMap((f) => detailsOf(cfg, slug, f));
      expect(all.length, 'hints with details').toBeGreaterThan(0);
      for (const { reason, details } of all) {
        expect(details).not.toMatch(/undefined|null|NaN|\[object/);
        expect(details.split('\n').length, details).toBeLessThanOrEqual(maxLines(slug));
        // Both texts end with the same step: "So A1 is 2."
        const end = /So \S+ is [^\n]+\.$/.exec(reason)?.[0];
        if (end) expect(details.endsWith(end), `${reason}\n${details}`).toBe(true);
      }
    });
  }
}

// The hint with the fewest clues comes first. Its details go through all cases.
test('skyscrapers: one clue first, then a hint that needs two @logic', () => {
  const cfg = loadGame('skyscrapers');
  const q = cfg.decode({ n: 5, c: '30200000000030001025', g: '0000000000000000200000000' });
  const s = cfg.loadState(q, '0,0,0,0,0,0,0,0,0,5,0,0,0,0,0,0,0,0,0,0,5,4,3,2,1');
  const [first] = cfg.hints(q, s);
  expect(first).toMatchObject({ cells: [1], v: 5 });
  expect(first.reason).toContain('the view clue for row 3 (left 3)');
  expect(first.details.split('\n')).toEqual([
    'B3 is not 5 (row 3, left 3)',
    '- Suppose B3 is 5.',
    '- A3 is then 1, 2, 3 or 4.',
    '- From the left you see only A3 and the 5. That is 2 buildings.',
    '- The clue says 3. So B3 can not be 5.',
    '',
    'So B1 is 5.',
  ]);
  cfg.applyHint(q, s, first);
  const [h] = cfg.hints(q, s);
  expect(h.reason).toContain('column C (top 2) and row 3 (left 3)');
  expect(h.details.split('\n')).toEqual([
    'Step 1: C3 is not 4 (column C, top 2)',
    '- Suppose C3 is 4.',
    '- Rows 1 and 2 already have a 5. So the 5 of column C must be at C4.',
    '- C1 and C2 are then 1 and 2.',
    '- From the top you see C1, C3 and the 5. That is at least 3 buildings.',
    '- The clue says 2. So C3 can not be 4.',
    '- C3 is also not 3, because C5 is 3. So C3 is 1, 2 or 5.',
    '',
    'Step 2: B3 is not 1 (row 3, left 3)',
    '- Suppose B3 is 1.',
    '- Columns A and E already have a 5. So the 5 of row 3 is at C3 or D3.',
    '- 5 at C3: A3 is then 2, 3 or 4. A3 hides B3. You see only A3 and the 5. That is 2 buildings.',
    '- 5 at D3: C3 must be 2, as the 1 is used. A3 is then 3 or 4. A3 hides B3 and C3. You see only A3 and the 5. That is 2 buildings.',
    '- The clue says 3. So B3 can not be 1.',
    '',
    'B3 is also not 2, 4 or 5, because B4 is 2, B5 is 4 and B1 is 5.',
    'So B3 is 3.',
  ]);
});

// Every hint of every game has a long text.
for (const slug of playableGames()) {
  test(`${slug}: every hint has details @logic`, () => {
    for (const { reason, details } of detailsOf(loadGame(slug), slug, 'board-01.spec.js')) {
      expect(details, reason).not.toMatch(/undefined|null|NaN|\[object/);
      expect(details.split('\n').length, details).toBeLessThanOrEqual(maxLines(slug));
    }
  });
}
