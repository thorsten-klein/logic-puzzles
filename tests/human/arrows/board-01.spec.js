// Arrows, board 01 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('arrows', 1, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoiYXJyb3dzIiwiZCI6eyJuIjozLCJnIjoiMywxLDIsMywwLDQsMyw1LDIifX0',
  steps: [
    // 1
    { hint: "No simple step is left. This arrow points here.",
      set: [[0,4]] },
    // 2
    { hint: "No simple step is left. This arrow points here.",
      set: [[1,5]] },
    // 3
    { hint: "No simple step is left. This arrow points here.",
      set: [[2,4]] },
    // 4
    { hint: "No simple step is left. This arrow points here.",
      set: [[3,5]] },
    // 5
    { hint: "No simple step is left. This arrow points here.",
      set: [[4,7]] },
    // 6
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[6,7]] },
    // 7
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[11,3]] },
    // 8
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[8,1]] },
    // 9
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[9,2]] },
    // 10
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[5,7]] },
    // 11
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[7,7]] },
    // 12
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[10,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
