// Usowan, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('usowan', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoidXNvd2FuIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMDAwMTAxMDIwMjAwMDEwMTAyMDIwMDAzMDMwMjAyMDQwNDA0MDUwNTA0MDQwNDA2MDYiLCJuIjoiMzAuLjQxLjEwMTEzMC4uLjExMDIwLi4wMCJ9fQ',
  steps: [
    // 1
    { hint: "Suppose B2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a shaded cell.",
      set: [[6,1]] },
    // 2
    { hint: "Suppose E3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a shaded cell.",
      set: [[14,1]] },
    // 3
    { hint: "Shaded cells must never touch by a side.",
      set: [[13,2]] },
    // 4
    { hint: "Suppose A4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a shaded cell.",
      set: [[15,1]] },
    // 5
    { hint: "Suppose C5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be a shaded cell.",
      set: [[22,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
