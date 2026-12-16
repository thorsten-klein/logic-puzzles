// Usowan, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('usowan', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoidXNvd2FuIiwiZCI6eyJyIjo0LCJjIjo0LCJnIjoiMDAwMDAxMDEwMDAwMDEwMTAyMDIwMTAxMDIwMjAzMDMiLCJuIjoiMDIwLi4uMC40MS4uMS4xMCJ9fQ',
  steps: [
    // 1
    { hint: "Suppose B4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a shaded cell.",
      set: [[13,1]] },
    // 2
    { hint: "Suppose A2 is a shaded cell.\nThen B2 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a white cell.",
      set: [[4,2]] },
    // 3
    { hint: "Suppose B2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a white cell.",
      set: [[5,2]] },
    // 4
    { hint: "Suppose C3 is a shaded cell.\nThen D3 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a white cell.",
      set: [[10,2]] },
    // 5
    { hint: "Suppose D3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a shaded cell.",
      set: [[11,1]] },
    // 6
    { hint: "Shaded cells must never touch by a side.",
      set: [[7,2]] },
    // 7
    { hint: "Suppose D1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a shaded cell.",
      set: [[3,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
