// Summandum, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('summandum', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoic3VtbWFuZHVtIiwiZCI6eyJuIjo3LCJnIjoiMCwwLDYsMCw0LDAsMCwwLDEwLDAsMCwwLDAsMCwwLDAsMCw3LDAsMCwwLDAsMCwwLDAsMCw5LDAsMCwwLDAsMCwwLDAsMCw1LDAsMCwwLDAsMCwwLDAsMCwwLDksMCw2LDAifX0',
  steps: [
    // 1
    { hint: "The top numbers (each once) can not follow the rules with 5 at E1. So E1 is 6.",
      set: [[3,6]] },
    // 2
    { hint: "7 = 6 + 1, so A4 (left of the 7) is 1.",
      set: [[9,1]] },
    // 3
    { hint: "9 = 6 + 3, so A8 (left of the 9) is 3.",
      set: [[13,3]] },
    // 4
    { hint: "6 = 3 + 3, so G1 (above the 6) is 3.",
      set: [[5,3]] },
    // 5
    { hint: "9 = 3 + 6, so A5 (left of the 9) is 6.",
      set: [[10,6]] },
    // 6
    { hint: "The left numbers (each once) can not follow the rules with 1 or 3 at A2. So A2 is 2.",
      set: [[7,2]] },
    // 7
    { hint: "6 = 2 + 4, so D1 (above the 6) is 4.",
      set: [[2,4]] },
    // 8
    { hint: "4 = 2 + 2, so F1 (above the 4) is 2.",
      set: [[4,2]] },
    // 9
    { hint: "The top numbers (each once) can not follow the rules with 2, 3 or 4 at B1. So B1 is 1.",
      set: [[0,1]] },
    // 10
    { hint: "5 = 1 + 4, so A7 (left of the 5) is 4.",
      set: [[12,4]] },
    // 11
    { hint: "The sum 10 at C3 can not follow the rules with 7 at C1. So C1 is 5.",
      set: [[1,5]] },
    // 12
    { hint: "10 = 5 + 5, so A3 (left of the 10) is 5.",
      set: [[8,5]] },
    // 13
    { hint: "The top numbers (each once) can not follow the rules with 1, 2, 3, 4, 5 or 6 at H1. So H1 is 7.",
      set: [[6,7]] },
    // 14
    { hint: "The left numbers (each once) can not follow the rules with 1, 2, 3, 4, 5 or 6 at A6. So A6 is 7.",
      set: [[11,7]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
