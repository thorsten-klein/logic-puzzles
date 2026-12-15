// Sashikabe, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sashikabe', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoic2FzaGlrYWJlIiwiZCI6eyJyIjo3LCJjIjo3LCJnIjoiMCwwLDAsMCw0MywwLDAsMCwwLDQyLDAsMCwwLDAsMCw0MCwwLDUsNDIsMCwwLDAsMCwwLDAsMCwwLDAsMCw0MSwwLDAsMCw0MSwwLDAsMCwwLDAsMCwwLDAsMCwxLDAsMCw0MywwLDAifX0',
  steps: [
    // 1
    { hint: "Suppose D2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a shaded cell.",
      set: [[10,1]] },
    // 2
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[0,1]] },
    // 3
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[1,1]] },
    // 4
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[2,1]] },
    // 5
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[3,1]] },
    // 6
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[7,1]] },
    // 7
    { hint: "No 2×2 block may be all shaded.",
      set: [[8,2]] },
    // 8
    { hint: "Suppose A3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a shaded cell.",
      set: [[14,1]] },
    // 9
    { hint: "Suppose C3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a shaded cell.",
      set: [[16,1]] },
    // 10
    { hint: "Suppose C4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a shaded cell.",
      set: [[23,1]] },
    // 11
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[11,1]] },
    // 12
    { hint: "Suppose F1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a white cell.",
      set: [[5,2]] },
    // 13
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[12,1]] },
    // 14
    { hint: "Suppose G1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G1 must be a white cell.",
      set: [[6,2]] },
    // 15
    { hint: "Suppose G2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G2 must be a white cell.",
      set: [[13,2]] },
    // 16
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[19,1]] },
    // 17
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[21,1]] },
    // 18
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[22,1]] },
    // 19
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[25,1]] },
    // 20
    { hint: "Suppose D4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a white cell.",
      set: [[24,2]] },
    // 21
    { hint: "Suppose D5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a white cell.",
      set: [[31,2]] },
    // 22
    { hint: "Suppose C5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be a shaded cell.",
      set: [[30,1]] },
    // 23
    { hint: "Suppose E5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a shaded cell.",
      set: [[32,1]] },
    // 24
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[26,1]] },
    // 25
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[27,1]] },
    // 26
    { hint: "No 2×2 block may be all shaded.",
      set: [[20,2]] },
    // 27
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[28,1]] },
    // 28
    { hint: "Suppose B6 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B6 must be a white cell.",
      set: [[36,2]] },
    // 29
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[34,1]] },
    // 30
    { hint: "Suppose F6 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F6 must be a white cell.",
      set: [[40,2]] },
    // 31
    { hint: "Suppose E6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be a shaded cell.",
      set: [[39,1]] },
    // 32
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[35,1]] },
    // 33
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[37,1]] },
    // 34
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[38,1]] },
    // 35
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[41,1]] },
    // 36
    { hint: "Suppose F7 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F7 must be a white cell.",
      set: [[47,2]] },
    // 37
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[42,1]] },
    // 38
    { hint: "Suppose C7 is a shaded cell.\nThen D7 is a white cell, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C7 must be a white cell.",
      set: [[44,2]] },
    // 39
    { hint: "Suppose D7 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D7 must be a shaded cell.",
      set: [[45,1]] },
    // 40
    { hint: "Suppose G7 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G7 must be a shaded cell.",
      set: [[48,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
