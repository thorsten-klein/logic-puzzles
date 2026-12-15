// Arrows, board 02 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('arrows', 2, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiYXJyb3dzIiwiZCI6eyJuIjo0LCJnIjoiNSw0LDQsNCwzLDAsMiwzLDEsMSwyLDIsNCwyLDMsMiJ9fQ',
  steps: [
    // 1
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[3,4]] },
    // 2
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[12,2]] },
    // 3
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[7,7]] },
    // 4
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[0,4]] },
    // 5
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[5,7]] },
    // 6
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[6,7]] },
    // 7
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[8,7]] },
    // 8
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[9,0]] },
    // 9
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[10,7]] },
    // 10
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[11,1]] },
    // 11
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[1,5]] },
    // 12
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[4,6]] },
    // 13
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[14,1]] },
    // 14
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[15,2]] },
    // 15
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[2,5]] },
    // 16
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[13,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
