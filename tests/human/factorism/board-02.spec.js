// Factorism, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('factorism', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZmFjdG9yaXNtIiwiZCI6eyJuIjo1LCJnIjoiMCwwLDAsMjAsMCwwLDAsOSwwLDAsMSwwLDAsMCwwLDQsMCwwLDAsOCwwLDAsMCwwLDAifX0',
  steps: [
    // 1
    { hint: "The product 9 at D3 can not follow the rules with 1, 2, 4 or 5 at D1. So D1 is 3.",
      set: [[2,3]] },
    // 2
    { hint: "9 = 3 × 3, so A3 (left of the 9) is 3.",
      set: [[6,3]] },
    // 3
    { hint: "The product 1 at B4 can not follow the rules with 2, 3, 4 or 5 at B1. So B1 is 1.",
      set: [[0,1]] },
    // 4
    { hint: "1 = 1 × 1, so A4 (left of the 1) is 1.",
      set: [[7,1]] },
    // 5
    { hint: "4 = 1 × 4, so A5 (left of the 4) is 4.",
      set: [[8,4]] },
    // 6
    { hint: "8 = 4 × 2, so F1 (above the 8) is 2.",
      set: [[4,2]] },
    // 7
    { hint: "The product 20 at E2 can not follow the rules with 1, 2 or 3 at E1. E1 is 4 or 5.\nThe product 20 at E2 can not follow the rules with 1, 2 or 3 at A2. A2 is 4 or 5.\nThe left numbers (each once) can not follow the rules with 4 at A2. So A2 is 5.",
      set: [[5,5]] },
    // 8
    { hint: "20 = 5 × 4, so E1 (above the 20) is 4.",
      set: [[3,4]] },
    // 9
    { hint: "The top numbers (each once) can not follow the rules with 1, 2, 3 or 4 at C1. So C1 is 5.",
      set: [[1,5]] },
    // 10
    { hint: "The left numbers (each once) can not follow the rules with 1, 3, 4 or 5 at A6. So A6 is 2.",
      set: [[9,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
