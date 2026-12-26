// Summandum, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('summandum', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoic3VtbWFuZHVtIiwiZCI6eyJuIjo3LCJnIjoiMTEsMCw1LDAsMCwwLDAsMCwwLDAsOCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCw2LDAsMCwwLDAsMCwxMSwwLDAsOSwwLDAsMCwwLDAsMCwwLDYsMCwxMywxMCwwLDAsMCwxMSwwIn19',
  steps: [
    // 1
    { hint: "The sum 11 at B2 can not follow the rules with 1, 2 or 3 at B1. B1 is 4, 5, 6 or 7.\nThe sum 11 at B2 can not follow the rules with 1, 2 or 3 at A2. A2 is 4, 5, 6 or 7.\nThe sum 5 at D2 can not follow the rules with 2, 3, 4, 5, 6 or 7 at D1. So D1 is 1.",
      set: [[2,1]] },
    // 2
    { hint: "5 = 1 + 4, so A2 (left of the 5) is 4.",
      set: [[7,4]] },
    // 3
    { hint: "11 = 4 + 7, so B1 (above the 11) is 7.",
      set: [[0,7]] },
    // 4
    { hint: "6 = 1 + 5, so A5 (left of the 6) is 5.",
      set: [[10,5]] },
    // 5
    { hint: "13 = 7 + 6, so A8 (left of the 13) is 6.",
      set: [[13,6]] },
    // 6
    { hint: "10 = 6 + 4, so C1 (above the 10) is 4.",
      set: [[1,4]] },
    // 7
    { hint: "11 = 4 + 7, so A6 (left of the 11) is 7.",
      set: [[11,7]] },
    // 8
    { hint: "9 = 7 + 2, so F1 (above the 9) is 2.",
      set: [[4,2]] },
    // 9
    { hint: "11 = 6 + 5, so G1 (above the 11) is 5.",
      set: [[5,5]] },
    // 10
    { hint: "6 = 5 + 1, so A7 (left of the 6) is 1.",
      set: [[12,1]] },
    // 11
    { hint: "The top numbers (each once) can not follow the rules with 1, 2, 4, 5 or 7 at E1. E1 is 3 or 6.\nThe left numbers (each once) can not follow the rules with 1, 4, 5, 6 or 7 at A3. A3 is 2 or 3.\nThe sum 8 at E3 can not follow the rules with 3 at E1. So E1 is 6.",
      set: [[3,6]] },
    // 12
    { hint: "8 = 6 + 2, so A3 (left of the 8) is 2.",
      set: [[8,2]] },
    // 13
    { hint: "The top numbers (each once) can not follow the rules with 1, 2, 4, 5, 6 or 7 at H1. So H1 is 3.",
      set: [[6,3]] },
    // 14
    { hint: "The left numbers (each once) can not follow the rules with 1, 2, 4, 5, 6 or 7 at A4. So A4 is 3.",
      set: [[9,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
