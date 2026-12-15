// Factorism, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('factorism', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiZmFjdG9yaXNtIiwiZCI6eyJuIjo4LCJnIjoiMCw0OSw0MiwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwxNiwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwxMCwwLDAsMCwzLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDEwLDAsMCwwLDAsMCwwLDAsMTYsMCwwLDAsMCwwLDAsMCwwLDE4LDAifX0',
  steps: [
    // 1
    { hint: "No simple step is left. This number is 1.",
      set: [[0,1]] },
    // 2
    { hint: "3 = 1 × 3, so row 5 starts with 3.",
      set: [[12,3]] },
    // 3
    { hint: "No simple step is left. This number is 7.",
      set: [[1,7]] },
    // 4
    { hint: "49 = 7 × 7, so row 1 starts with 7.",
      set: [[8,7]] },
    // 5
    { hint: "42 = 7 × 6, so column 3 has 6 on top.",
      set: [[2,6]] },
    // 6
    { hint: "No simple step is left. This number is 8.",
      set: [[3,8]] },
    // 7
    { hint: "No simple step is left. This number is 5.",
      set: [[4,5]] },
    // 8
    { hint: "10 = 5 × 2, so row 4 starts with 2.",
      set: [[11,2]] },
    // 9
    { hint: "No simple step is left. This number is 2.",
      set: [[5,2]] },
    // 10
    { hint: "10 = 2 × 5, so row 6 starts with 5.",
      set: [[13,5]] },
    // 11
    { hint: "16 = 2 × 8, so row 7 starts with 8.",
      set: [[14,8]] },
    // 12
    { hint: "No simple step is left. This number is 3.",
      set: [[6,3]] },
    // 13
    { hint: "18 = 3 × 6, so row 8 starts with 6.",
      set: [[15,6]] },
    // 14
    { hint: "No simple step is left. This number is 4.",
      set: [[7,4]] },
    // 15
    { hint: "16 = 4 × 4, so row 2 starts with 4.",
      set: [[9,4]] },
    // 16
    { hint: "No simple step is left. This number is 1.",
      set: [[10,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
