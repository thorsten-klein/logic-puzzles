// Fobidoshi, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('fobidoshi', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZm9iaWRvc2hpIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMDAxMDAwMTExMDAwMTEwMDAwMTAxMDAwMSJ9fQ',
  steps: [
    // 1
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[17,2]] },
    // 2
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[3,2]] },
    // 3
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[5,2]] },
    // 4
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[9,2]] },
    // 5
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[23,2]] },
    // 6
    { hint: "Suppose E1 is a circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be an empty cell.",
      set: [[4,2]] },
    // 7
    { hint: "Suppose B3 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a circle.",
      set: [[11,1]] },
    // 8
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[10,2]] },
    // 9
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[14,2]] },
    // 10
    { hint: "Suppose B4 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a circle.",
      set: [[16,1]] },
    // 11
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[1,2]] },
    // 12
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[21,2]] },
    // 13
    { hint: "Suppose A1 is a circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be an empty cell.",
      set: [[0,2]] },
    // 14
    { hint: "Suppose A4 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a circle.",
      set: [[15,1]] },
    // 15
    { hint: "Suppose E4 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a circle.",
      set: [[19,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
