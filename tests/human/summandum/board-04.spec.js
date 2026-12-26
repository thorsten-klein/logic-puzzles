// Summandum, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('summandum', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic3VtbWFuZHVtIiwiZCI6eyJuIjo2LCJnIjoiMCwwLDAsMCw5LDAsMCwxMCwwLDAsMCw1LDYsMCwwLDQsMCwyLDAsOCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCw1LDAsMCwwIn19',
  steps: [
    // 1
    { hint: "The sum 2 at G4 can not follow the rules with 2, 3, 4, 5 or 6 at G1. So G1 is 1.\nThe sum 2 at G4 can not follow the rules with 2, 3, 4, 5 or 6 at A4. So A4 is 1.",
      set: [[8,1]] },
    // 2
    { hint: "6 = 1 + 5, so B1 (above the 6) is 5.",
      set: [[0,5]] },
    // 3
    { hint: "4 = 1 + 3, so E1 (above the 4) is 3.",
      set: [[3,3]] },
    // 4
    { hint: "2 = 1 + 1, so G1 (above the 2) is 1.",
      set: [[5,1]] },
    // 5
    { hint: "5 = 1 + 4, so A3 (left of the 5) is 4.",
      set: [[7,4]] },
    // 6
    { hint: "10 = 4 + 6, so C1 (above the 10) is 6.",
      set: [[1,6]] },
    // 7
    { hint: "8 = 6 + 2, so A5 (left of the 8) is 2.",
      set: [[9,2]] },
    // 8
    { hint: "The sum 9 at F2 can not follow the rules with 1 or 2 at F1. F1 is 3, 4, 5 or 6.\nThe top numbers (each once) can not follow the rules with 1, 3, 4, 5 or 6 at D1. So D1 is 2.",
      set: [[2,2]] },
    // 9
    { hint: "5 = 2 + 3, so A7 (left of the 5) is 3.",
      set: [[11,3]] },
    // 10
    { hint: "The top numbers (each once) can not follow the rules with 1, 2, 3, 5 or 6 at F1. So F1 is 4.",
      set: [[4,4]] },
    // 11
    { hint: "9 = 4 + 5, so A2 (left of the 9) is 5.",
      set: [[6,5]] },
    // 12
    { hint: "The left numbers (each once) can not follow the rules with 1, 2, 3, 4 or 5 at A6. So A6 is 6.",
      set: [[10,6]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
