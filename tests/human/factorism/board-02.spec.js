// Factorism, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('factorism', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZmFjdG9yaXNtIiwiZCI6eyJuIjo1LCJnIjoiNSwwLDAsNCwwLDAsMCwwLDAsMCwwLDIsMCwwLDAsMCwwLDEwLDAsMCwwLDQsMCwwLDAifX0',
  steps: [
    // 1
    { hint: "The product 5 at B2 can not follow the rules with 2, 3 or 4 at B1. B1 is 1 or 5.\nThe product 5 at B2 can not follow the rules with 2, 3 or 4 at A2. A2 is 1 or 5.\nThe product 4 at E2 can not follow the rules with 1, 2, 3 or 5 at E1. So E1 is 4.",
      set: [[3,4]] },
    // 2
    { hint: "4 = 4 × 1, so A2 (left of the 4) is 1.",
      set: [[5,1]] },
    // 3
    { hint: "5 = 1 × 5, so B1 (above the 5) is 5.",
      set: [[0,5]] },
    // 4
    { hint: "The product 10 at D5 can not follow the rules with 1, 3 or 4 at D1. D1 is 2 or 5.\nThe top numbers (each once) can not follow the rules with 2, 4 or 5 at C1. C1 is 1 or 3.\nThe top numbers (each once) can not follow the rules with 5 at D1. So D1 is 2.",
      set: [[2,2]] },
    // 5
    { hint: "10 = 2 × 5, so A5 (left of the 10) is 5.",
      set: [[8,5]] },
    // 6
    { hint: "The product 2 at C4 can not follow the rules with 3, 4 or 5 at C1. C1 is 1 or 2.\nThe top numbers (each once) can not follow the rules with 2 at C1. So C1 is 1.",
      set: [[1,1]] },
    // 7
    { hint: "2 = 1 × 2, so A4 (left of the 2) is 2.",
      set: [[7,2]] },
    // 8
    { hint: "4 = 1 × 4, so A6 (left of the 4) is 4.",
      set: [[9,4]] },
    // 9
    { hint: "The top numbers (each once) can not follow the rules with 1, 2, 4 or 5 at F1. So F1 is 3.",
      set: [[4,3]] },
    // 10
    { hint: "The left numbers (each once) can not follow the rules with 1, 2, 4 or 5 at A3. So A3 is 3.",
      set: [[6,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
