// Sashikabe, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sashikabe', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoic2FzaGlrYWJlIiwiZCI6eyJyIjo3LCJjIjo3LCJnIjoiMCwwLDQyLDAsMCwwLDAsMCwwLDAsNDEsMCwwLDAsMCwwLDAsMSwwLDQsMCwwLDAsMCwwLDAsMCwwLDAsMCw0MywwLDAsNDEsMCwwLDAsMCw0MCwwLDQsMCw1LDQyLDAsMCwwLDAsMCJ9fQ',
  steps: [
    // 1
    { hint: "Suppose C2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a shaded cell.",
      set: [[9,1]] },
    // 2
    { hint: "Suppose E3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a shaded cell.",
      set: [[18,1]] },
    // 3
    { hint: "Suppose F4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F4 must be a shaded cell.",
      set: [[26,1]] },
    // 4
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[3,1]] },
    // 5
    { hint: "Suppose B1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 6
    { hint: "Suppose E1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a shaded cell.",
      set: [[4,1]] },
    // 7
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[5,1]] },
    // 8
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[6,1]] },
    // 9
    { hint: "Suppose F2 is a shaded cell.\nThen E2 and G2 are white cells, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F2 must be a white cell.",
      set: [[12,2]] },
    // 10
    { hint: "Suppose E2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a shaded cell.",
      set: [[11,1]] },
    // 11
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[8,1]] },
    // 12
    { hint: "Suppose A1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 13
    { hint: "Suppose A2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a white cell.",
      set: [[7,2]] },
    // 14
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[13,1]] },
    // 15
    { hint: "Suppose G3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G3 must be a white cell.",
      set: [[20,2]] },
    // 16
    { hint: "Suppose E4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a shaded cell.",
      set: [[25,1]] },
    // 17
    { hint: "Suppose G4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G4 must be a shaded cell.",
      set: [[27,1]] },
    // 18
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[15,1]] },
    // 19
    { hint: "No 2×2 block may be all shaded.",
      set: [[16,2]] },
    // 20
    { hint: "Suppose C4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a shaded cell.",
      set: [[23,1]] },
    // 21
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[21,1]] },
    // 22
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[22,1]] },
    // 23
    { hint: "No 2×2 block may be all shaded.",
      set: [[14,2]] },
    // 24
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[24,1]] },
    // 25
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[29,1]] },
    // 26
    { hint: "No 2×2 block may be all shaded.",
      set: [[28,2]] },
    // 27
    { hint: "Suppose A6 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A6 must be a white cell.",
      set: [[35,2]] },
    // 28
    { hint: "Suppose B6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B6 must be a shaded cell.",
      set: [[36,1]] },
    // 29
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[32,1]] },
    // 30
    { hint: "No 2×2 block may be all shaded.",
      set: [[31,2]] },
    // 31
    { hint: "Suppose C6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C6 must be a shaded cell.",
      set: [[37,1]] },
    // 32
    { hint: "Suppose E6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be a shaded cell.",
      set: [[39,1]] },
    // 33
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[34,1]] },
    // 34
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[44,1]] },
    // 35
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[45,1]] },
    // 36
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[46,1]] },
    // 37
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[47,1]] },
    // 38
    { hint: "Suppose G6 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G6 must be a white cell.",
      set: [[41,2]] },
    // 39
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
