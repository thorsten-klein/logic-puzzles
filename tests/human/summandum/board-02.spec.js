// Summandum, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('summandum', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic3VtbWFuZHVtIiwiZCI6eyJuIjo1LCJnIjoiMCwwLDMsMCwwLDgsMCw2LDUsMCwwLDAsMCwwLDAsMCw4LDAsMCwwLDAsNSwwLDAsMCJ9fQ',
  steps: [
    // 1
    { hint: "The sum 3 at D2 can not follow the rules with 3, 4 or 5 at D1. D1 is 1 or 2.\nThe sum 6 at D3 can not follow the rules with 1, 2 or 3 at A3. A3 is 4 or 5.\nThe sum 5 at E3 can not follow the rules with 2, 3, 4 or 5 at E1. So E1 is 1.",
      set: [[3,1]] },
    // 2
    { hint: "5 = 1 + 4, so A3 (left of the 5) is 4.",
      set: [[6,4]] },
    // 3
    { hint: "8 = 4 + 4, so B1 (above the 8) is 4.",
      set: [[0,4]] },
    // 4
    { hint: "6 = 4 + 2, so D1 (above the 6) is 2.",
      set: [[2,2]] },
    // 5
    { hint: "3 = 2 + 1, so A2 (left of the 3) is 1.",
      set: [[5,1]] },
    // 6
    { hint: "The sum 5 at C6 can not follow the rules with 5 at C1. C1 is 1, 2, 3 or 4.\nThe top numbers (each once) can not follow the rules with 1, 2 or 4 at C1. So C1 is 3.",
      set: [[1,3]] },
    // 7
    { hint: "8 = 3 + 5, so A5 (left of the 8) is 5.",
      set: [[8,5]] },
    // 8
    { hint: "5 = 3 + 2, so A6 (left of the 5) is 2.",
      set: [[9,2]] },
    // 9
    { hint: "The top numbers (each once) can not follow the rules with 1, 2, 3 or 4 at F1. So F1 is 5.",
      set: [[4,5]] },
    // 10
    { hint: "The left numbers (each once) can not follow the rules with 1, 2, 4 or 5 at A4. So A4 is 3.",
      set: [[7,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
