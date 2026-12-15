// Turf, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('turf', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoidHVyZiIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjIsNCw1LDAsNCwyLDIsMCwwLDgsMCwwLDAsMSw0LDE4LDAsMCwwLDAsMCwwLDgsMCwwLDAsMCw0LDAsMCwwLDAsMCwxNiwwLDQifX0',
  steps: [
    // 1
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[5,1]] },
    // 2
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[6,1]] },
    // 3
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[7,1]] },
    // 4
    { hint: "Suppose A1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 5
    { hint: "Suppose B1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 6
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[11,1]] },
    // 7
    { hint: "Suppose E1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a white cell.",
      set: [[4,2]] },
    // 8
    { hint: "Suppose E2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a white cell.",
      set: [[10,2]] },
    // 9
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[12,1]] },
    // 10
    { hint: "Suppose B3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a shaded cell.",
      set: [[13,1]] },
    // 11
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[14,1]] },
    // 12
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[18,1]] },
    // 13
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[19,1]] },
    // 14
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[20,1]] },
    // 15
    { hint: "Suppose C2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a white cell.",
      set: [[8,2]] },
    // 16
    { hint: "Suppose C1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 17
    { hint: "Suppose D2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a white cell.",
      set: [[9,2]] },
    // 18
    { hint: "Suppose D1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a white cell.",
      set: [[3,2]] },
    // 19
    { hint: "Suppose D3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a white cell.",
      set: [[15,2]] },
    // 20
    { hint: "Suppose E3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a white cell.",
      set: [[16,2]] },
    // 21
    { hint: "Suppose D4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a white cell.",
      set: [[21,2]] },
    // 22
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[24,1]] },
    // 23
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[25,1]] },
    // 24
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[26,1]] },
    // 25
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[27,1]] },
    // 26
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[30,1]] },
    // 27
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[31,1]] },
    // 28
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[32,1]] },
    // 29
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[33,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
