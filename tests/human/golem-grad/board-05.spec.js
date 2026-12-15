// Golem Grad, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('golem-grad', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoiZ29sZW0tZ3JhZCIsImQiOnsiciI6OSwiYyI6OSwiZyI6Ii4uLi4uLjIuLi4uLi4uLi4uLi4uLjUuLi4uLi4uLi4uLi4uLi4uLi4uMS4uLi4uLjIuLi4uNC4uLi4uLi4uLjEuLi4uNC40Li4uLi4uLi4uLiIsIm8iOiIwMDEwMTAwMDEwMDAxMDEwMDAwMDAwMDEwMDAxMDAwMDAwMDEwMDAxMTAxMDAxMDAwMDExMDAwMDAxMTAwMDEwMTAwMTAwMDAxMTExMDAxMDAifX0',
  steps: [
    // 1
    { hint: "No 2×2 block may be all shaded.",
      set: [[66,2]] },
    // 2
    { hint: "No 2×2 block may be all shaded.",
      set: [[65,2]] },
    // 3
    { hint: "Suppose F4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F4 must be a shaded cell.",
      set: [[32,1]] },
    // 4
    { hint: "Suppose A7 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A7 must be a shaded cell.",
      set: [[54,1]] },
    // 5
    { hint: "Suppose B7 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B7 must be a shaded cell.",
      set: [[55,1]] },
    // 6
    { hint: "No 2×2 block may be all shaded.",
      set: [[46,2]] },
    // 7
    { hint: "Suppose C6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C6 must be a shaded cell.",
      set: [[47,1]] },
    // 8
    { hint: "Suppose C5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be a shaded cell.",
      set: [[38,1]] },
    // 9
    { hint: "Suppose C7 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C7 must be a shaded cell.",
      set: [[56,1]] },
    // 10
    { hint: "Suppose G8 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G8 must be a shaded cell.",
      set: [[69,1]] },
    // 11
    { hint: "Suppose G7 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G7 must be a shaded cell.",
      set: [[60,1]] },
    // 12
    { hint: "No 2×2 block may be all shaded.",
      set: [[59,2]] },
    // 13
    { hint: "Suppose E6 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be a white cell.",
      set: [[49,2]] },
    // 14
    { hint: "Suppose F9 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F9 must be a white cell.",
      set: [[77,2]] },
    // 15
    { hint: "Suppose E9 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E9 must be a white cell.",
      set: [[76,2]] },
    // 16
    { hint: "Suppose E3 is a shaded cell.\nThen E2 and E4 are white cells, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a white cell.",
      set: [[22,2]] },
    // 17
    { hint: "Suppose D4 is a shaded cell.\nThen C4 and E4 are white cells, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a white cell.",
      set: [[30,2]] },
    // 18
    { hint: "Suppose H6 is a shaded cell.\nThen H5 and H7 are white cells, since no 2×2 block may be all shaded.\nThen I8 is a shaded cell, since a snake end needs a shaded neighbour.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H6 must be a white cell.",
      set: [[52,2]] },
    // 19
    { hint: "Suppose H7 is a white cell.\nThen I8 is a shaded cell, since a snake end needs a shaded neighbour.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H7 must be a shaded cell.",
      set: [[61,1]] },
    // 20
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[7,1]] },
    // 21
    { hint: "Suppose H2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H2 must be a shaded cell.",
      set: [[16,1]] },
    // 22
    { hint: "No 2×2 block may be all shaded.",
      set: [[17,2]] },
    // 23
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[10,1]] },
    // 24
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[11,1]] },
    // 25
    { hint: "No 2×2 block may be all shaded.",
      set: [[1,2]] },
    // 26
    { hint: "No 2×2 block may be all shaded.",
      set: [[3,2]] },
    // 27
    { hint: "Suppose A1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 28
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[13,1]] },
    // 29
    { hint: "No 2×2 block may be all shaded.",
      set: [[5,2]] },
    // 30
    { hint: "Suppose G2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G2 must be a shaded cell.",
      set: [[15,1]] },
    // 31
    { hint: "No 2×2 block may be all shaded.",
      set: [[24,2]] },
    // 32
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[19,1]] },
    // 33
    { hint: "No 2×2 block may be all shaded.",
      set: [[20,2]] },
    // 34
    { hint: "Suppose A2 is a shaded cell.\nThen A3 is a white cell, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a white cell.",
      set: [[9,2]] },
    // 35
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[28,1]] },
    // 36
    { hint: "No 2×2 block may be all shaded.",
      set: [[18,2]] },
    // 37
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[31,1]] },
    // 38
    { hint: "Suppose C4 is a shaded cell.\nThen B5 is a white cell, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a white cell.",
      set: [[29,2]] },
    // 39
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[33,1]] },
    // 40
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[34,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
