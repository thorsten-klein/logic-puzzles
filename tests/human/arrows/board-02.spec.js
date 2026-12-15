// Arrows, board 02 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('arrows', 2, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiYXJyb3dzIiwiZCI6eyJuIjo0LCJnIjoiMiwzLDMsMywzLDIsMiwxLDUsNSw0LDQsMiw0LDUsMSJ9fQ',
  steps: [
    // 1
    { hint: "No simple step is left. This arrow points here.",
      set: [[0,4]] },
    // 2
    { hint: "No simple step is left. This arrow points here.",
      set: [[1,4]] },
    // 3
    { hint: "No simple step is left. This arrow points here.",
      set: [[2,3]] },
    // 4
    { hint: "No simple step is left. This arrow points here.",
      set: [[3,5]] },
    // 5
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[12,2]] },
    // 6
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[7,7]] },
    // 7
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[8,7]] },
    // 8
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[10,1]] },
    // 9
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[11,1]] },
    // 10
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[4,6]] },
    // 11
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[6,6]] },
    // 12
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[13,2]] },
    // 13
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[5,7]] },
    // 14
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[14,3]] },
    // 15
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[9,0]] },
    // 16
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[15,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
