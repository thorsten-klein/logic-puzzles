# Tests

The tests use [Playwright Test](https://playwright.dev) with the installed
Google Chrome (no browser download). A few tests also need WebKit (Safari);
they are skipped if it is missing: `npx playwright install webkit`.

    npm install                    # once
    npm test                       # all tests
    npm run test:logic             # logic only (fast, no browser)
    npm run test:ui                # browser only
    npm run test:human             # play like a person (mouse and phone)
    npx playwright test tests/human/masyu   # one puzzle, played like a person
    FULL=1 npm test                # more sizes and boards
    GAMES=masyu npm test           # one puzzle
    GAMES=masyu,tapa npm test      # some puzzles
    npm run test:coverage          # code coverage (about 30–60 min)
    WORKERS=8 npm test             # more browsers at once (default 4)

Run one test command at a time: each browser is heavy.

## Layout

- `games.spec.js`: the tests of every playable puzzle. For each one it
  calls `puzzleTests(slug, extra)` from `lib/suite.js`.
- `<slug>/<slug>.checks.js`: only for puzzles that need more. It exports
  `extra`: the rules that only fit this puzzle (`extra.answer`) and extra
  coverage steps (`extra.workout`).
- `arofuro/arofuro.spec.js`: position (Chrome and WebKit) and color of the
  arrows.
- `adapt.spec.js`: the level pictures and the Adapt popup on the page.
- `keyboardless.spec.js`: the switch for the keyboardless mode and its
  popup with the values of a cell. The phone runs in `human` use the
  popup in every number game.
- `hint-marks.spec.js`: the hint popup fills the hinted cell green and
  circles the other cells it names.
- `hint-details.spec.js`: every hint of every game has a "Detailed
  explanation" (in Node).
- `hub/hub.spec.js`: the main page (search, tags, sort, views, random).
- `human/<slug>/board-NN.spec.js`: one fixed board (its game ID and the
  steps of its solution) that a person plays with a mouse and on a phone. `human/make-boards.js` makes
  them (5 per puzzle, spread over the sizes); the steps are in
  `lib/human.js`.
- `lib/suite.js`: the tests every puzzle gets.
- `lib/extras.js`: extra clues and the Adapt popup, for every puzzle.
- `lib/coverage.js`: the coverage workout per puzzle.
- `coverage-report.js`: turns the coverage data into line coverage.
- `lib/kinds.js`: checks per kind of puzzle (the shared engine in
  `src/`), plus grid helpers for the checks files.
- `shard.sh`: runs one of the 16 parts of the tests in CI.
- `lib/games.js`: loads a game's code in Node and runs the board checks.

## What is tested

Logic (`@logic`, in Node, for the smallest and largest size):

- A board is made within 30 seconds (the page also retries once).
- It has exactly one answer: the share data is solved again from scratch.
- Save / load keeps the board, and an empty board is not solved.
- The share code stays the same after decode and encode.
- Applying only hints, one after the other, solves the board.
- Hints use only what the player can see. The hidden answer is watched
  while a hint is made. If a hint reads the answer at a cell the player
  has not filled yet, its text must say openly that it is a reveal
  ("No simple step is left. ..."). Otherwise the test fails.
- One change breaks the answer: each single cell change of the solved
  board must stop it from counting as solved.
- Given cells match the answer.
- The answer fits the rules of its kind:

  | Kind | Check |
  | --- | --- |
  | binary | cells are shaded or white, both occur |
  | latin | every row and column holds the same values |
  | loop | one closed loop, each cell has 0 or 2 lines |
  | links | lines are open paths, no loops or branches |
  | parts | walls fit the regions, regions are connected |
  | pieces | pieces are connected, do not overlap, one clue each |
  | rects | rectangles fill the grid, one clue each |
  | regionnum | a region of size s holds 1..s |
  | numberpath | 1..N, each next number touches the one before |
  | fillo | a group of equal numbers n has n cells |
  | moves | pieces end on different cells, one has to move |
  | words | paths touch by sides and spell the listed words |

- The answer fits the puzzle's own rules, for the puzzles that have them
  in their checks file (Calcudoku, Skyscrapers, Nurikabe, Hitori, ...).

Browser (`@ui`, in Chrome, for each puzzle):

- The setup screen shows the example and its solution.
- Get Hint + Apply solve the board, and Submit says "Correct".
- Undo and redo work.
- The "Current state" share link brings the board back.
- The red/green view (Submit and Show solution) marks a wrong cell red,
  marks nothing on a correct part, and marks missing parts yellow.

Human play (`@human`, in Chrome, `human/<slug>/board-NN.spec.js`):

- Each puzzle has fixed boards (game IDs). Odd boards are solved with a
  mouse, even boards on a phone (Pixel 7, touch). `HUMAN_BOTH=1` plays
  every board both ways. Only real clicks and taps; digits are typed
  where a cell takes a number.
- Each board file lists every step of the solution: the hint text and
  the change (state index and value, or whole pieces). For each step the
  player taps Hint: it must show exactly that text and mark the same
  cells or edges. Then the player closes the hint and makes the change by
  hand; the board must then match.
- The player learns what a board element does by tapping it once and
  pressing Undo. It guesses the element from the ones it knows first.
  An element that cycles through several values is tapped on until it is
  back. Cells that take a value by where they are tapped get taps near
  their corners too. In a text box it types what the board shows (like
  "B3"), over what is there. Rectangles and pieces are dragged; sliding pieces are
  tapped, then their new cell; words are tapped letter by letter.
- Each step must be a deduction a person can make. A step that reveals
  the answer ("No simple step is left") fails the test. The board maker
  does not take such boards.
- At the end Submit must say "Correct".
- New boards: `node tests/human/make-boards.js <slug>`. After a change to
  hint texts, write the steps again for the same boards:
  `node tests/human/make-boards.js --keep <slug>`.

## Code coverage

`npm run test:coverage` runs a workout per puzzle in Chrome and records
which lines ran. The workout plays every size, clicks, drags and types
on the board, presses every button and popup, opens broken and real share
links, and calls the game code with odd input: broken share data, one
clue less, no clues, failing engine helpers, a clock that runs out, and
many random boards for hints. Some puzzles add own steps
(`extra.workout`).

The report (`coverage/summary.txt`, missed lines in
`coverage/missed.txt`) counts only runs of the current version of each
file. `node tests/coverage-report.js masyu` lists the missed lines of one
puzzle.
