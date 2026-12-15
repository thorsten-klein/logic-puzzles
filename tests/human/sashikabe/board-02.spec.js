// Sashikabe, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sashikabe', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic2FzaGlrYWJlIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMSwwLDAsMCwxLDQyLDAsMCwwLDAsMCwwLDAsMCw0MSwwLDAsMCwwLDQzLDQsMCw0MSwwLDQxLDAsMCwwLDQsNDIsMCwwLDAsMCwwLDAifX0',
  steps: [
    // 1
    { hint: "Suppose B3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a shaded cell.",
      set: [[13,1]] },
    // 2
    { hint: "Suppose D3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a shaded cell.",
      set: [[15,1]] },
    // 3
    { hint: "Suppose B2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a shaded cell.",
      set: [[7,1]] },
    // 4
    { hint: "Suppose D2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a shaded cell.",
      set: [[9,1]] },
    // 5
    { hint: "Suppose A4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a shaded cell.",
      set: [[18,1]] },
    // 6
    { hint: "Suppose A3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a shaded cell.",
      set: [[12,1]] },
    // 7
    { hint: "No 2×2 block may be all shaded.",
      set: [[6,2]] },
    // 8
    { hint: "Suppose B1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 9
    { hint: "Suppose C2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a shaded cell.",
      set: [[8,1]] },
    // 10
    { hint: "Suppose D4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a shaded cell.",
      set: [[21,1]] },
    // 11
    { hint: "Suppose F4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F4 must be a shaded cell.",
      set: [[23,1]] },
    // 12
    { hint: "Suppose F3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F3 must be a shaded cell.",
      set: [[17,1]] },
    // 13
    { hint: "Suppose B5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a shaded cell.",
      set: [[25,1]] },
    // 14
    { hint: "Suppose D5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a shaded cell.",
      set: [[27,1]] },
    // 15
    { hint: "Suppose A6 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A6 must be a white cell.",
      set: [[30,2]] },
    // 16
    { hint: "Suppose B6 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B6 must be a white cell.",
      set: [[31,2]] },
    // 17
    { hint: "Suppose C5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be a shaded cell.",
      set: [[26,1]] },
    // 18
    { hint: "Suppose F6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F6 must be a shaded cell.",
      set: [[35,1]] },
    // 19
    { hint: "Suppose D6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D6 must be a shaded cell.",
      set: [[33,1]] },
    // 20
    { hint: "No 2×2 block may be all shaded.",
      set: [[32,2]] },
    // 21
    { hint: "Suppose E6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be a shaded cell.",
      set: [[34,1]] },
    // 22
    { hint: "Suppose E2 is a shaded cell.\nThen E3 is a white cell, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a white cell.",
      set: [[10,2]] },
    // 23
    { hint: "Suppose F2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F2 must be a shaded cell.",
      set: [[11,1]] },
    // 24
    { hint: "Suppose E3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a shaded cell.",
      set: [[16,1]] },
    // 25
    { hint: "Suppose C1 is a shaded cell.\nThen D1 is a white cell, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 26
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
