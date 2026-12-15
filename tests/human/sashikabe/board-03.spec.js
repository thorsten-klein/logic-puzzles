// Sashikabe, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sashikabe', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic2FzaGlrYWJlIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMCwxLDAsMCw0MiwwLDAsMCwwLDAsMCwwLDAsNDAsMCwwLDAsMCwwLDAsMCwwLDAsMCw0LDQyLDAsMCwwLDAsMCwwLDAsMCw0LDAifX0',
  steps: [
    // 1
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[0,1]] },
    // 2
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[5,1]] },
    // 3
    { hint: "Suppose A2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a shaded cell.",
      set: [[6,1]] },
    // 4
    { hint: "Suppose F2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F2 must be a shaded cell.",
      set: [[11,1]] },
    // 5
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[8,1]] },
    // 6
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[9,1]] },
    // 7
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[10,1]] },
    // 8
    { hint: "Suppose C1 is a shaded cell.\nThen D1 is a white cell, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 9
    { hint: "Suppose D1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a white cell.",
      set: [[3,2]] },
    // 10
    { hint: "Suppose B2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a white cell.",
      set: [[7,2]] },
    // 11
    { hint: "Suppose A3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a shaded cell.",
      set: [[12,1]] },
    // 12
    { hint: "Suppose C3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a shaded cell.",
      set: [[14,1]] },
    // 13
    { hint: "No 2×2 block may be all shaded.",
      set: [[15,2]] },
    // 14
    { hint: "Suppose A4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a shaded cell.",
      set: [[18,1]] },
    // 15
    { hint: "Suppose B4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a shaded cell.",
      set: [[19,1]] },
    // 16
    { hint: "Suppose C4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a shaded cell.",
      set: [[20,1]] },
    // 17
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[17,1]] },
    // 18
    { hint: "No 2×2 block may be all shaded.",
      set: [[16,2]] },
    // 19
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[22,1]] },
    // 20
    { hint: "Suppose D4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a white cell.",
      set: [[21,2]] },
    // 21
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[23,1]] },
    // 22
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[26,1]] },
    // 23
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[27,1]] },
    // 24
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[29,1]] },
    // 25
    { hint: "No 2×2 block may be all shaded.",
      set: [[28,2]] },
    // 26
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[31,1]] },
    // 27
    { hint: "Suppose A6 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A6 must be a white cell.",
      set: [[30,2]] },
    // 28
    { hint: "Suppose C6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C6 must be a shaded cell.",
      set: [[32,1]] },
    // 29
    { hint: "No 2×2 block may be all shaded.",
      set: [[33,2]] },
    // 30
    { hint: "Suppose F6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F6 must be a shaded cell.",
      set: [[35,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
