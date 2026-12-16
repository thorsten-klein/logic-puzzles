// Summandum, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('summandum', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic3VtbWFuZHVtIiwiZCI6eyJuIjo1LCJnIjoiMCw1LDAsMCwwLDAsMCwwLDYsMCwwLDAsMCwwLDksMCwwLDAsMCwwLDAsMCwyLDAsNiJ9fQ',
  steps: [
    // 1
    { hint: "The sum 2 at D6 can not follow the rules with 2, 3, 4 or 5 at D1. So D1 is 1.",
      set: [[2,1]] },
    // 2
    { hint: "2 = 1 + 1, so A6 (left of the 2) is 1.",
      set: [[9,1]] },
    // 3
    { hint: "6 = 1 + 5, so F1 (above the 6) is 5.",
      set: [[4,5]] },
    // 4
    { hint: "9 = 5 + 4, so A4 (left of the 9) is 4.",
      set: [[7,4]] },
    // 5
    { hint: "The left numbers (each once) can not follow the rules with 2 or 3 at A5. So A5 is 5.",
      set: [[8,5]] },
    // 6
    { hint: "Suppose C1 is 3. Then:\nThe sum 5 at C2 can not follow the rules with 3 at A2. So A2 is 2.\nThe top numbers (each once) can not follow the rules with 3 or 4 at B1. So B1 is 2.\nThe top numbers (each once) can not follow the rules with 3 at E1. So E1 is 4.\nThe left numbers (each once) can not follow the rules with 2 at A3. So A3 is 3.\nNow the sum 6 at E3 can not be filled by the rules.\nSo C1 is not 3.\nSo C1 is 2.",
      set: [[1,2]] },
    // 7
    { hint: "5 = 2 + 3, so A2 (left of the 5) is 3.",
      set: [[5,3]] },
    // 8
    { hint: "The left numbers (each once) can not follow the rules with 1, 3, 4 or 5 at A3. So A3 is 2.",
      set: [[6,2]] },
    // 9
    { hint: "6 = 2 + 4, so E1 (above the 6) is 4.",
      set: [[3,4]] },
    // 10
    { hint: "The top numbers (each once) can not follow the rules with 1, 2, 4 or 5 at B1. So B1 is 3.",
      set: [[0,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
