// Mochikoro, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mochikoro', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibW9jaGlrb3JvIiwiZCI6eyJyIjo3LCJjIjo3LCJnIjoiMDAwMDAwMDAwMzAwMDAwMDAwMDAwMjAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMjAwMDAwMDAwMDIwMDAwMDAwMDAzMDAwMDAzMDAwMTAwMDAwMDAxMDAwMDAwMDAwMzAwMDAifX0',
  steps: [
    // 1
    { hint: "Suppose C5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be a shaded cell.",
      set: [[30,1]] },
    // 2
    { hint: "Suppose G5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G5 must be a shaded cell.",
      set: [[34,1]] },
    // 3
    { hint: "Suppose E6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be a shaded cell.",
      set: [[39,1]] },
    // 4
    { hint: "Suppose C7 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C7 must be a shaded cell.",
      set: [[44,1]] },
    // 5
    { hint: "Suppose G7 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G7 must be a shaded cell.",
      set: [[48,1]] },
    // 6
    { hint: "Suppose D1 is a white cell.\nThen E2 is a white cell, since white areas are rectangles. Three white cells in a 2×2 block need the fourth.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a shaded cell.",
      set: [[3,1]] },
    // 7
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[11,1]] },
    // 8
    { hint: "Suppose F1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a white cell.",
      set: [[5,2]] },
    // 9
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[12,1]] },
    // 10
    { hint: "Suppose G1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G1 must be a white cell.",
      set: [[6,2]] },
    // 11
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[13,1]] },
    // 12
    { hint: "Suppose G3 is a shaded cell.\nThen F3 is a white cell, since a 2×2 block may not be fully shaded.\nThen F4 is a shaded cell, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G3 must be a white cell.",
      set: [[20,2]] },
    // 13
    { hint: "Suppose D6 is a white cell.\nThen D5 and D7 are shaded cells, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D6 must be a shaded cell.",
      set: [[38,1]] },
    // 14
    { hint: "Suppose F7 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F7 must be a white cell.",
      set: [[47,2]] },
    // 15
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[40,1]] },
    // 16
    { hint: "Suppose D7 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D7 must be a white cell.",
      set: [[45,2]] },
    // 17
    { hint: "Suppose E3 is a shaded cell.\nThen F3 is a white cell, since a 2×2 block may not be fully shaded.\nThen F4 is a white cell, since white areas are rectangles. Three white cells in a 2×2 block need the fourth.\nThen E4 and F5 are shaded cells, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a white cell.",
      set: [[18,2]] },
    // 18
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[17,1]] },
    // 19
    { hint: "Suppose C2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a white cell.",
      set: [[9,2]] },
    // 20
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[2,1]] },
    // 21
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[16,1]] },
    // 22
    { hint: "Suppose B2 is a white cell.\nThen B1 and B3 are shaded cells, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a shaded cell.",
      set: [[8,1]] },
    // 23
    { hint: "Suppose B6 is a white cell.\nThen B5, A5, B7 and A7 are shaded cells, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B6 must be a shaded cell.",
      set: [[36,1]] },
    // 24
    { hint: "Suppose F3 is a white cell.\nThen F4 and E4 are white cells, since white areas are rectangles. Three white cells in a 2×2 block need the fourth.\nThen D4 is a shaded cell, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nThen C4 is a white cell, since a 2×2 block may not be fully shaded.\nThen B3, B5 and D5 are shaded cells, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nThen F5 is a white cell, since white areas are rectangles. Three white cells in a 2×2 block need the fourth.\nNow a rule is broken.\nThat is not possible, so F3 must be a shaded cell.",
      set: [[19,1]] },
    // 25
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[26,1]] },
    // 26
    { hint: "Suppose F5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F5 must be a white cell.",
      set: [[33,2]] },
    // 27
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[25,1]] },
    // 28
    { hint: "Suppose D5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a white cell.",
      set: [[31,2]] },
    // 29
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[24,1]] },
    // 30
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[23,2]] },
    // 31
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[15,1]] },
    // 32
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[29,1]] },
    // 33
    { hint: "Suppose B1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 34
    { hint: "Suppose A2 is a shaded cell.\nThen A3 is a white cell, since a 2×2 block may not be fully shaded.\nThen A4 is a shaded cell, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a white cell.",
      set: [[7,2]] },
    // 35
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[0,1]] },
    // 36
    { hint: "Suppose A3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a white cell.",
      set: [[14,2]] },
    // 37
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[21,1]] },
    // 38
    { hint: "Suppose A7 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A7 must be a white cell.",
      set: [[42,2]] },
    // 39
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[43,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
