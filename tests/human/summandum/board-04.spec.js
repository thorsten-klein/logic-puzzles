// Summandum, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('summandum', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic3VtbWFuZHVtIiwiZCI6eyJuIjo2LCJnIjoiMCwwLDAsNSwwLDcsNCwwLDAsMCwwLDAsMCw1LDAsMCwwLDAsMCwwLDExLDAsMCwxMiwwLDAsMCwwLDAsMCwwLDYsMCwwLDAsMCJ9fQ',
  steps: [
    // 1
    { hint: "No simple step is left. This number is 2.",
      set: [[0,2]] },
    // 2
    { hint: "4 = 2 + 2, so row 2 starts with 2.",
      set: [[7,2]] },
    // 3
    { hint: "No simple step is left. This number is 1.",
      set: [[1,1]] },
    // 4
    { hint: "5 = 1 + 4, so row 3 starts with 4.",
      set: [[8,4]] },
    // 5
    { hint: "6 = 1 + 5, so row 6 starts with 5.",
      set: [[11,5]] },
    // 6
    { hint: "No simple step is left. This number is 5.",
      set: [[2,5]] },
    // 7
    { hint: "11 = 5 + 6, so row 4 starts with 6.",
      set: [[9,6]] },
    // 8
    { hint: "12 = 6 + 6, so column 6 has 6 on top.",
      set: [[5,6]] },
    // 9
    { hint: "7 = 6 + 1, so row 1 starts with 1.",
      set: [[6,1]] },
    // 10
    { hint: "5 = 1 + 4, so column 4 has 4 on top.",
      set: [[3,4]] },
    // 11
    { hint: "No simple step is left. This number is 3.",
      set: [[4,3]] },
    // 12
    { hint: "No simple step is left. This number is 3.",
      set: [[10,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
