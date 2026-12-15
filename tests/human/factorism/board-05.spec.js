// Factorism, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('factorism', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiZmFjdG9yaXNtIiwiZCI6eyJuIjo4LCJnIjoiMCw0OSw0MiwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwxNiwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwxMCwwLDAsMCwzLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDEwLDAsMCwwLDAsMCwwLDAsMTYsMCwwLDAsMCwwLDAsMCwwLDE4LDAifX0',
  steps: [
    // 1
    { hint: "The product 49 at C2 can not follow the rules with 1, 2, 3, 4, 5, 6 or 8 at C1. So C1 is 7.",
      set: [[1,7]] },
    // 2
    { hint: "49 = 7 × 7, so A2 (left of the 49) is 7.",
      set: [[8,7]] },
    // 3
    { hint: "42 = 7 × 6, so D1 (above the 42) is 6.",
      set: [[2,6]] },
    // 4
    { hint: "The product 10 at G7 can not follow the rules with 1, 3, 4, 6, 7 or 8 at G1. G1 is 2 or 5.\nThe product 16 at G8 can not follow the rules with 5 at G1. So G1 is 2.",
      set: [[5,2]] },
    // 5
    { hint: "10 = 2 × 5, so A7 (left of the 10) is 5.",
      set: [[13,5]] },
    // 6
    { hint: "16 = 2 × 8, so A8 (left of the 16) is 8.",
      set: [[14,8]] },
    // 7
    { hint: "The product 16 at I3 can not follow the rules with 1, 3, 5, 6 or 7 at I1. I1 is 2, 4 or 8.\nThe product 10 at F5 can not follow the rules with 1, 3, 4, 6, 7 or 8 at F1. F1 is 2 or 5.\nThe product 3 at B6 can not follow the rules with 2, 4, 5, 6, 7 or 8 at B1. B1 is 1 or 3.\nThe product 18 at H9 can not follow the rules with 1, 2, 4, 5, 7 or 8 at H1. H1 is 3 or 6.\nThe top numbers (each once) can not follow the rules with 3 at B1. So B1 is 1.",
      set: [[0,1]] },
    // 8
    { hint: "3 = 1 × 3, so A6 (left of the 3) is 3.",
      set: [[12,3]] },
    // 9
    { hint: "The product 16 at I3 can not follow the rules with 1, 3, 5, 6 or 7 at I1. I1 is 2, 4 or 8.\nThe product 10 at F5 can not follow the rules with 1, 3, 4, 6, 7 or 8 at F1. F1 is 2 or 5.\nThe product 18 at H9 can not follow the rules with 1, 2, 4, 5, 7 or 8 at H1. H1 is 3 or 6.\nThe top numbers (each once) can not follow the rules with 1, 2, 3, 5, 6 or 7 at E1. E1 is 4 or 8.\nThe top numbers (each once) can not follow the rules with 2 at F1. So F1 is 5.",
      set: [[4,5]] },
    // 10
    { hint: "10 = 5 × 2, so A5 (left of the 10) is 2.",
      set: [[11,2]] },
    // 11
    { hint: "The product 16 at I3 can not follow the rules with 1, 3, 5, 6 or 7 at I1. I1 is 2, 4 or 8.\nThe product 18 at H9 can not follow the rules with 1, 2, 4, 5, 7 or 8 at H1. H1 is 3 or 6.\nThe top numbers (each once) can not follow the rules with 1, 2, 3, 5, 6 or 7 at E1. E1 is 4 or 8.\nThe top numbers (each once) can not follow the rules with 6 at H1. So H1 is 3.",
      set: [[6,3]] },
    // 12
    { hint: "18 = 3 × 6, so A9 (left of the 18) is 6.",
      set: [[15,6]] },
    // 13
    { hint: "The product 16 at I3 can not follow the rules with 1, 3, 5, 6 or 7 at I1. I1 is 2, 4 or 8.\nThe product 16 at I3 can not follow the rules with 1, 3, 5, 6 or 7 at A3. A3 is 2, 4 or 8.\nThe left numbers (each once) can not follow the rules with 2 or 8 at A3. So A3 is 4.",
      set: [[9,4]] },
    // 14
    { hint: "16 = 4 × 4, so I1 (above the 16) is 4.",
      set: [[7,4]] },
    // 15
    { hint: "The top numbers (each once) can not follow the rules with 1, 2, 3, 4, 5, 6 or 7 at E1. So E1 is 8.",
      set: [[3,8]] },
    // 16
    { hint: "The left numbers (each once) can not follow the rules with 2, 3, 4, 5, 6, 7 or 8 at A4. So A4 is 1.",
      set: [[10,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
