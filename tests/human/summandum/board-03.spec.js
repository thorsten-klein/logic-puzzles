// Summandum, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('summandum', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic3VtbWFuZHVtIiwiZCI6eyJuIjo2LCJnIjoiMCwwLDksNywwLDAsMCwwLDAsMCw1LDAsMCw3LDAsMCw2LDAsMCwwLDAsMCwwLDAsMCwwLDgsMCwwLDAsNiwwLDAsMCw4LDEwIn19',
  steps: [
    // 1
    { hint: "The top numbers (each once) can not follow the rules with 4 at C1. So C1 is 5.",
      set: [[1,5]] },
    // 2
    { hint: "7 = 5 + 2, so A4 (left of the 7) is 2.",
      set: [[8,2]] },
    // 3
    { hint: "6 = 2 + 4, so F1 (above the 6) is 4.",
      set: [[4,4]] },
    // 4
    { hint: "5 = 4 + 1, so A3 (left of the 5) is 1.",
      set: [[7,1]] },
    // 5
    { hint: "8 = 4 + 4, so A7 (left of the 8) is 4.",
      set: [[11,4]] },
    // 6
    { hint: "6 = 4 + 2, so B1 (above the 6) is 2.",
      set: [[0,2]] },
    // 7
    { hint: "10 = 4 + 6, so G1 (above the 10) is 6.",
      set: [[5,6]] },
    // 8
    { hint: "The top numbers (each once) can not follow the rules with 4, 5 or 6 at D1. So D1 is 3.",
      set: [[2,3]] },
    // 9
    { hint: "9 = 3 + 6, so A2 (left of the 9) is 6.",
      set: [[6,6]] },
    // 10
    { hint: "7 = 6 + 1, so E1 (above the 7) is 1.",
      set: [[3,1]] },
    // 11
    { hint: "8 = 3 + 5, so A6 (left of the 8) is 5.",
      set: [[10,5]] },
    // 12
    { hint: "The left numbers (each once) can not follow the rules with 1, 2, 4, 5 or 6 at A5. So A5 is 3.",
      set: [[9,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
