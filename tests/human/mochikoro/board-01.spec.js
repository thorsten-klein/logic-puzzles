// Mochikoro, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mochikoro', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibW9jaGlrb3JvIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMDAwMTAwMDQwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMTAxMDAwMDAyMDAifX0',
  steps: [
    // 1
    { hint: "Suppose A1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a shaded cell.",
      set: [[0,1]] },
    // 2
    { hint: "Suppose C1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a shaded cell.",
      set: [[2,1]] },
    // 3
    { hint: "Suppose E3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a shaded cell.",
      set: [[14,1]] },
    // 4
    { hint: "Suppose D2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a white cell.",
      set: [[8,2]] },
    // 5
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[7,1]] },
    // 6
    { hint: "Suppose A4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a shaded cell.",
      set: [[15,1]] },
    // 7
    { hint: "Suppose B2 is a white cell.\nThen A2 is a shaded cell, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a shaded cell.",
      set: [[6,1]] },
    // 8
    { hint: "Suppose A2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a white cell.",
      set: [[5,2]] },
    // 9
    { hint: "Suppose B5 is a white cell.\nThen B4 is a shaded cell, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a shaded cell.",
      set: [[21,1]] },
    // 10
    { hint: "Suppose B4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a white cell.",
      set: [[16,2]] },
    // 11
    { hint: "Suppose D4 is a white cell.\nThen D3 is a shaded cell, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nThen E5 is a white cell, since white areas are rectangles. Three white cells in a 2×2 block need the fourth.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a shaded cell.",
      set: [[18,1]] },
    // 12
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[24,1]] },
    // 13
    { hint: "Suppose C5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be a white cell.",
      set: [[22,2]] },
    // 14
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[17,1]] },
    // 15
    { hint: "Suppose B3 is a white cell.\nThen A3 and C3 are shaded cells, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nThen D3 is a white cell, since a 2×2 block may not be fully shaded.\nThen E2 and E1 are shaded cells, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a shaded cell.",
      set: [[11,1]] },
    // 16
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[12,2]] },
    // 17
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[13,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
