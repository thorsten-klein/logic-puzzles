// Mochikoro, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mochikoro', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibW9jaGlrb3JvIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMDAwMDAwMDAwMTAwMDAwMDAwMDEwMDAwMDAwMTAwMDAwMDAxMDAwMDAwMDAwMTAwMDAwNDAwMDAwMDAwMDAwMDAwMDIwMDAyIn19',
  steps: [
    // 1
    { hint: "Suppose F1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a shaded cell.",
      set: [[5,1]] },
    // 2
    { hint: "Suppose B2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a shaded cell.",
      set: [[7,1]] },
    // 3
    { hint: "Suppose D3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a shaded cell.",
      set: [[15,1]] },
    // 4
    { hint: "Suppose B4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a shaded cell.",
      set: [[19,1]] },
    // 5
    { hint: "Suppose E5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a shaded cell.",
      set: [[28,1]] },
    // 6
    { hint: "Suppose C2 is a white cell.\nThen C3 is a shaded cell, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a shaded cell.",
      set: [[8,1]] },
    // 7
    { hint: "Suppose C3 is a white cell.\nThen C4 is a shaded cell, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a shaded cell.",
      set: [[14,1]] },
    // 8
    { hint: "Suppose A3 is a white cell.\nThen A2 and A4 are shaded cells, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a shaded cell.",
      set: [[12,1]] },
    // 9
    { hint: "Suppose E6 is a white cell.\nThen D5 and F5 are shaded cells, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be a shaded cell.",
      set: [[34,1]] },
    // 10
    { hint: "Suppose F5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F5 must be a white cell.",
      set: [[29,2]] },
    // 11
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[23,1]] },
    // 12
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[16,1]] },
    // 13
    { hint: "Suppose D4 is a white cell.\nThen D5 is a shaded cell, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a shaded cell.",
      set: [[21,1]] },
    // 14
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[20,2]] },
    // 15
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[26,1]] },
    // 16
    { hint: "Suppose F2 is a white cell.\nThen E2 and D1 are shaded cells, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F2 must be a shaded cell.",
      set: [[11,1]] },
    // 17
    { hint: "Suppose B1 is a shaded cell.\nThen C1 is a white cell, since a 2×2 block may not be fully shaded.\nThen D1 and E2 are shaded cells, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 18
    { hint: "Suppose D1 is a white cell.\nThen C1 is a shaded cell, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nThen E2 is a white cell, since white areas are rectangles. Three white cells in a 2×2 block need the fourth.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a shaded cell.",
      set: [[3,1]] },
    // 19
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[10,1]] },
    // 20
    { hint: "Suppose C1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 21
    { hint: "Suppose A2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a white cell.",
      set: [[6,2]] },
    // 22
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[0,1]] },
    // 23
    { hint: "Suppose D5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a white cell.",
      set: [[27,2]] },
    // 24
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[32,1]] },
    // 25
    { hint: "Suppose A5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a white cell.",
      set: [[24,2]] },
    // 26
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[18,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
