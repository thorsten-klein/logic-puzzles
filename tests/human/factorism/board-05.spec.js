// Factorism, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('factorism', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiZmFjdG9yaXNtIiwiZCI6eyJuIjo4LCJnIjoiNTYsMCwwLDQ5LDAsMCw0MiwwLDAsMCwwLDAsMCwwLDAsNCwwLDAsMCwwLDAsMCwwLDUsMCwwLDAsMCwwLDAsMCw2LDAsMCwxNSwwLDAsMCwwLDAsMCwwLDAsMCwxNiwwLDAsMCwwLDMsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwIn19',
  steps: [
    // 1
    { hint: "The product 49 at E2 can not follow the rules with 1, 2, 3, 4, 5, 6 or 8 at E1. So E1 is 7.",
      set: [[3,7]] },
    // 2
    { hint: "49 = 7 × 7, so A2 (left of the 49) is 7.",
      set: [[8,7]] },
    // 3
    { hint: "56 = 7 × 8, so B1 (above the 56) is 8.",
      set: [[0,8]] },
    // 4
    { hint: "42 = 7 × 6, so H1 (above the 42) is 6.",
      set: [[6,6]] },
    // 5
    { hint: "The product 4 at I3 can not follow the rules with 3, 5, 6, 7 or 8 at I1. I1 is 1, 2 or 4.\nThe product 5 at I4 can not follow the rules with 2 or 4 at I1. So I1 is 1.",
      set: [[7,1]] },
    // 6
    { hint: "4 = 1 × 4, so A3 (left of the 4) is 4.",
      set: [[9,4]] },
    // 7
    { hint: "5 = 1 × 5, so A4 (left of the 5) is 5.",
      set: [[10,5]] },
    // 8
    { hint: "6 = 1 × 6, so A5 (left of the 6) is 6.",
      set: [[11,6]] },
    // 9
    { hint: "The product 3 at C8 can not follow the rules with 2, 4, 5, 6, 7 or 8 at C1. C1 is 1 or 3.\nThe top numbers (each once) can not follow the rules with 1 at C1. So C1 is 3.",
      set: [[1,3]] },
    // 10
    { hint: "3 = 3 × 1, so A8 (left of the 3) is 1.",
      set: [[14,1]] },
    // 11
    { hint: "The product 15 at D6 can not follow the rules with 1, 2, 4, 6, 7 or 8 at D1. D1 is 3 or 5.\nThe top numbers (each once) can not follow the rules with 3 at D1. So D1 is 5.",
      set: [[2,5]] },
    // 12
    { hint: "15 = 5 × 3, so A6 (left of the 15) is 3.",
      set: [[12,3]] },
    // 13
    { hint: "The top numbers (each once) can not follow the rules with 1, 3, 5, 6, 7 or 8 at F1. F1 is 2 or 4.\nThe left numbers (each once) can not follow the rules with 1, 3, 4, 5, 6 or 7 at A7. A7 is 2 or 8.\nThe product 16 at F7 can not follow the rules with 4 at F1. So F1 is 2.",
      set: [[4,2]] },
    // 14
    { hint: "16 = 2 × 8, so A7 (left of the 16) is 8.",
      set: [[13,8]] },
    // 15
    { hint: "The top numbers (each once) can not follow the rules with 1, 2, 3, 5, 6, 7 or 8 at G1. So G1 is 4.",
      set: [[5,4]] },
    // 16
    { hint: "The left numbers (each once) can not follow the rules with 1, 3, 4, 5, 6, 7 or 8 at A9. So A9 is 2.",
      set: [[15,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
