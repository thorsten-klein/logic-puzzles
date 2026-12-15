// Mochikoro, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mochikoro', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibW9jaGlrb3JvIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMDAwMTAwMDAwMDAwMDAwMDAwMDIwMDAwMDAwMDAxMDAwMDAyMDAwMDAwMDAwMDAwMDQwMDAwMDAwMDAwMDAwMDAwMDEwMDAyIn19',
  steps: [
    // 1
    { hint: "Suppose A1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a shaded cell.",
      set: [[0,1]] },
    // 2
    { hint: "Suppose C1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a shaded cell.",
      set: [[2,1]] },
    // 3
    { hint: "Suppose B3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a shaded cell.",
      set: [[13,1]] },
    // 4
    { hint: "Suppose D5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a shaded cell.",
      set: [[27,1]] },
    // 5
    { hint: "Suppose C4 is a white cell.\nThen B4 is a shaded cell, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a shaded cell.",
      set: [[20,1]] },
    // 6
    { hint: "Suppose E5 is a white cell.\nThen E6 and F5 are shaded cells, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a shaded cell.",
      set: [[28,1]] },
    // 7
    { hint: "Suppose E6 is a white cell.\nThen F5 is a shaded cell, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be a shaded cell.",
      set: [[34,1]] },
    // 8
    { hint: "Suppose F5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F5 must be a white cell.",
      set: [[29,2]] },
    // 9
    { hint: "Suppose B2 is a white cell.\nThen A2, C2 and D3 are shaded cells, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a shaded cell.",
      set: [[7,1]] },
    // 10
    { hint: "Suppose C6 is a white cell.\nThen C5 is a shaded cell, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nThen D4 is a white cell, since a 2×2 block may not be fully shaded.\nThen D3 and C2 are shaded cells, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C6 must be a shaded cell.",
      set: [[32,1]] },
    // 11
    { hint: "Suppose C5 is a shaded cell.\nThen D4 is a white cell, since a 2×2 block may not be fully shaded.\nThen D3 and C2 are shaded cells, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be a white cell.",
      set: [[26,2]] },
    // 12
    { hint: "Suppose B4 is a white cell.\nThen B5 and A4 are shaded cells, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a shaded cell.",
      set: [[19,1]] },
    // 13
    { hint: "Suppose B5 is a white cell.\nThen A4 is a shaded cell, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nThen A3 is a white cell, since a 2×2 block may not be fully shaded.\nThen B6 and A6 are shaded cells, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a shaded cell.",
      set: [[25,1]] },
    // 14
    { hint: "Suppose A4 is a shaded cell.\nThen A3 is a white cell, since a 2×2 block may not be fully shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a white cell.",
      set: [[18,2]] },
    // 15
    { hint: "Suppose F4 is a white cell.\nThen E4 and E3 are shaded cells, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nThen D4 is a white cell, since a 2×2 block may not be fully shaded.\nThen D3 and C2 are shaded cells, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F4 must be a shaded cell.",
      set: [[23,1]] },
    // 16
    { hint: "Suppose E4 is a shaded cell.\nThen D4 is a white cell, since a 2×2 block may not be fully shaded.\nThen D3 and C2 are shaded cells, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a white cell.",
      set: [[22,2]] },
    // 17
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[16,1]] },
    // 18
    { hint: "Suppose F2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F2 must be a white cell.",
      set: [[11,2]] },
    // 19
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[10,1]] },
    // 20
    { hint: "Suppose F1 is a white cell.\nThen E1 is a shaded cell, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a shaded cell.",
      set: [[5,1]] },
    // 21
    { hint: "Suppose C2 is a white cell.\nThen D1 is a shaded cell, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nThen D3 is a white cell, since white areas are rectangles. Three white cells in a 2×2 block need the fourth.\nThen D4 is a shaded cell, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a shaded cell.",
      set: [[8,1]] },
    // 22
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[15,1]] },
    // 23
    { hint: "Suppose D1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a white cell.",
      set: [[3,2]] },
    // 24
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[4,1]] },
    // 25
    { hint: "Suppose D4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a white cell.",
      set: [[21,2]] },
    // 26
    { hint: "Suppose B6 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B6 must be a white cell.",
      set: [[31,2]] },
    // 27
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[30,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
