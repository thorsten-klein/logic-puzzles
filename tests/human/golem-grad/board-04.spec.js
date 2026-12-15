// Golem Grad, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('golem-grad', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiZ29sZW0tZ3JhZCIsImQiOnsiciI6OCwiYyI6OCwiZyI6Ii4uLi4uLi4uLi4uLjQuLi4uLi4uLi4uLjUuLjIuLi4uLi4uLi4uNC4uLi4uLi4uLjIuLi4zLi4uLi4uLi4xLi4iLCJvIjoiMDEwMDEwMTEwMDEwMDAwMDEwMDEwMDEwMDAxMDAxMDExMDAwMTAwMDAwMDEwMDAxMDAxMDAwMDExMDExMTAxMCJ9fQ',
  steps: [
    // 1
    { hint: "No 2×2 block may be all shaded.",
      set: [[51,2]] },
    // 2
    { hint: "A snake end needs a shaded neighbour.",
      set: [[57,1]] },
    // 3
    { hint: "No 2×2 block may be all shaded.",
      set: [[49,2]] },
    // 4
    { hint: "Suppose B4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a white cell.",
      set: [[25,2]] },
    // 5
    { hint: "Suppose B6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B6 must be a shaded cell.",
      set: [[41,1]] },
    // 6
    { hint: "Suppose C6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C6 must be a shaded cell.",
      set: [[42,1]] },
    // 7
    { hint: "Suppose F7 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F7 must be a shaded cell.",
      set: [[53,1]] },
    // 8
    { hint: "Suppose F6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F6 must be a shaded cell.",
      set: [[45,1]] },
    // 9
    { hint: "Suppose G7 is a white cell.\nThen H8 is a shaded cell, since a snake end needs a shaded neighbour.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G7 must be a shaded cell.",
      set: [[54,1]] },
    // 10
    { hint: "No 2×2 block may be all shaded.",
      set: [[46,2]] },
    // 11
    { hint: "No 2×2 block may be all shaded.",
      set: [[63,2]] },
    // 12
    { hint: "Suppose E6 is a shaded cell.\nThen D5 and F5 are white cells, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be a white cell.",
      set: [[44,2]] },
    // 13
    { hint: "Suppose F5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F5 must be a shaded cell.",
      set: [[37,1]] },
    // 14
    { hint: "No 2×2 block may be all shaded.",
      set: [[28,2]] },
    // 15
    { hint: "Suppose E3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a shaded cell.",
      set: [[20,1]] },
    // 16
    { hint: "Suppose F3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F3 must be a shaded cell.",
      set: [[21,1]] },
    // 17
    { hint: "No 2×2 block may be all shaded.",
      set: [[30,2]] },
    // 18
    { hint: "Suppose D5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a shaded cell.",
      set: [[35,1]] },
    // 19
    { hint: "No 2×2 block may be all shaded.",
      set: [[34,2]] },
    // 20
    { hint: "A snake end needs a shaded neighbour.",
      set: [[18,1]] },
    // 21
    { hint: "No 2×2 block may be all shaded.",
      set: [[11,2]] },
    // 22
    { hint: "Suppose H5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H5 must be a white cell.",
      set: [[39,2]] },
    // 23
    { hint: "A snake end needs a shaded neighbour.",
      set: [[23,1]] },
    // 24
    { hint: "Suppose B5 is a shaded cell.\nThen A6 is a white cell, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a white cell.",
      set: [[33,2]] },
    // 25
    { hint: "A snake end needs a shaded neighbour.",
      set: [[40,1]] },
    // 26
    { hint: "Suppose B3 is a shaded cell.\nThen B2 is a white cell, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a white cell.",
      set: [[17,2]] },
    // 27
    { hint: "A snake end needs a shaded neighbour.",
      set: [[8,1]] },
    // 28
    { hint: "Suppose B2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a shaded cell.",
      set: [[9,1]] },
    // 29
    { hint: "No 2×2 block may be all shaded.",
      set: [[0,2]] },
    // 30
    { hint: "No 2×2 block may be all shaded.",
      set: [[2,2]] },
    // 31
    { hint: "Suppose D1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a white cell.",
      set: [[3,2]] },
    // 32
    { hint: "A snake end needs a shaded neighbour.",
      set: [[5,1]] },
    // 33
    { hint: "Suppose F2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F2 must be a shaded cell.",
      set: [[13,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
