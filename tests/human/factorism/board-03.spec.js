// Factorism, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('factorism', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZmFjdG9yaXNtIiwiZCI6eyJuIjo2LCJnIjoiMCwzMCwwLDAsMCwwLDAsMCwwLDQsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwxMiw4LDAsMTAsMCwwLDAsMCwwLDAsMywwLDAifX0',
  steps: [
    // 1
    { hint: "The product 8 at B6 can not follow the rules with 1, 3, 5 or 6 at B1. B1 is 2 or 4.\nThe product 8 at B6 can not follow the rules with 1, 3, 5 or 6 at A6. A6 is 2 or 4.\nThe product 10 at D6 can not follow the rules with 1, 2, 3, 4 or 6 at D1. So D1 is 5.",
      set: [[2,5]] },
    // 2
    { hint: "10 = 5 × 2, so A6 (left of the 10) is 2.",
      set: [[10,2]] },
    // 3
    { hint: "8 = 2 × 4, so B1 (above the 8) is 4.",
      set: [[0,4]] },
    // 4
    { hint: "The product 30 at C2 can not follow the rules with 1, 2, 3 or 4 at C1. C1 is 5 or 6.\nThe top numbers (each once) can not follow the rules with 5 at C1. So C1 is 6.",
      set: [[1,6]] },
    // 5
    { hint: "30 = 6 × 5, so A2 (left of the 30) is 5.",
      set: [[6,5]] },
    // 6
    { hint: "The product 4 at E3 can not follow the rules with 3, 5 or 6 at E1. E1 is 1, 2 or 4.\nThe product 3 at E7 can not follow the rules with 2 or 4 at E1. So E1 is 1.",
      set: [[3,1]] },
    // 7
    { hint: "4 = 1 × 4, so A3 (left of the 4) is 4.",
      set: [[7,4]] },
    // 8
    { hint: "3 = 1 × 3, so A7 (left of the 3) is 3.",
      set: [[11,3]] },
    // 9
    { hint: "The product 12 at G5 can not follow the rules with 1 or 5 at G1. G1 is 2, 3, 4 or 6.\nThe product 12 at G5 can not follow the rules with 1 or 5 at A5. A5 is 2, 3, 4 or 6.\nThe left numbers (each once) can not follow the rules with 2, 3, 4, 5 or 6 at A4. So A4 is 1.",
      set: [[8,1]] },
    // 10
    { hint: "The left numbers (each once) can not follow the rules with 1, 2, 3, 4 or 5 at A5. So A5 is 6.",
      set: [[9,6]] },
    // 11
    { hint: "12 = 6 × 2, so G1 (above the 12) is 2.",
      set: [[5,2]] },
    // 12
    { hint: "The top numbers (each once) can not follow the rules with 1, 2, 4, 5 or 6 at F1. So F1 is 3.",
      set: [[4,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
