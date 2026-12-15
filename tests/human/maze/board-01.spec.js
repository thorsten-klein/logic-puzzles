// Maze, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('maze', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibWF6ZSIsImQiOnsibiI6NSwidyI6IjIxMjIxMTIxMDMxMDMyMTEyMjExMjIyMjMifX0',
  steps: [
    // 1
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[1,1]] },
    // 2
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[6,1]] },
    // 3
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[7,1]] },
    // 4
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[12,1]] },
    // 5
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[11,1]] },
    // 6
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[16,1]] },
    // 7
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[17,1]] },
    // 8
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[18,1]] },
    // 9
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[23,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
