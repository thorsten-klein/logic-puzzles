// Sashikabe, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sashikabe', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic2FzaGlrYWJlIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMCwwLDAsMCw0MiwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDQwLDAsMCwwLDQyLDAsMCJ9fQ',
  steps: [
    // 1
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[6,1]] },
    // 2
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[7,1]] },
    // 3
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[8,1]] },
    // 4
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[9,1]] },
    // 5
    { hint: "Suppose D1 is a shaded cell.\nThen C1 is a white cell, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a white cell.",
      set: [[3,2]] },
    // 6
    { hint: "Suppose B1 is a shaded cell.\nThen C1 is a white cell, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 7
    { hint: "Suppose C1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 8
    { hint: "Suppose A1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 9
    { hint: "Suppose A2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a white cell.",
      set: [[5,2]] },
    // 10
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[10,1]] },
    // 11
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[11,1]] },
    // 12
    { hint: "No 2×2 block may be all shaded.",
      set: [[12,2]] },
    // 13
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[14,1]] },
    // 14
    { hint: "No 2×2 block may be all shaded.",
      set: [[13,2]] },
    // 15
    { hint: "Suppose C4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a shaded cell.",
      set: [[17,1]] },
    // 16
    { hint: "Suppose B4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a shaded cell.",
      set: [[16,1]] },
    // 17
    { hint: "No 2×2 block may be all shaded.",
      set: [[15,2]] },
    // 18
    { hint: "Suppose E4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a shaded cell.",
      set: [[19,1]] },
    // 19
    { hint: "Suppose A5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a white cell.",
      set: [[20,2]] },
    // 20
    { hint: "Suppose B5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a white cell.",
      set: [[21,2]] },
    // 21
    { hint: "Suppose D5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a shaded cell.",
      set: [[23,1]] },
    // 22
    { hint: "Suppose E5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a shaded cell.",
      set: [[24,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
