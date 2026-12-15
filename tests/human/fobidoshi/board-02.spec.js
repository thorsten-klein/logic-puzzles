// Fobidoshi, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('fobidoshi', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZm9iaWRvc2hpIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMDAwMDExMDAwMTExMDAwMDExMDExMDAwMTExMDAwMTExMDAwIn19',
  steps: [
    // 1
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[22,2]] },
    // 2
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[23,2]] },
    // 3
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[8,2]] },
    // 4
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[13,2]] },
    // 5
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[14,2]] },
    // 6
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[27,2]] },
    // 7
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[33,2]] },
    // 8
    { hint: "Suppose E5 is a circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be an empty cell.",
      set: [[28,2]] },
    // 9
    { hint: "Suppose F5 is a circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F5 must be an empty cell.",
      set: [[29,2]] },
    // 10
    { hint: "Suppose E6 is a circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be an empty cell.",
      set: [[34,2]] },
    // 11
    { hint: "Suppose F6 is a circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F6 must be an empty cell.",
      set: [[35,2]] },
    // 12
    { hint: "Suppose A4 is a circle.\nThen A3 and D4 are empty cells, since four circles in a line are not allowed. This cell stays empty.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be an empty cell.",
      set: [[18,2]] },
    // 13
    { hint: "Suppose D3 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a circle.",
      set: [[15,1]] },
    // 14
    { hint: "Suppose D4 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a circle.",
      set: [[21,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
