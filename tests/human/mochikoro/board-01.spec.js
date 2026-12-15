// Mochikoro, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mochikoro', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibW9jaGlrb3JvIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMDAwMDAwMDEwMDAxMDAwMjAwMDMwMDAwMDAwMDAwMDAwMDAwMDAwMDA0MDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "Suppose A1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a shaded cell.",
      set: [[0,1]] },
    // 2
    { hint: "Suppose A3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a shaded cell.",
      set: [[10,1]] },
    // 3
    { hint: "Suppose C1 is a white cell.\nThen D2 and E1 are white cells, since white areas are rectangles. Three white cells in a 2×2 block need the fourth.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a shaded cell.",
      set: [[2,1]] },
    // 4
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[8,1]] },
    // 5
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[4,1]] },
    // 6
    { hint: "Suppose E3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a white cell.",
      set: [[14,2]] },
    // 7
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[13,1]] },
    // 8
    { hint: "Suppose E4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a white cell.",
      set: [[19,2]] },
    // 9
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[18,1]] },
    // 10
    { hint: "Suppose E5 is a white cell.\nThen D5 is a shaded cell, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a shaded cell.",
      set: [[24,1]] },
    // 11
    { hint: "Suppose B2 is a white cell.\nThen B1, B3 and C3 are shaded cells, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nThen C4 is a white cell, since a 2×2 block may not be fully shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a shaded cell.",
      set: [[6,1]] },
    // 12
    { hint: "Suppose C3 is a shaded cell.\nThen C4 is a white cell, since a 2×2 block may not be fully shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a white cell.",
      set: [[12,2]] },
    // 13
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[11,1]] },
    // 14
    { hint: "Suppose B1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 15
    { hint: "Suppose B4 is a shaded cell.\nThen A4 is a white cell, since a 2×2 block may not be fully shaded.\nThen B5 is a shaded cell, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a white cell.",
      set: [[16,2]] },
    // 16
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[17,1]] },
    // 17
    { hint: "Suppose A4 is a shaded cell.\nThen B5 is a shaded cell, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a white cell.",
      set: [[15,2]] },
    // 18
    { hint: "White areas are rectangles. Three white cells in a 2×2 block need the fourth.",
      set: [[21,2]] },
    // 19
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[22,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
