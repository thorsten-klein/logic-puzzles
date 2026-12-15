// Summandum, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('summandum', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoic3VtbWFuZHVtIiwiZCI6eyJuIjo0LCJnIjoiMCwwLDAsMCw3LDAsMCwwLDAsMywwLDAsNiwwLDAsMyJ9fQ',
  steps: [
    // 1
    { hint: "No simple step is left. This number is 4.",
      set: [[0,4]] },
    // 2
    { hint: "7 = 4 + 3, so row 2 starts with 3.",
      set: [[5,3]] },
    // 3
    { hint: "6 = 4 + 2, so row 4 starts with 2.",
      set: [[7,2]] },
    // 4
    { hint: "3 = 2 + 1, so column 4 has 1 on top.",
      set: [[3,1]] },
    // 5
    { hint: "No simple step is left. This number is 2.",
      set: [[1,2]] },
    // 6
    { hint: "3 = 2 + 1, so row 3 starts with 1.",
      set: [[6,1]] },
    // 7
    { hint: "No simple step is left. This number is 3.",
      set: [[2,3]] },
    // 8
    { hint: "No simple step is left. This number is 4.",
      set: [[4,4]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
