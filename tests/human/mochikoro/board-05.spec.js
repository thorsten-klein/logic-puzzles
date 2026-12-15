// Mochikoro, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mochikoro', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibW9jaGlrb3JvIiwiZCI6eyJyIjo3LCJjIjo3LCJnIjoiMDAwMzAwMDAwMDAxMDAwMTAwMDAwMDAxMDAwMDAwMDAwMDAwMDAwMjAwMDAwNDAwMDAwMDAwMDAwMDAwMDAwMTAwMDQwMDAwMDAwMDAwMDAwMDAwMDUwMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "Suppose G1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G1 must be a shaded cell.",
      set: [[6,1]] },
    // 2
    { hint: "Suppose D2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a shaded cell.",
      set: [[10,1]] },
    // 3
    { hint: "Suppose A3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a shaded cell.",
      set: [[14,1]] },
    // 4
    { hint: "Suppose D4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a shaded cell.",
      set: [[24,1]] },
    // 5
    { hint: "Suppose F4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F4 must be a shaded cell.",
      set: [[26,1]] },
    // 6
    { hint: "Suppose D6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D6 must be a shaded cell.",
      set: [[38,1]] },
    // 7
    { hint: "Suppose A1 is a white cell.\nThen B2 is a white cell, since white areas are rectangles. Three white cells in a 2×2 block need the fourth.\nThen B3 is a shaded cell, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a shaded cell.",
      set: [[0,1]] },
    // 8
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[8,1]] },
    // 9
    { hint: "Suppose C1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 10
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[9,1]] },
    // 11
    { hint: "Suppose D1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a white cell.",
      set: [[3,2]] },
    // 12
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[4,1]] },
    // 13
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[12,1]] },
    // 14
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[18,1]] },
    // 15
    { hint: "Suppose G3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G3 must be a white cell.",
      set: [[20,2]] },
    // 16
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[13,1]] },
    // 17
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[27,1]] },
    // 18
    { hint: "Suppose C5 is a white cell.\nThen C4, B5 and C6 are shaded cells, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be a shaded cell.",
      set: [[30,1]] },
    // 19
    { hint: "Suppose E5 is a white cell.\nThen E4 is a shaded cell, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nThen D3 is a white cell, since a 2×2 block may not be fully shaded.\nThen E6 and F6 are shaded cells, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a shaded cell.",
      set: [[32,1]] },
    // 20
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[15,1]] },
    // 21
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[16,2]] },
    // 22
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[23,1]] },
    // 23
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[35,1]] },
    // 24
    { hint: "Suppose B5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a white cell.",
      set: [[29,2]] },
    // 25
    { hint: "Suppose B7 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B7 must be a white cell.",
      set: [[43,2]] },
    // 26
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[36,1]] },
    // 27
    { hint: "Suppose C7 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C7 must be a white cell.",
      set: [[44,2]] },
    // 28
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[37,1]] },
    // 29
    { hint: "Suppose D7 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D7 must be a white cell.",
      set: [[45,2]] },
    // 30
    { hint: "Suppose E7 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E7 must be a white cell.",
      set: [[46,2]] },
    // 31
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[39,1]] },
    // 32
    { hint: "Suppose D3 is a shaded cell.\nThen E4 is a white cell, since a 2×2 block may not be fully shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a white cell.",
      set: [[17,2]] },
    // 33
    { hint: "Suppose E4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a white cell.",
      set: [[25,2]] },
    // 34
    { hint: "Suppose A4 is a shaded cell.\nThen A5 is a shaded cell, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a white cell.",
      set: [[21,2]] },
    // 35
    { hint: "White areas are rectangles. Three white cells in a 2×2 block need the fourth.",
      set: [[28,2]] },
    // 36
    { hint: "Suppose F7 is a white cell.\nThen F6 is a shaded cell, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F7 must be a shaded cell.",
      set: [[47,1]] },
    // 37
    { hint: "Suppose F6 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F6 must be a white cell.",
      set: [[40,2]] },
    // 38
    { hint: "Suppose G5 is a shaded cell.\nThen G6 is a shaded cell, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G5 must be a white cell.",
      set: [[34,2]] },
    // 39
    { hint: "White areas are rectangles. Three white cells in a 2×2 block need the fourth.",
      set: [[41,2]] },
    // 40
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[48,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
