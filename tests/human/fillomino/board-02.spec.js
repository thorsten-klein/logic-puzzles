// Fillomino, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('fillomino', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZmlsbG9taW5vIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMjQwMzAwMDQxMDAwNDUwMDAzMDAwNTAwNCJ9fQ',
  steps: [
    // 1
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[2,3]] },
    // 2
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[4,3]] },
    // 3
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[5,2]] },
    // 4
    { hint: "No simple step is left. This cell belongs to a region of 4.",
      set: [[6,4]] },
    // 5
    { hint: "No simple step is left. This cell belongs to a region of 4.",
      set: [[9,4]] },
    // 6
    { hint: "No simple step is left. This cell belongs to a region of 1.",
      set: [[10,1]] },
    // 7
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[11,3]] },
    // 8
    { hint: "No simple step is left. This cell belongs to a region of 4.",
      set: [[14,4]] },
    // 9
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[15,2]] },
    // 10
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[16,3]] },
    // 11
    { hint: "No simple step is left. This cell belongs to a region of 5.",
      set: [[18,5]] },
    // 12
    { hint: "No simple step is left. This cell belongs to a region of 4.",
      set: [[19,4]] },
    // 13
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[20,2]] },
    // 14
    { hint: "No simple step is left. This cell belongs to a region of 5.",
      set: [[22,5]] },
    // 15
    { hint: "No simple step is left. This cell belongs to a region of 5.",
      set: [[23,5]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
