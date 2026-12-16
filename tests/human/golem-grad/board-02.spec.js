// Golem Grad, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('golem-grad', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZ29sZW0tZ3JhZCIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjEuLi4uMS4uLi4xLi4uLi4uLi4xLi4uLi4uLi4uLi4uMy4xLiIsIm8iOiIwMTAwMTAxMDAxMDExMTAwMTAxMDAwMDAwMDAwMTAwMDAxMDEifX0',
  steps: [
    // 1
    { hint: "No 2×2 block may be all shaded.",
      set: [[7,2]] },
    // 2
    { hint: "A snake end needs a shaded neighbour.",
      set: [[2,1]] },
    // 3
    { hint: "A snake end needs a shaded neighbour.",
      set: [[3,1]] },
    // 4
    { hint: "No 2×2 block may be all shaded.",
      set: [[8,2]] },
    // 5
    { hint: "A snake end needs a shaded neighbour.",
      set: [[17,1]] },
    // 6
    { hint: "A snake end needs a shaded neighbour.",
      set: [[27,1]] },
    // 7
    { hint: "A snake end needs a shaded neighbour.",
      set: [[29,1]] },
    // 8
    { hint: "Suppose D3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a shaded cell.",
      set: [[15,1]] },
    // 9
    { hint: "Suppose C4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a shaded cell.",
      set: [[20,1]] },
    // 10
    { hint: "Suppose B5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a shaded cell.",
      set: [[25,1]] },
    // 11
    { hint: "Suppose D4 is a shaded cell.\nThen C3, E4 and C5 are white cells, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a white cell.",
      set: [[21,2]] },
    // 12
    { hint: "Suppose C3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a shaded cell.",
      set: [[14,1]] },
    // 13
    { hint: "Suppose C5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be a shaded cell.",
      set: [[26,1]] },
    // 14
    { hint: "Suppose B6 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B6 must be a white cell.",
      set: [[31,2]] },
    // 15
    { hint: "Suppose A5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a shaded cell.",
      set: [[24,1]] },
    // 16
    { hint: "Suppose A6 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A6 must be a white cell.",
      set: [[30,2]] },
    // 17
    { hint: "Suppose E4 is a shaded cell.\nThen F4 is a white cell, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a white cell.",
      set: [[22,2]] },
    // 18
    { hint: "Suppose F4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F4 must be a shaded cell.",
      set: [[23,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
