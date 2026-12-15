// Miraringutairu, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('miraringutairu', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibWlyYXJpbmd1dGFpcnUiLCJkIjp7InIiOjcsImMiOjcsImciOiIwLDAsNCwwLDAsMCwwLDAsMSwwLDAsMCwwLDAsMCw0LDAsMCwxLDAsMCwwLDEsMCw0LDAsMCwwLDIsMCwwLDAsMCw0LDAsMCwxLDAsMSwwLDEsMSwwLDAsMSwwLDAsMCwwIn19',
  steps: [
    // 1
    { hint: "Suppose B1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 2
    { hint: "Suppose A2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a white cell.",
      set: [[7,2]] },
    // 3
    { hint: "Suppose A1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 4
    { hint: "Suppose C2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a white cell.",
      set: [[9,2]] },
    // 5
    { hint: "Suppose D1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a shaded cell.",
      set: [[3,1]] },
    // 6
    { hint: "Suppose A3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a white cell.",
      set: [[14,2]] },
    // 7
    { hint: "Suppose C3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a white cell.",
      set: [[16,2]] },
    // 8
    { hint: "Suppose A4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a white cell.",
      set: [[21,2]] },
    // 9
    { hint: "Suppose C4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a white cell.",
      set: [[23,2]] },
    // 10
    { hint: "Suppose F4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F4 must be a white cell.",
      set: [[26,2]] },
    // 11
    { hint: "Suppose B5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a white cell.",
      set: [[29,2]] },
    // 12
    { hint: "Suppose E5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a white cell.",
      set: [[32,2]] },
    // 13
    { hint: "Suppose G5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G5 must be a white cell.",
      set: [[34,2]] },
    // 14
    { hint: "Suppose A6 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A6 must be a white cell.",
      set: [[35,2]] },
    // 15
    { hint: "Suppose E6 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be a white cell.",
      set: [[39,2]] },
    // 16
    { hint: "Suppose F7 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F7 must be a white cell.",
      set: [[47,2]] },
    // 17
    { hint: "Suppose G7 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G7 must be a white cell.",
      set: [[48,2]] },
    // 18
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[4,1]] },
    // 19
    { hint: "Suppose F1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a white cell.",
      set: [[5,2]] },
    // 20
    { hint: "Suppose D2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a white cell.",
      set: [[10,2]] },
    // 21
    { hint: "Suppose E2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a white cell.",
      set: [[11,2]] },
    // 22
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[25,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
