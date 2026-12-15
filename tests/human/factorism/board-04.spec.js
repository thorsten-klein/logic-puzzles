// Factorism, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('factorism', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiZmFjdG9yaXNtIiwiZCI6eyJuIjo3LCJnIjoiMCwwLDAsNywwLDAsMCwwLDI0LDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwyNCwwLDAsMCwwLDAsMCwyMCwwLDAsMCwxNSwwLDAsMCwwLDAsMTAsMCwwLDAsMCwzLDYsMCwwIn19',
  steps: [
    // 1
    { hint: "The product 24 at D5 can not follow the rules with 1, 2, 3, 5 or 7 at D1. D1 is 4 or 6.\nThe product 20 at D6 can not follow the rules with 6 at D1. So D1 is 4.",
      set: [[2,4]] },
    // 2
    { hint: "24 = 4 × 6, so A5 (left of the 24) is 6.",
      set: [[10,6]] },
    // 3
    { hint: "20 = 4 × 5, so A6 (left of the 20) is 5.",
      set: [[11,5]] },
    // 4
    { hint: "15 = 5 × 3, so H1 (above the 15) is 3.",
      set: [[6,3]] },
    // 5
    { hint: "The product 7 at E2 can not follow the rules with 2, 3, 4, 5 or 6 at E1. E1 is 1 or 7.\nThe product 3 at E8 can not follow the rules with 7 at E1. So E1 is 1.",
      set: [[3,1]] },
    // 6
    { hint: "7 = 1 × 7, so A2 (left of the 7) is 7.",
      set: [[7,7]] },
    // 7
    { hint: "3 = 1 × 3, so A8 (left of the 3) is 3.",
      set: [[13,3]] },
    // 8
    { hint: "6 = 3 × 2, so F1 (above the 6) is 2.",
      set: [[4,2]] },
    // 9
    { hint: "The product 24 at C3 can not follow the rules with 1, 2, 3, 5 or 7 at C1. C1 is 4 or 6.\nThe product 10 at G7 can not follow the rules with 1, 3, 4, 6 or 7 at G1. G1 is 2 or 5.\nThe top numbers (each once) can not follow the rules with 1, 2, 3, 4, 5 or 6 at B1. So B1 is 7.",
      set: [[0,7]] },
    // 10
    { hint: "The product 24 at C3 can not follow the rules with 1, 2, 3, 5 or 7 at C1. C1 is 4 or 6.\nThe product 10 at G7 can not follow the rules with 1, 3, 4, 6 or 7 at G1. G1 is 2 or 5.\nThe top numbers (each once) can not follow the rules with 4 at C1. So C1 is 6.",
      set: [[1,6]] },
    // 11
    { hint: "24 = 6 × 4, so A3 (left of the 24) is 4.",
      set: [[8,4]] },
    // 12
    { hint: "The product 10 at G7 can not follow the rules with 1, 3, 4, 6 or 7 at G1. G1 is 2 or 5.\nThe top numbers (each once) can not follow the rules with 2 at G1. So G1 is 5.",
      set: [[5,5]] },
    // 13
    { hint: "10 = 5 × 2, so A7 (left of the 10) is 2.",
      set: [[12,2]] },
    // 14
    { hint: "The left numbers (each once) can not follow the rules with 2, 3, 4, 5, 6 or 7 at A4. So A4 is 1.",
      set: [[9,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
