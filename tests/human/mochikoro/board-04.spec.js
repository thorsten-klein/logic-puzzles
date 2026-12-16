// Mochikoro, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mochikoro', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibW9jaGlrb3JvIiwiZCI6eyJyIjo3LCJjIjo3LCJnIjoiMDEwMDAwMDAwMDAwMDIwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDgwMDAxMDAwMDAwMDAwMDAwMDAwNDAwMDAwMDAwMDAwMTAwMDAwMDAxMDAwMDAwMDAwMDAwMDAwMDAzMDAifX0',
  steps: [
    // 1
    { hint: "Suppose B1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a shaded cell.",
      set: [[1,1]] },
    // 2
    { hint: "Suppose G2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G2 must be a shaded cell.",
      set: [[13,1]] },
    // 3
    { hint: "Suppose F1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a white cell.",
      set: [[5,2]] },
    // 4
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[12,1]] },
    // 5
    { hint: "Suppose G4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G4 must be a shaded cell.",
      set: [[27,1]] },
    // 6
    { hint: "Suppose D5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a shaded cell.",
      set: [[31,1]] },
    // 7
    { hint: "Suppose G6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G6 must be a shaded cell.",
      set: [[41,1]] },
    // 8
    { hint: "Suppose D7 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D7 must be a shaded cell.",
      set: [[45,1]] },
    // 9
    { hint: "Suppose E1 is a white cell.\nThen E2 is a shaded cell, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a shaded cell.",
      set: [[4,1]] },
    // 10
    { hint: "Suppose E2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a white cell.",
      set: [[11,2]] },
    // 11
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[19,1]] },
    // 12
    { hint: "Suppose F4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F4 must be a white cell.",
      set: [[26,2]] },
    // 13
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[25,1]] },
    // 14
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[33,1]] },
    // 15
    { hint: "Suppose A2 is a white cell.\nThen B2 is a shaded cell, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a shaded cell.",
      set: [[7,1]] },
    // 16
    { hint: "Suppose B2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a white cell.",
      set: [[8,2]] },
    // 17
    { hint: "Suppose D2 is a shaded cell.\nThen D3 is a shaded cell, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a white cell.",
      set: [[10,2]] },
    // 18
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[3,1]] },
    // 19
    { hint: "White areas are rectangles. Three white cells in a 2×2 block need the fourth.",
      set: [[17,2]] },
    // 20
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[24,1]] },
    // 21
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[32,2]] },
    // 22
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[39,1]] },
    // 23
    { hint: "Suppose C2 is a shaded cell.\nThen C3 is a shaded cell, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a white cell.",
      set: [[9,2]] },
    // 24
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[2,1]] },
    // 25
    { hint: "White areas are rectangles. Three white cells in a 2×2 block need the fourth.",
      set: [[16,2]] },
    // 26
    { hint: "White areas are rectangles. Three white cells in a 2×2 block need the fourth.",
      set: [[15,2]] },
    // 27
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[14,1]] },
    // 28
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[23,1]] },
    // 29
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[22,1]] },
    // 30
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[30,2]] },
    // 31
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[37,1]] },
    // 32
    { hint: "Suppose B6 is a white cell.\nThen B5 and A6 are shaded cells, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B6 must be a shaded cell.",
      set: [[36,1]] },
    // 33
    { hint: "Suppose B5 is a white cell.\nThen A4 and A6 are shaded cells, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a shaded cell.",
      set: [[29,1]] },
    // 34
    { hint: "Suppose A6 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A6 must be a white cell.",
      set: [[35,2]] },
    // 35
    { hint: "Suppose A7 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A7 must be a white cell.",
      set: [[42,2]] },
    // 36
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[43,1]] },
    // 37
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[44,2]] },
    // 38
    { hint: "Suppose A4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a white cell.",
      set: [[21,2]] },
    // 39
    { hint: "Suppose F6 is a white cell.\nThen E7 and G7 are shaded cells, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F6 must be a shaded cell.",
      set: [[40,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
