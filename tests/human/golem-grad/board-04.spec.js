// Golem Grad, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('golem-grad', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiZ29sZW0tZ3JhZCIsImQiOnsiciI6OCwiYyI6OCwiZyI6Ii4uLi4uLi4xLi4uLi4uLi4uLi4uMS4uLi4uNS4uLi4uLi4uLi5hLi4uLi4uLi4uMy4uLi4uLi4uLi4uLi4uLi4iLCJvIjoiMDEwMDEwMDAwMTAwMTAwMDEwMDAwMTAxMDAwMDAwMTAxMTAxMDAxMDAwMTAwMDEwMTAwMDEwMDEwMTAwMDExMCJ9fQ',
  steps: [
    // 1
    { hint: "Suppose G1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G1 must be a shaded cell.",
      set: [[6,1]] },
    // 2
    { hint: "Suppose F1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a shaded cell.",
      set: [[5,1]] },
    // 3
    { hint: "No 2×2 block may be all shaded.",
      set: [[13,2]] },
    // 4
    { hint: "Suppose G2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G2 must be a shaded cell.",
      set: [[14,1]] },
    // 5
    { hint: "Suppose H2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H2 must be a shaded cell.",
      set: [[15,1]] },
    // 6
    { hint: "No 2×2 block may be all shaded.",
      set: [[22,2]] },
    // 7
    { hint: "A snake end needs a shaded neighbour.",
      set: [[29,1]] },
    // 8
    { hint: "Suppose D3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a shaded cell.",
      set: [[19,1]] },
    // 9
    { hint: "Suppose E4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a shaded cell.",
      set: [[28,1]] },
    // 10
    { hint: "Suppose A1 is a shaded cell.\nThen A2 is a white cell, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 11
    { hint: "Suppose H4 is a shaded cell.\nThen H5 is a white cell, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H4 must be a white cell.",
      set: [[31,2]] },
    // 12
    { hint: "Suppose H5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H5 must be a white cell.",
      set: [[39,2]] },
    // 13
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[11,1]] },
    // 14
    { hint: "No 2×2 block may be all shaded.",
      set: [[3,2]] },
    // 15
    { hint: "Suppose C1 is a shaded cell.\nThen C2 is a white cell, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 16
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[17,1]] },
    // 17
    { hint: "No 2×2 block may be all shaded.",
      set: [[8,2]] },
    // 18
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[25,1]] },
    // 19
    { hint: "No 2×2 block may be all shaded.",
      set: [[24,2]] },
    // 20
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[27,1]] },
    // 21
    { hint: "No 2×2 block may be all shaded.",
      set: [[36,2]] },
    // 22
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[34,1]] },
    // 23
    { hint: "No 2×2 block may be all shaded.",
      set: [[41,2]] },
    // 24
    { hint: "No 2×2 block may be all shaded.",
      set: [[43,2]] },
    // 25
    { hint: "Suppose C2 is a shaded cell.\nThen C3 is a white cell, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a white cell.",
      set: [[10,2]] },
    // 26
    { hint: "Suppose C3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a white cell.",
      set: [[18,2]] },
    // 27
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[40,1]] },
    // 28
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[54,1]] },
    // 29
    { hint: "No 2×2 block may be all shaded.",
      set: [[53,2]] },
    // 30
    { hint: "No 2×2 block may be all shaded.",
      set: [[63,2]] },
    // 31
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[58,1]] },
    // 32
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[59,1]] },
    // 33
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[60,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
