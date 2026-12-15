// Factorism, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('factorism', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZmFjdG9yaXNtIiwiZCI6eyJuIjo2LCJnIjoiMCwwLDAsMjAsMCwwLDAsMCwzNiwwLDAsMCwwLDYsMCwwLDQsMCw0LDAsMCwwLDAsMCwwLDAsMzAsMCwwLDAsMCwwLDAsMCwwLDAifX0',
  steps: [
    // 1
    { hint: "No simple step is left. This number is 4.",
      set: [[0,4]] },
    // 2
    { hint: "4 = 4 × 1, so row 4 starts with 1.",
      set: [[9,1]] },
    // 3
    { hint: "No simple step is left. This number is 3.",
      set: [[1,3]] },
    // 4
    { hint: "6 = 3 × 2, so row 3 starts with 2.",
      set: [[8,2]] },
    // 5
    { hint: "4 = 2 × 2, so column 5 has 2 on top.",
      set: [[4,2]] },
    // 6
    { hint: "No simple step is left. This number is 6.",
      set: [[2,6]] },
    // 7
    { hint: "36 = 6 × 6, so row 2 starts with 6.",
      set: [[7,6]] },
    // 8
    { hint: "30 = 6 × 5, so row 5 starts with 5.",
      set: [[10,5]] },
    // 9
    { hint: "No simple step is left. This number is 5.",
      set: [[3,5]] },
    // 10
    { hint: "20 = 5 × 4, so row 1 starts with 4.",
      set: [[6,4]] },
    // 11
    { hint: "No simple step is left. This number is 1.",
      set: [[5,1]] },
    // 12
    { hint: "No simple step is left. This number is 3.",
      set: [[11,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
