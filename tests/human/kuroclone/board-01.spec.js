// Kuroclone, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kuroclone', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoia3Vyb2Nsb25lIiwiZCI6eyJyIjo0LCJjIjo0LCJnIjoiMDAwMDAxMDEwMDAwMDEwMTAwMDAwMTAxMDAwMTAxMDEiLCJuIjoiMCwwLDAsMCwwLDM0LDAsMCwwLDEzLDAsMCwwLDAsMCwwIn19',
  steps: [
    // 1
    { hint: "The arrow points to a shaded cell.",
      set: [[6,1]] },
    // 2
    { hint: "The arrow points to a shaded cell.",
      set: [[8,1]] },
    // 3
    { hint: "Suppose A2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a white cell.",
      set: [[4,2]] },
    // 4
    { hint: "Suppose A4 is a shaded cell.\nThen B4 is a white cell, since shaded cells in different rooms never touch.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a white cell.",
      set: [[12,2]] },
    // 5
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[0,1]] },
    // 6
    { hint: "Suppose B1 is a shaded cell.\nThen C1 is a white cell, since shaded cells in different rooms never touch.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 7
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[2,1]] },
    // 8
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[3,1]] },
    // 9
    { hint: "Suppose D2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a white cell.",
      set: [[7,2]] },
    // 10
    { hint: "Suppose C3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a white cell.",
      set: [[10,2]] },
    // 11
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[11,1]] },
    // 12
    { hint: "Suppose D4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a shaded cell.",
      set: [[15,1]] },
    // 13
    { hint: "Suppose C4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a shaded cell.",
      set: [[14,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
