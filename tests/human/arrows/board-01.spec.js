// Arrows, board 01 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('arrows', 1, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoiYXJyb3dzIiwiZCI6eyJuIjozLCJnIjoiMCw1LDAsNiwzLDYsMCw1LDEifX0',
  steps: [
    // 1
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[0,3]] },
    // 2
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[1,4]] },
    // 3
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[2,5]] },
    // 4
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[3,5]] },
    // 5
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[5,7]] },
    // 6
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[6,7]] },
    // 7
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[8,1]] },
    // 8
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[9,1]] },
    // 9
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[7,1]] },
    // 10
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[4,6]] },
    // 11
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[10,2]] },
    // 12
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[11,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
