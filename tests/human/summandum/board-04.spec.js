// Summandum, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('summandum', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic3VtbWFuZHVtIiwiZCI6eyJuIjo2LCJnIjoiMCwwLDAsOSwwLDAsNCwwLDMsMCwwLDYsMCwwLDgsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwxMCwwLDAsMCw0LDAsMCwwIn19',
  steps: [
    // 1
    { hint: "The sum 8 at D4 can not follow the rules with 1 at D1. So D1 is 2.",
      set: [[2,2]] },
    // 2
    { hint: "3 = 2 + 1, so A3 (left of the 3) is 1.",
      set: [[7,1]] },
    // 3
    { hint: "4 = 1 + 3, so B1 (above the 4) is 3.",
      set: [[0,3]] },
    // 4
    { hint: "6 = 1 + 5, so G1 (above the 6) is 5.",
      set: [[5,5]] },
    // 5
    { hint: "8 = 2 + 6, so A4 (left of the 8) is 6.",
      set: [[8,6]] },
    // 6
    { hint: "4 = 2 + 2, so A7 (left of the 4) is 2.",
      set: [[11,2]] },
    // 7
    { hint: "The top numbers (each once) can not follow the rules with 2, 3, 4, 5 or 6 at C1. So C1 is 1.",
      set: [[1,1]] },
    // 8
    { hint: "The sum 10 at F6 can not follow the rules with 4 at F1. So F1 is 6.",
      set: [[4,6]] },
    // 9
    { hint: "10 = 6 + 4, so A6 (left of the 10) is 4.",
      set: [[10,4]] },
    // 10
    { hint: "The top numbers (each once) can not follow the rules with 3, 5 or 6 at E1. So E1 is 4.",
      set: [[3,4]] },
    // 11
    { hint: "9 = 4 + 5, so A2 (left of the 9) is 5.",
      set: [[6,5]] },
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
