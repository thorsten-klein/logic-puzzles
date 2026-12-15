// Factorism, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('factorism', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZmFjdG9yaXNtIiwiZCI6eyJuIjo2LCJnIjoiMCwwLDAsMjAsMCwwLDAsMCwzNiwwLDAsMCwwLDYsMCwwLDQsMCw0LDAsMCwwLDAsMCwwLDAsMzAsMCwwLDAsMCwwLDAsMCwwLDAifX0',
  steps: [
    // 1
    { hint: "The product 36 at D3 can not follow the rules with 1, 2, 3, 4 or 5 at D1. So D1 is 6.",
      set: [[2,6]] },
    // 2
    { hint: "36 = 6 × 6, so A3 (left of the 36) is 6.",
      set: [[7,6]] },
    // 3
    { hint: "30 = 6 × 5, so A6 (left of the 30) is 5.",
      set: [[10,5]] },
    // 4
    { hint: "The left numbers (each once) can not follow the rules with 5 at A2. So A2 is 4.",
      set: [[6,4]] },
    // 5
    { hint: "20 = 4 × 5, so E1 (above the 20) is 5.",
      set: [[3,5]] },
    // 6
    { hint: "The left numbers (each once) can not follow the rules with 1, 2, 4, 5 or 6 at A7. So A7 is 3.",
      set: [[11,3]] },
    // 7
    { hint: "The product 6 at C4 can not follow the rules with 1 or 2 at C1. So C1 is 3.",
      set: [[1,3]] },
    // 8
    { hint: "6 = 3 × 2, so A4 (left of the 6) is 2.",
      set: [[8,2]] },
    // 9
    { hint: "4 = 2 × 2, so F1 (above the 4) is 2.",
      set: [[4,2]] },
    // 10
    { hint: "The left numbers (each once) can not follow the rules with 2 or 4 at A5. So A5 is 1.",
      set: [[9,1]] },
    // 11
    { hint: "4 = 1 × 4, so B1 (above the 4) is 4.",
      set: [[0,4]] },
    // 12
    { hint: "The top numbers (each once) can not follow the rules with 2, 3, 4, 5 or 6 at G1. So G1 is 1.",
      set: [[5,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
