// Summandum, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('summandum', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic3VtbWFuZHVtIiwiZCI6eyJuIjo2LCJnIjoiNyw0LDAsMCw1LDAsOCwwLDAsMCwwLDAsMCwwLDAsNywwLDAsMCwwLDAsMCwxMCwwLDAsMCw0LDAsMCwwLDEwLDAsMCwwLDAsMCJ9fQ',
  steps: [
    // 1
    { hint: "The sum 5 at F2 can not follow the rules with 5 or 6 at F1. F1 is 1, 2, 3 or 4.\nThe sum 10 at F5 can not follow the rules with 1, 2 or 3 at F1. So F1 is 4.",
      set: [[4,4]] },
    // 2
    { hint: "5 = 4 + 1, so A2 (left of the 5) is 1.",
      set: [[6,1]] },
    // 3
    { hint: "7 = 1 + 6, so B1 (above the 7) is 6.",
      set: [[0,6]] },
    // 4
    { hint: "4 = 1 + 3, so C1 (above the 4) is 3.",
      set: [[1,3]] },
    // 5
    { hint: "8 = 6 + 2, so A3 (left of the 8) is 2.",
      set: [[7,2]] },
    // 6
    { hint: "10 = 4 + 6, so A5 (left of the 10) is 6.",
      set: [[9,6]] },
    // 7
    { hint: "10 = 6 + 4, so A7 (left of the 10) is 4.",
      set: [[11,4]] },
    // 8
    { hint: "The sum 4 at D6 can not follow the rules with 4, 5 or 6 at D1. D1 is 1, 2 or 3.\nThe sum 4 at D6 can not follow the rules with 4, 5 or 6 at A6. A6 is 1, 2 or 3.\nThe left numbers (each once) can not follow the rules with 1, 2, 3, 4 or 6 at A4. So A4 is 5.",
      set: [[8,5]] },
    // 9
    { hint: "7 = 5 + 2, so E1 (above the 7) is 2.",
      set: [[3,2]] },
    // 10
    { hint: "The left numbers (each once) can not follow the rules with 1, 2, 4, 5 or 6 at A6. So A6 is 3.",
      set: [[10,3]] },
    // 11
    { hint: "4 = 3 + 1, so D1 (above the 4) is 1.",
      set: [[2,1]] },
    // 12
    { hint: "The top numbers (each once) can not follow the rules with 1, 2, 3, 4 or 6 at G1. So G1 is 5.",
      set: [[5,5]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
