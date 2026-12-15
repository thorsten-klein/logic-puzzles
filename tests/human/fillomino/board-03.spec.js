// Fillomino, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('fillomino', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZmlsbG9taW5vIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMDA1MzMwMDQwMDAwNTA0MDUwMDA1MDQwMDEwMjMwMjAwNDA0In19',
  steps: [
    // 1
    { hint: "No simple step is left. This cell belongs to a region of 4.",
      set: [[1,4]] },
    // 2
    { hint: "No simple step is left. This cell belongs to a region of 4.",
      set: [[0,4]] },
    // 3
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[5,3]] },
    // 4
    { hint: "No simple step is left. This cell belongs to a region of 4.",
      set: [[6,4]] },
    // 5
    { hint: "No simple step is left. This cell belongs to a region of 5.",
      set: [[8,5]] },
    // 6
    { hint: "No simple step is left. This cell belongs to a region of 5.",
      set: [[9,5]] },
    // 7
    { hint: "No simple step is left. This cell belongs to a region of 5.",
      set: [[10,5]] },
    // 8
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[11,2]] },
    // 9
    { hint: "No simple step is left. This cell belongs to a region of 1.",
      set: [[13,1]] },
    // 10
    { hint: "No simple step is left. This cell belongs to a region of 4.",
      set: [[15,4]] },
    // 11
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[17,2]] },
    // 12
    { hint: "No simple step is left. This cell belongs to a region of 5.",
      set: [[18,5]] },
    // 13
    { hint: "No simple step is left. This cell belongs to a region of 5.",
      set: [[19,5]] },
    // 14
    { hint: "No simple step is left. This cell belongs to a region of 4.",
      set: [[21,4]] },
    // 15
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[23,3]] },
    // 16
    { hint: "No simple step is left. This cell belongs to a region of 5.",
      set: [[24,5]] },
    // 17
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[26,2]] },
    // 18
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[29,3]] },
    // 19
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[31,2]] },
    // 20
    { hint: "No simple step is left. This cell belongs to a region of 4.",
      set: [[32,4]] },
    // 21
    { hint: "No simple step is left. This cell belongs to a region of 4.",
      set: [[34,4]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
