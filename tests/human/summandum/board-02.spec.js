// Summandum, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('summandum', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic3VtbWFuZHVtIiwiZCI6eyJuIjo1LCJnIjoiMCwwLDAsMCwwLDYsMCwwLDcsMCwwLDAsMCw1LDAsMCwwLDAsNiwwLDcsNiwwLDAsNSJ9fQ',
  steps: [
    // 1
    { hint: "No simple step is left. This number is 3.",
      set: [[0,3]] },
    // 2
    { hint: "6 = 3 + 3, so row 2 starts with 3.",
      set: [[6,3]] },
    // 3
    { hint: "7 = 3 + 4, so column 4 has 4 on top.",
      set: [[3,4]] },
    // 4
    { hint: "5 = 4 + 1, so row 3 starts with 1.",
      set: [[7,1]] },
    // 5
    { hint: "6 = 4 + 2, so row 4 starts with 2.",
      set: [[8,2]] },
    // 6
    { hint: "7 = 3 + 4, so row 5 starts with 4.",
      set: [[9,4]] },
    // 7
    { hint: "6 = 4 + 2, so column 2 has 2 on top.",
      set: [[1,2]] },
    // 8
    { hint: "5 = 4 + 1, so column 5 has 1 on top.",
      set: [[4,1]] },
    // 9
    { hint: "No simple step is left. This number is 5.",
      set: [[2,5]] },
    // 10
    { hint: "No simple step is left. This number is 5.",
      set: [[5,5]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
