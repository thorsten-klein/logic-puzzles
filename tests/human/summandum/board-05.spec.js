// Summandum, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('summandum', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoic3VtbWFuZHVtIiwiZCI6eyJuIjo3LCJnIjoiMCwwLDAsOSw3LDAsMCwwLDAsOSwwLDAsMCwwLDgsMCwwLDAsMCw2LDAsMCwwLDUsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDEzLDAsMCwwLDAsMCwwLDAsMCwwLDgifX0',
  steps: [
    // 1
    { hint: "No simple step is left. This number is 3.",
      set: [[0,3]] },
    // 2
    { hint: "8 = 3 + 5, so row 3 starts with 5.",
      set: [[9,5]] },
    // 3
    { hint: "6 = 5 + 1, so column 6 has 1 on top.",
      set: [[5,1]] },
    // 4
    { hint: "No simple step is left. This number is 6.",
      set: [[1,6]] },
    // 5
    { hint: "No simple step is left. This number is 2.",
      set: [[2,2]] },
    // 6
    { hint: "9 = 2 + 7, so row 2 starts with 7.",
      set: [[8,7]] },
    // 7
    { hint: "5 = 2 + 3, so row 4 starts with 3.",
      set: [[10,3]] },
    // 8
    { hint: "No simple step is left. This number is 7.",
      set: [[3,7]] },
    // 9
    { hint: "9 = 7 + 2, so row 1 starts with 2.",
      set: [[7,2]] },
    // 10
    { hint: "7 = 2 + 5, so column 5 has 5 on top.",
      set: [[4,5]] },
    // 11
    { hint: "13 = 7 + 6, so row 6 starts with 6.",
      set: [[12,6]] },
    // 12
    { hint: "No simple step is left. This number is 4.",
      set: [[6,4]] },
    // 13
    { hint: "8 = 4 + 4, so row 7 starts with 4.",
      set: [[13,4]] },
    // 14
    { hint: "No simple step is left. This number is 1.",
      set: [[11,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
