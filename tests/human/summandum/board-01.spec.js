// Summandum, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('summandum', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoic3VtbWFuZHVtIiwiZCI6eyJuIjo0LCJnIjoiMCwwLDYsNCwwLDAsMCwwLDAsMCwwLDYsNiwwLDAsMCJ9fQ',
  steps: [
    // 1
    { hint: "The sum 6 at E4 can not follow the rules with 1 at E1. So E1 is 2.",
      set: [[3,2]] },
    // 2
    { hint: "4 = 2 + 2, so A2 (left of the 4) is 2.",
      set: [[4,2]] },
    // 3
    { hint: "6 = 2 + 4, so D1 (above the 6) is 4.",
      set: [[2,4]] },
    // 4
    { hint: "6 = 2 + 4, so A4 (left of the 6) is 4.",
      set: [[6,4]] },
    // 5
    { hint: "The top numbers (each once) can not follow the rules with 2 or 4 at B1. So B1 is 3.",
      set: [[0,3]] },
    // 6
    { hint: "6 = 3 + 3, so A5 (left of the 6) is 3.",
      set: [[7,3]] },
    // 7
    { hint: "The top numbers (each once) can not follow the rules with 2, 3 or 4 at C1. So C1 is 1.",
      set: [[1,1]] },
    // 8
    { hint: "The left numbers (each once) can not follow the rules with 2, 3 or 4 at A3. So A3 is 1.",
      set: [[5,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
