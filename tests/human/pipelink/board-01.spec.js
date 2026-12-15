// Pipelink, board 01 (size 2), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('pipelink', 1, {
  size: 2,
  id: 'eyJ2IjoxLCJnIjoicGlwZWxpbmsiLCJkIjp7Im4iOjQsImUiOiIxLDE2LDIxIn19',
  steps: [
    // 1
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[0,1]] },
    // 2
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[2,1]] },
    // 3
    { hint: "This cell already has its two lines.",
      set: [[3,2]] },
    // 4
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[4,1]] },
    // 5
    { hint: "This cell already has its two lines.",
      set: [[6,2]] },
    // 6
    { hint: "This cell already has its two lines.",
      set: [[7,2]] },
    // 7
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[9,1]] },
    // 8
    { hint: "This cell already has its two lines.",
      set: [[10,2]] },
    // 9
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[11,1]] },
    // 10
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[12,1]] },
    // 11
    { hint: "This cell already has its two lines.",
      set: [[13,2]] },
    // 12
    { hint: "This cell already has its two lines.",
      set: [[14,2]] },
    // 13
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[15,1]] },
    // 14
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[17,1]] },
    // 15
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[20,1]] },
    // 16
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[22,1]] },
    // 17
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[23,1]] },
    // 18
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[18,1]] },
    // 19
    { hint: "This cell already has its two lines.",
      set: [[5,2]] },
    // 20
    { hint: "This cell already has its two lines.",
      set: [[8,2]] },
    // 21
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[19,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
