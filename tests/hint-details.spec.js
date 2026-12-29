// The "Detailed explanation" of a hint. Plays the first recorded boards of
// each game with hints alone and checks the long texts.

const { test, expect } = require('@playwright/test');
const fs = require('node:fs');
const path = require('node:path');
const { root, loadGame, clone } = require('./lib/games');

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

// The details of all hints of a recorded board.
function detailsOf(cfg, slug, file) {
  const text = fs.readFileSync(path.join(root, 'tests', 'human', slug, file), 'utf8');
  const q = cfg.decode(clone(JSON.parse(Buffer.from(/id: '([^']+)'/.exec(text)[1], 'base64url').toString()).d));
  const out = [];
  let s = cfg.newState(q);
  for (let i = 0; i < 1000 && !cfg.check(q, s); i++) {
    const h = cfg.hints(q, s)[0];
    if (h.details) out.push({ reason: h.reason, details: h.details });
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
        expect(details.split('\n').length, details).toBeLessThanOrEqual(24);
        // Both texts end with the same step: "So A1 is 2."
        const end = /So \S+ is [^\n]+\.$/.exec(reason)?.[0];
        if (end) expect(details.endsWith(end), `${reason}\n${details}`).toBe(true);
      }
    });
  }
}
