// Fillomino, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('fillomino', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiZmlsbG9taW5vIiwiZCI6eyJyIjo0LCJjIjo0LCJnIjoiNTA1MjAwMDAwNTAwMTA0NCJ9fQ',
  steps: [
    // 1
    { hint: "No simple step is left. This cell belongs to a region of 5.",
      set: [[1,5]] },
    // 2
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[4,2]] },
    // 3
    { hint: "No simple step is left. This cell belongs to a region of 5.",
      set: [[5,5]] },
    // 4
    { hint: "No simple step is left. This cell belongs to a region of 1.",
      set: [[6,1]] },
    // 5
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[7,2]] },
    // 6
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[8,2]] },
    // 7
    { hint: "No simple step is left. This cell belongs to a region of 4.",
      set: [[10,4]] },
    // 8
    { hint: "No simple step is left. This cell belongs to a region of 1.",
      set: [[11,1]] },
    // 9
    { hint: "No simple step is left. This cell belongs to a region of 4.",
      set: [[13,4]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
