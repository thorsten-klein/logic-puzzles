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
    { hint: "The product 12 at C4 can not follow the rules with 1 or 2 at C1. C1 is 3 or 4.\nThe product 12 at C4 can not follow the rules with 1 or 2 at A4. A4 is 3 or 4.\nThe product 8 at D4 can not follow the rules with 1, 3 or 4 at D1. So D1 is 2.",
      set: [[2,2]] },
    // 2
    { hint: "8 = 2 × 4, so A4 (left of the 8) is 4.",
      set: [[6,4]] },
    // 3
    { hint: "12 = 4 × 3, so C1 (above the 12) is 3.",
      set: [[1,3]] },
    // 4
    { hint: "2 = 2 × 1, so A5 (left of the 2) is 1.",
      set: [[7,1]] },
    // 5
    { hint: "The product 12 at E3 can not follow the rules with 1 or 2 at E1. E1 is 3 or 4.\nThe top numbers (each once) can not follow the rules with 2, 3 or 4 at B1. So B1 is 1.",
      set: [[0,1]] },
    // 6
    { hint: "The product 12 at E3 can not follow the rules with 1 or 2 at E1. E1 is 3 or 4.\nThe top numbers (each once) can not follow the rules with 3 at E1. So E1 is 4.",
      set: [[3,4]] },
    // 7
    { hint: "12 = 4 × 3, so A3 (left of the 12) is 3.",
      set: [[5,3]] },
    // 8
    { hint: "The left numbers (each once) can not follow the rules with 1, 3 or 4 at A2. So A2 is 2.",
      set: [[4,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
