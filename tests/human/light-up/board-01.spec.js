// Light Up, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('light-up', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibGlnaHQtdXAiLCJkIjp7InIiOjUsImMiOjUsImciOiIuLi4yIyMuLi4uMC4uLiMuLi4uIyMjLi4uIn19',
  steps: [
    // 1
    { hint: "This 2 needs a bulb on every open side.",
      set: [[8,1],[2,1]] },
    // 2
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[7,2],[12,2],[17,2],[22,2],[1,2],[0,2]] },
    // 3
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[13,2],[18,2],[23,2],[6,2],[9,2]] },
    // 4
    { hint: "This 0 already has 0 bulbs next to it. The other sides get no bulb.",
      set: [[15,2],[11,2]] },
    // 5
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[16,1]] },
    // 6
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[24,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
