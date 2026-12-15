// Golem Grad, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('golem-grad', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoiZ29sZW0tZ3JhZCIsImQiOnsiciI6OSwiYyI6OSwiZyI6Ii4uLi4xLi4yLi4uLi4uLi4uLi4uMi4uLi4uLjIuLi4uLi4uLi4uLi4uLi5iLi4uLi4uLi4uLi4uLi4uLjEuLi4uLi4uLi4zLi4yLjEuLi4uLiIsIm8iOiIwMDAxMDEwMDEwMDAxMDAxMDAxMDAxMDAwMDAwMDEwMDEwMTAxMDAxMDAxMDAwMDEwMTAxMDExMDAwMDEwMTAwMDAwMTAxMDAwMDEwMTEwMDEifX0',
  steps: [
    // 1
    { hint: "No 2×2 block may be all shaded.",
      set: [[68,2]] },
    // 2
    { hint: "A snake end needs a shaded neighbour.",
      set: [[17,1]] },
    // 3
    { hint: "A snake end needs a shaded neighbour.",
      set: [[78,1]] },
    // 4
    { hint: "A snake end needs a shaded neighbour.",
      set: [[65,1]] },
    // 5
    { hint: "Suppose E2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a shaded cell.",
      set: [[13,1]] },
    // 6
    { hint: "No 2×2 block may be all shaded.",
      set: [[22,2]] },
    // 7
    { hint: "Suppose B4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a white cell.",
      set: [[28,2]] },
    // 8
    { hint: "Suppose D8 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D8 must be a shaded cell.",
      set: [[66,1]] },
    // 9
    { hint: "Suppose A9 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A9 must be a white cell.",
      set: [[72,2]] },
    // 10
    { hint: "Suppose A8 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A8 must be a shaded cell.",
      set: [[63,1]] },
    // 11
    { hint: "Suppose B8 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B8 must be a shaded cell.",
      set: [[64,1]] },
    // 12
    { hint: "No 2×2 block may be all shaded.",
      set: [[55,2]] },
    // 13
    { hint: "Suppose G1 is a shaded cell.\nThen F2 is a white cell, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G1 must be a white cell.",
      set: [[6,2]] },
    // 14
    { hint: "A snake end needs a shaded neighbour.",
      set: [[14,1]] },
    // 15
    { hint: "Suppose H2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H2 must be a shaded cell.",
      set: [[16,1]] },
    // 16
    { hint: "Suppose B3 is a white cell.\nThen A2 is a shaded cell, since a snake end needs a shaded neighbour.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a shaded cell.",
      set: [[19,1]] },
    // 17
    { hint: "Suppose B2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a shaded cell.",
      set: [[10,1]] },
    // 18
    { hint: "No 2×2 block may be all shaded.",
      set: [[9,2]] },
    // 19
    { hint: "Suppose A1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 20
    { hint: "Suppose C2 is a shaded cell.\nThen C1 is a white cell, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a white cell.",
      set: [[11,2]] },
    // 21
    { hint: "Suppose B1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a shaded cell.",
      set: [[1,1]] },
    // 22
    { hint: "Suppose C1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a shaded cell.",
      set: [[2,1]] },
    // 23
    { hint: "Suppose B5 is a white cell.\nThen A6 is a shaded cell, since a snake end needs a shaded neighbour.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a shaded cell.",
      set: [[37,1]] },
    // 24
    { hint: "Suppose H9 is a white cell.\nThen I8 is a shaded cell, since a snake end needs a shaded neighbour.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H9 must be a shaded cell.",
      set: [[79,1]] },
    // 25
    { hint: "Suppose I8 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I8 must be a white cell.",
      set: [[71,2]] },
    // 26
    { hint: "Suppose H6 is a white cell.\nThen I7 is a shaded cell, since a snake end needs a shaded neighbour.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H6 must be a shaded cell.",
      set: [[52,1]] },
    // 27
    { hint: "No 2×2 block may be all shaded.",
      set: [[62,2]] },
    // 28
    { hint: "Suppose I5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I5 must be a white cell.",
      set: [[44,2]] },
    // 29
    { hint: "Suppose I4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I4 must be a white cell.",
      set: [[35,2]] },
    // 30
    { hint: "Suppose H3 is a shaded cell.\nThen G3 and I3 are white cells, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H3 must be a white cell.",
      set: [[25,2]] },
    // 31
    { hint: "A snake end needs a shaded neighbour.",
      set: [[33,1]] },
    // 32
    { hint: "No 2×2 block may be all shaded.",
      set: [[41,2]] },
    // 33
    { hint: "Suppose I3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I3 must be a white cell.",
      set: [[26,2]] },
    // 34
    { hint: "Suppose F3 is a shaded cell.\nThen G3 is a white cell, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F3 must be a white cell.",
      set: [[23,2]] },
    // 35
    { hint: "Suppose G3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G3 must be a white cell.",
      set: [[24,2]] },
    // 36
    { hint: "Suppose E4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a white cell.",
      set: [[31,2]] },
    // 37
    { hint: "Suppose F6 is a white cell.\nThen E7 is a shaded cell, since a snake end needs a shaded neighbour.\nThen D7 is a white cell, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F6 must be a shaded cell.",
      set: [[50,1]] },
    // 38
    { hint: "No 2×2 block may be all shaded.",
      set: [[58,2]] },
    // 39
    { hint: "Suppose D4 is a white cell.\nThen C5 is a shaded cell, since a snake end needs a shaded neighbour.\nThen B6 and D6 are white cells, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a shaded cell.",
      set: [[30,1]] },
    // 40
    { hint: "No 2×2 block may be all shaded.",
      set: [[38,2]] },
    // 41
    { hint: "Suppose B6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B6 must be a shaded cell.",
      set: [[46,1]] },
    // 42
    { hint: "No 2×2 block may be all shaded.",
      set: [[45,2]] },
    // 43
    { hint: "Suppose D6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D6 must be a shaded cell.",
      set: [[48,1]] },
    // 44
    { hint: "No 2×2 block may be all shaded.",
      set: [[40,2]] },
    // 45
    { hint: "Suppose C7 is a shaded cell.\nThen D7 is a white cell, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C7 must be a white cell.",
      set: [[56,2]] },
    // 46
    { hint: "Suppose D7 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D7 must be a shaded cell.",
      set: [[57,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
