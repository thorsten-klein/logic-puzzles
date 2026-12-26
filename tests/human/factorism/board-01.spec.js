// Factorism, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('factorism', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiZmFjdG9yaXNtIiwiZCI6eyJuIjo0LCJnIjoiMCwwLDQsMCwwLDAsMCw0LDMsMCwwLDEsMCwwLDAsMCJ9fQ',
  steps: [
    // 1
    { hint: "The product 1 at E4 can not follow the rules with 2, 3 or 4 at E1. So E1 is 1.",
      set: [[3,1]] },
    // 2
    { hint: "4 = 1 × 4, so A3 (left of the 4) is 4.",
      set: [[5,4]] },
    // 3
    { hint: "1 = 1 × 1, so A4 (left of the 1) is 1.",
      set: [[6,1]] },
    // 4
    { hint: "3 = 1 × 3, so B1 (above the 3) is 3.",
      set: [[0,3]] },
    // 5
    { hint: "The product 4 at D2 can not follow the rules with 3 at D1. D1 is 1, 2 or 4.\nThe product 4 at D2 can not follow the rules with 3 at A2. A2 is 1, 2 or 4.\nThe left numbers (each once) can not follow the rules with 1 or 4 at A2. So A2 is 2.",
      set: [[4,2]] },
    // 6
    { hint: "4 = 2 × 2, so D1 (above the 4) is 2.",
      set: [[2,2]] },
    // 7
    { hint: "The top numbers (each once) can not follow the rules with 1, 2 or 3 at C1. So C1 is 4.",
      set: [[1,4]] },
    // 8
    { hint: "The left numbers (each once) can not follow the rules with 1, 2 or 4 at A5. So A5 is 3.",
      set: [[7,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
