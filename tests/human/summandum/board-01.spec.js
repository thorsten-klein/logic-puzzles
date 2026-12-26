// Summandum, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('summandum', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoic3VtbWFuZHVtIiwiZCI6eyJuIjo0LCJnIjoiMCwwLDAsNSwwLDAsMCwwLDAsMCw0LDAsMCw1LDIsMCJ9fQ',
  steps: [
    // 1
    { hint: "The sum 2 at D5 can not follow the rules with 2, 3 or 4 at D1. So D1 is 1.",
      set: [[2,1]] },
    // 2
    { hint: "4 = 1 + 3, so A4 (left of the 4) is 3.",
      set: [[6,3]] },
    // 3
    { hint: "2 = 1 + 1, so A5 (left of the 2) is 1.",
      set: [[7,1]] },
    // 4
    { hint: "5 = 1 + 4, so C1 (above the 5) is 4.",
      set: [[1,4]] },
    // 5
    { hint: "The left numbers (each once) can not follow the rules with 1 or 3 at A2. A2 is 2 or 4.\nThe sum 5 at E2 can not follow the rules with 2 or 4 at E1. E1 is 1 or 3.\nThe top numbers (each once) can not follow the rules with 1, 3 or 4 at B1. So B1 is 2.",
      set: [[0,2]] },
    // 6
    { hint: "The top numbers (each once) can not follow the rules with 1, 2 or 4 at E1. So E1 is 3.",
      set: [[3,3]] },
    // 7
    { hint: "5 = 3 + 2, so A2 (left of the 5) is 2.",
      set: [[4,2]] },
    // 8
    { hint: "The left numbers (each once) can not follow the rules with 1, 2 or 3 at A3. So A3 is 4.",
      set: [[5,4]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
