// Mochikoro, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mochikoro', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibW9jaGlrb3JvIiwiZCI6eyJyIjo3LCJjIjo3LCJnIjoiMDAwMDAxMDAwMDAzMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYzAwMDMwMDAyMDAwMDAwMDAwMDAxMDAwMDAwMDAwMDAwMDAwMDAyMDAwMDAwMDIwMDAxMDAifX0',
  steps: [
    // 1
    { hint: "Suppose B1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a shaded cell.",
      set: [[1,1]] },
    // 2
    { hint: "Suppose D1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a shaded cell.",
      set: [[3,1]] },
    // 3
    { hint: "Suppose C4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a shaded cell.",
      set: [[23,1]] },
    // 4
    { hint: "Suppose E6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be a shaded cell.",
      set: [[39,1]] },
    // 5
    { hint: "Suppose C2 is a white cell.\nThen B2 and D2 are shaded cells, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a shaded cell.",
      set: [[9,1]] },
    // 6
    { hint: "Suppose E7 is a white cell.\nThen D6, F6 and G7 are shaded cells, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E7 must be a shaded cell.",
      set: [[46,1]] },
    // 7
    { hint: "Suppose F6 is a white cell.\nThen F5, E4, D5 and G5 are shaded cells, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nThen G7 is a white cell, since white areas are rectangles. Three white cells in a 2×2 block need the fourth.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F6 must be a shaded cell.",
      set: [[40,1]] },
    // 8
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[48,1]] },
    // 9
    { hint: "Suppose G5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G5 must be a white cell.",
      set: [[34,2]] },
    // 10
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[33,1]] },
    // 11
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[25,1]] },
    // 12
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[31,1]] },
    // 13
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[27,1]] },
    // 14
    { hint: "Suppose D3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a white cell.",
      set: [[17,2]] },
    // 15
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[16,1]] },
    // 16
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[18,1]] },
    // 17
    { hint: "Suppose D2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a white cell.",
      set: [[10,2]] },
    // 18
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[11,1]] },
    // 19
    { hint: "Suppose F3 is a shaded cell.\nThen F2 is a white cell, since a 2×2 block may not be fully shaded.\nThen E1 is a shaded cell, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F3 must be a white cell.",
      set: [[19,2]] },
    // 20
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[20,1]] },
    // 21
    { hint: "Suppose G2 is a white cell.\nThen F2 and G1 are shaded cells, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G2 must be a shaded cell.",
      set: [[13,1]] },
    // 22
    { hint: "Suppose F2 is a white cell.\nThen E1 and G1 are shaded cells, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F2 must be a shaded cell.",
      set: [[12,1]] },
    // 23
    { hint: "Suppose E1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a white cell.",
      set: [[4,2]] },
    // 24
    { hint: "Suppose G1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G1 must be a white cell.",
      set: [[6,2]] },
    // 25
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[0,1]] },
    // 26
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[30,1]] },
    // 27
    { hint: "Suppose D6 is a shaded cell.\nThen C6 is a white cell, since a 2×2 block may not be fully shaded.\nThen C7 is a shaded cell, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D6 must be a white cell.",
      set: [[38,2]] },
    // 28
    { hint: "Suppose C6 is a white cell.\nThen C7 is a white cell, since white areas are rectangles. Three white cells in a 2×2 block need the fourth.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C6 must be a shaded cell.",
      set: [[37,1]] },
    // 29
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[44,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
