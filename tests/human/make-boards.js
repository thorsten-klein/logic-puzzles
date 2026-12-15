// Makes the fixed boards of the human play tests: COUNT boards per
// puzzle, spread over all sizes. Each board gets its own test file,
// tests/human/<slug>/board-NN.spec.js, with its game ID and every step
// of its solution: the hint text and the values the step sets.
//
//   node tests/human/make-boards.js                  puzzles without boards
//   node tests/human/make-boards.js masyu tapa       these puzzles: new boards
//   node tests/human/make-boards.js --keep masyu     same boards, steps made again
//                                                    (after hint texts changed)
//
// A game ID is what the Share popup shows: it opens with ?game-id=<id>.
//
// Every step must be a deduction. A new board whose hints reveal a step
// ("No simple step is left") is not taken; another one is tried.

const fs = require('node:fs');
const path = require('node:path');
const { loadGame, playableGames, clone, HONEST } = require('../lib/games');

const COUNT = 5;
const MAX_STEPS = 3000;
const TRIES = 20;

// The same text as the page's game ID (base64url of the JSON).
const gameId = (cfg, p) => Buffer.from(JSON.stringify({ v: 1, g: cfg.id, d: cfg.encode(p) })).toString('base64url');
const readId = (id) => JSON.parse(Buffer.from(id, 'base64url').toString()).d;

// Sizes from the smallest to the largest, COUNT in all.
const sizes = ({ min, max }) => Array.from({ length: COUNT }, (_, i) => min + Math.round((i * (max - min)) / (COUNT - 1)));

const dir = (slug) => path.join(__dirname, slug);
const boardFiles = (slug) => (fs.existsSync(dir(slug)) ? fs.readdirSync(dir(slug)).filter((f) => /^board-\d+\.spec\.js$/.test(f)).sort() : []);

// The state as a flat list (as tests/lib/human.js reads it), or null for
// a list of pieces.
function flat(p, s) {
  if (ArrayBuffer.isView(s) || (Array.isArray(s) && (!s.length || typeof s[0] !== 'object'))) return Array.from(s);
  if (Array.isArray(s)) return null;
  return Array.from({ length: p.R * p.C }, (_, k) => s[k] || 0);
}
const pieceKeys = (s) => s.map((x) => JSON.stringify(Array.from(x)));

// Solves the board with hints only. Each step: { hint, set: [[index,
// value], ...] } or, for pieces, { hint, add: [...], remove: [...] }.
function stepsOf(cfg, q) {
  let s = cfg.newState(q);
  const steps = [];
  for (let i = 0; i < MAX_STEPS && !cfg.check(q, s); i++) {
    const h = cfg.hints(q, s)[0];
    if (!h) throw new Error(`no hint at step ${i + 1}`);
    const t = cfg.loadState(q, clone(cfg.saveState(s)));
    cfg.applyHint(q, t, h);
    const a = flat(q, s), b = flat(q, t);
    if (a && b) {
      const changed = b.map((v, k) => (v === a[k] ? -1 : k)).filter((k) => k >= 0);
      // In the order the hint names its cells (word paths need it).
      const order = h.cells ? Array.from(h.cells).filter((k) => changed.includes(k)) : [];
      const rest = changed.filter((k) => !order.includes(k));
      steps.push({ hint: h.reason, set: [...order, ...rest].map((k) => [k, b[k]]) });
    } else {
      const before = new Set(pieceKeys(s)), after = new Set(pieceKeys(t));
      steps.push({ hint: h.reason, add: [...after].filter((x) => !before.has(x)).map((x) => JSON.parse(x)), remove: [...before].filter((x) => !after.has(x)).map((x) => JSON.parse(x)) });
    }
    s = cfg.loadState(q, clone(cfg.saveState(t)));
  }
  if (!cfg.check(q, s)) throw new Error('hints did not solve the board');
  return steps;
}

const js = (x) => JSON.stringify(x);

function specText(name, slug, nr, size, id, steps) {
  const two = String(nr).padStart(2, '0');
  const lines = steps.map((st, i) => {
    const what = st.set ? `set: ${js(st.set)}` : `add: ${js(st.add)}, remove: ${js(st.remove)}`;
    return `    // ${i + 1}\n    { hint: ${js(st.hint)},\n      ${what} },`;
  });
  return `// ${name}, board ${two} (size ${size}), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('${slug}', ${nr}, {
  size: ${size},
  id: '${id}',
  steps: [
${lines.join('\n')}
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
`;
}

// The boards of one puzzle: new ones, or (keep) the ones in the files.
function makeBoards(slug, keep) {
  const cfg = loadGame(slug);
  const old = keep ? boardFiles(slug).map((f) => {
    const text = fs.readFileSync(path.join(dir(slug), f), 'utf8');
    return { size: Number(/size: (\d+),/.exec(text)[1]), id: /id: '([^']+)'/.exec(text)[1] };
  }) : null;
  // The page solves the shared board again from its data.
  const stepsOfId = (id) => stepsOf(cfg, cfg.decode(clone(readId(id))));
  const reveals = (steps) => steps.filter((st) => HONEST.test(st.hint)).length;
  const boards = old ? old.map((b) => ({ ...b, steps: stepsOfId(b.id) })) : sizes(cfg.size).map((n) => {
    for (let t = 0; t < TRIES; t++) {
      const p = cfg.generate(n);
      if (!p) continue;
      const id = gameId(cfg, p);
      const steps = stepsOfId(id);
      if (!reveals(steps)) return { size: n, id, steps };
    }
    throw new Error(`${slug}: no board of size ${n} without reveals in ${TRIES} tries`);
  });
  const bad = boards.map((b) => reveals(b.steps)).reduce((a, x) => a + x, 0);
  if (bad) throw new Error(`${slug}: ${bad} steps are reveals`);
  const files = boards.map((b, i) => {
    const name = `board-${String(i + 1).padStart(2, '0')}.spec.js`;
    return [name, specText(cfg.name, slug, i + 1, b.size, b.id, b.steps)];
  });
  fs.mkdirSync(dir(slug), { recursive: true });
  for (const f of boardFiles(slug)) fs.unlinkSync(path.join(dir(slug), f));
  for (const [f, text] of files) fs.writeFileSync(path.join(dir(slug), f), text);
  return files.length;
}

const args = process.argv.slice(2);
const keep = args.includes('--keep');
const asked = args.filter((a) => a !== '--keep');
const list = asked.length ? asked : playableGames().filter((s) => !boardFiles(s).length);
for (const slug of list) {
  const t0 = Date.now();
  try {
    console.log(slug, makeBoards(slug, keep), 'boards', `${Date.now() - t0} ms`);
  } catch (e) {
    console.log(slug, 'FAILED', e.message);
  }
}
