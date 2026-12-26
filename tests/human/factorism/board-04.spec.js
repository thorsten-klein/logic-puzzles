// Factorism, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('factorism', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiZmFjdG9yaXNtIiwiZCI6eyJuIjo3LCJnIjoiMCwwLDAsMCwzNSwwLDUsMCwwLDAsMCwwLDAsMywwLDEyLDAsMCwwLDQsMCwwLDAsMjQsMCwwLDAsMCwyMSwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMjQsMCwwLDAsMCwwIiwicHJlc2V0IjoiMCwwLDAsMCwwLDIsMCwwLDAsMCwwLDAsMCwwIn19',
  steps: [
    // 1
    { hint: "4 = 2 × 2, so A4 (left of the 4) is 2.",
      set: [[9,2]] },
    // 2
    { hint: "12 = 2 × 6, so C1 (above the 12) is 6.",
      set: [[1,6]] },
    // 3
    { hint: "24 = 6 × 4, so A8 (left of the 24) is 4.",
      set: [[13,4]] },
    // 4
    { hint: "The product 24 at D5 can not follow the rules with 1, 2, 3, 5 or 7 at D1. D1 is 4 or 6.\nThe top numbers (each once) can not follow the rules with 2, 4 or 6 at B1. B1 is 1, 3, 5 or 7.\nThe top numbers (each once) can not follow the rules with 6 at D1. So D1 is 4.",
      set: [[2,4]] },
    // 5
    { hint: "24 = 4 × 6, so A5 (left of the 24) is 6.",
      set: [[10,6]] },
    // 6
    { hint: "The product 35 at F2 can not follow the rules with 1, 2, 3, 4 or 6 at F1. F1 is 5 or 7.\nThe product 35 at F2 can not follow the rules with 1, 2, 3, 4 or 6 at A2. A2 is 5 or 7.\nThe product 5 at H2 can not follow the rules with 2, 3, 4, 5, 6 or 7 at H1. So H1 is 1.",
      set: [[6,1]] },
    // 7
    { hint: "5 = 1 × 5, so A2 (left of the 5) is 5.",
      set: [[7,5]] },
    // 8
    { hint: "35 = 5 × 7, so F1 (above the 35) is 7.",
      set: [[4,7]] },
    // 9
    { hint: "3 = 1 × 3, so A3 (left of the 3) is 3.",
      set: [[8,3]] },
    // 10
    { hint: "The product 21 at B6 can not follow the rules with 1, 2, 4, 5 or 6 at B1. B1 is 3 or 7.\nThe top numbers (each once) can not follow the rules with 7 at B1. So B1 is 3.",
      set: [[0,3]] },
    // 11
    { hint: "21 = 3 × 7, so A6 (left of the 21) is 7.",
      set: [[11,7]] },
    // 12
    { hint: "The top numbers (each once) can not follow the rules with 1, 2, 3, 4, 6 or 7 at E1. So E1 is 5.",
      set: [[3,5]] },
    // 13
    { hint: "The left numbers (each once) can not follow the rules with 2, 3, 4, 5, 6 or 7 at A7. So A7 is 1.",
      set: [[12,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
