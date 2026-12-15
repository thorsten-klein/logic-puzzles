// Mochikoro, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mochikoro', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibW9jaGlrb3JvIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMDAwMDAxMDAwMjAwMDAwMDAwMDAwMDAwMDAwNDAwMDAwNjAwMDAwMDAxMDAwMDAwMDQwMDAwMDAwMDAwMDAwMDAwMDEwMDAwIn19',
  steps: [
    // 1
    { hint: "Suppose B1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a shaded cell.",
      set: [[1,1]] },
    // 2
    { hint: "Suppose D1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a shaded cell.",
      set: [[3,1]] },
    // 3
    { hint: "Suppose D4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a shaded cell.",
      set: [[21,1]] },
    // 4
    { hint: "Suppose C6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C6 must be a shaded cell.",
      set: [[32,1]] },
    // 5
    { hint: "Suppose E6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be a shaded cell.",
      set: [[34,1]] },
    // 6
    { hint: "Suppose C5 is a white cell.\nThen D5 is a shaded cell, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be a shaded cell.",
      set: [[26,1]] },
    // 7
    { hint: "Suppose D5 is a white cell.\nThen E5 is a shaded cell, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a shaded cell.",
      set: [[27,1]] },
    // 8
    { hint: "Suppose E2 is a white cell.\nThen D2 and D3 are shaded cells, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a shaded cell.",
      set: [[10,1]] },
    // 9
    { hint: "Suppose F1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a white cell.",
      set: [[5,2]] },
    // 10
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[11,1]] },
    // 11
    { hint: "Suppose D2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a white cell.",
      set: [[9,2]] },
    // 12
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[8,1]] },
    // 13
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[15,1]] },
    // 14
    { hint: "Suppose F5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F5 must be a white cell.",
      set: [[29,2]] },
    // 15
    { hint: "Suppose E4 is a shaded cell.\nThen E5 is a white cell, since a 2×2 block may not be fully shaded.\nThen F4 and F6 are shaded cells, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a white cell.",
      set: [[22,2]] },
    // 16
    { hint: "Suppose F3 is a shaded cell.\nThen F4 and E5 are shaded cells, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F3 must be a white cell.",
      set: [[17,2]] },
    // 17
    { hint: "White areas are rectangles. Three white cells in a 2×2 block need the fourth.",
      set: [[23,2]] },
    // 18
    { hint: "White areas are rectangles. Three white cells in a 2×2 block need the fourth.",
      set: [[28,2]] },
    // 19
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[35,1]] },
    // 20
    { hint: "Suppose B6 is a shaded cell.\nThen B5 is a white cell, since a 2×2 block may not be fully shaded.\nThen B4, C3, A4 and A6 are shaded cells, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B6 must be a white cell.",
      set: [[31,2]] },
    // 21
    { hint: "Suppose C3 is a white cell.\nThen B2 is a shaded cell, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nThen B4 is a white cell, since white areas are rectangles. Three white cells in a 2×2 block need the fourth.\nThen B5, A4, A3 and A6 are shaded cells, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a shaded cell.",
      set: [[14,1]] },
    // 22
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[19,1]] },
    // 23
    { hint: "Suppose B2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a white cell.",
      set: [[7,2]] },
    // 24
    { hint: "Suppose A2 is a shaded cell.\nThen A3 is a shaded cell, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a white cell.",
      set: [[6,2]] },
    // 25
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[0,1]] },
    // 26
    { hint: "White areas are rectangles. Three white cells in a 2×2 block need the fourth.",
      set: [[12,2]] },
    // 27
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
