// Factorism, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('factorism', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiZmFjdG9yaXNtIiwiZCI6eyJuIjo0LCJnIjoiMCwwLDAsMCwwLDAsMCwxMiwwLDEyLDgsMCwwLDAsMiwwIn19',
  steps: [
    // 1
    { hint: "No simple step is left. This number is 1.",
      set: [[0,1]] },
    // 2
    { hint: "No simple step is left. This number is 3.",
      set: [[1,3]] },
    // 3
    { hint: "12 = 3 × 4, so row 3 starts with 4.",
      set: [[6,4]] },
    // 4
    { hint: "8 = 4 × 2, so column 3 has 2 on top.",
      set: [[2,2]] },
    // 5
    { hint: "2 = 2 × 1, so row 4 starts with 1.",
      set: [[7,1]] },
    // 6
    { hint: "No simple step is left. This number is 4.",
      set: [[3,4]] },
    // 7
    { hint: "12 = 4 × 3, so row 2 starts with 3.",
      set: [[5,3]] },
    // 8
    { hint: "No simple step is left. This number is 2.",
      set: [[4,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
