// Factorism, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('factorism', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiZmFjdG9yaXNtIiwiZCI6eyJuIjo3LCJnIjoiMCwwLDAsNywwLDAsMCwwLDI0LDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwyNCwwLDAsMCwwLDAsMCwyMCwwLDAsMCwxNSwwLDAsMCwwLDAsMTAsMCwwLDAsMCwzLDYsMCwwIn19',
  steps: [
    // 1
    { hint: "No simple step is left. This number is 7.",
      set: [[0,7]] },
    // 2
    { hint: "No simple step is left. This number is 6.",
      set: [[1,6]] },
    // 3
    { hint: "24 = 6 × 4, so row 2 starts with 4.",
      set: [[8,4]] },
    // 4
    { hint: "No simple step is left. This number is 4.",
      set: [[2,4]] },
    // 5
    { hint: "24 = 4 × 6, so row 4 starts with 6.",
      set: [[10,6]] },
    // 6
    { hint: "20 = 4 × 5, so row 5 starts with 5.",
      set: [[11,5]] },
    // 7
    { hint: "15 = 5 × 3, so column 7 has 3 on top.",
      set: [[6,3]] },
    // 8
    { hint: "No simple step is left. This number is 1.",
      set: [[3,1]] },
    // 9
    { hint: "7 = 1 × 7, so row 1 starts with 7.",
      set: [[7,7]] },
    // 10
    { hint: "3 = 1 × 3, so row 7 starts with 3.",
      set: [[13,3]] },
    // 11
    { hint: "6 = 3 × 2, so column 5 has 2 on top.",
      set: [[4,2]] },
    // 12
    { hint: "No simple step is left. This number is 5.",
      set: [[5,5]] },
    // 13
    { hint: "10 = 5 × 2, so row 6 starts with 2.",
      set: [[12,2]] },
    // 14
    { hint: "No simple step is left. This number is 1.",
      set: [[9,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
