// Ichimaga, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('ichimaga', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiaWNoaW1hZ2EiLCJkIjp7InIiOjYsImMiOjYsImkiOiIxMC4zLDM0LjEsOC4yLDMyLi0xLDIzLi0xLDMwLi0xLDYuMSJ9fQ',
  steps: [
    // 1
    { hint: "No simple step is left. This line from circle to circle belongs to the answer.",
      set: [[40,1],[46,1],[52,1],[58,1]] },
    // 2
    { hint: "No simple step is left. This line from circle to circle belongs to the answer.",
      set: [[7,1],[8,1]] },
    // 3
    { hint: "No simple step is left. This line from circle to circle belongs to the answer.",
      set: [[9,1],[41,1],[47,1]] },
    // 4
    { hint: "No simple step is left. This line from circle to circle belongs to the answer.",
      set: [[38,1],[44,1],[50,1],[56,1]] },
    // 5
    { hint: "No simple step is left. This line from circle to circle belongs to the answer.",
      set: [[25,1],[26,1]] },
    // 6
    { hint: "No simple step is left. This line from circle to circle belongs to the answer.",
      set: [[36,1],[42,1],[48,1],[54,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
