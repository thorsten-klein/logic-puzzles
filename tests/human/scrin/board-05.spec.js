// Scrin, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('scrin', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoic2NyaW4iLCJkIjp7InIiOjcsImMiOjcsIm8iOiIwLDAsMSwwLDEsMCwwLDAsMCwwLDMsMCwwLDAsMywwLDAsMCwwLDMsMCwwLDAsMCwwLDAsMCwwLDAsMCwyLDAsMCwwLDAsMCwwLDAsMSwwLDAsNCwwLDAsMCwwLDMsMCwwIn19',
  steps: [
    // 1
    { hint: "Suppose D1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a white cell.",
      set: [[3,2]] },
    // 2
    { hint: "Suppose C2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a white cell.",
      set: [[9,2]] },
    // 3
    { hint: "Suppose E2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a white cell.",
      set: [[11,2]] },
    // 4
    { hint: "Suppose D3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a shaded cell.",
      set: [[17,1]] },
    // 5
    { hint: "Suppose C3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a white cell.",
      set: [[16,2]] },
    // 6
    { hint: "Suppose E3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a white cell.",
      set: [[18,2]] },
    // 7
    { hint: "Suppose C4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a white cell.",
      set: [[23,2]] },
    // 8
    { hint: "Suppose D4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a white cell.",
      set: [[24,2]] },
    // 9
    { hint: "Suppose B5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a white cell.",
      set: [[29,2]] },
    // 10
    { hint: "Suppose D5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a white cell.",
      set: [[31,2]] },
    // 11
    { hint: "Suppose C6 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C6 must be a white cell.",
      set: [[37,2]] },
    // 12
    { hint: "Suppose E6 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be a white cell.",
      set: [[39,2]] },
    // 13
    { hint: "Suppose D7 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D7 must be a white cell.",
      set: [[45,2]] },
    // 14
    { hint: "Suppose F7 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F7 must be a shaded cell.",
      set: [[47,1]] },
    // 15
    { hint: "Suppose F6 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F6 must be a white cell.",
      set: [[40,2]] },
    // 16
    { hint: "Suppose G7 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G7 must be a white cell.",
      set: [[48,2]] },
    // 17
    { hint: "Suppose G5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G5 must be a shaded cell.",
      set: [[34,1]] },
    // 18
    { hint: "Suppose F5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F5 must be a white cell.",
      set: [[33,2]] },
    // 19
    { hint: "Suppose G4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G4 must be a shaded cell.",
      set: [[27,1]] },
    // 20
    { hint: "Suppose G3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G3 must be a white cell.",
      set: [[20,2]] },
    // 21
    { hint: "Suppose F4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F4 must be a white cell.",
      set: [[26,2]] },
    // 22
    { hint: "Suppose F2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F2 must be a shaded cell.",
      set: [[12,1]] },
    // 23
    { hint: "Suppose F1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a white cell.",
      set: [[5,2]] },
    // 24
    { hint: "Suppose G2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G2 must be a white cell.",
      set: [[13,2]] },
    // 25
    { hint: "Suppose G1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G1 must be a white cell.",
      set: [[6,2]] },
    // 26
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[1,1]] },
    // 27
    { hint: "Suppose B2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a white cell.",
      set: [[8,2]] },
    // 28
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[7,1]] },
    // 29
    { hint: "Suppose A1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 30
    { hint: "Suppose B3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a white cell.",
      set: [[15,2]] },
    // 31
    { hint: "Suppose A4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a white cell.",
      set: [[21,2]] },
    // 32
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[22,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
