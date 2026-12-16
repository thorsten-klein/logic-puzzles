// Pipelink, board 01 (size 2), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('pipelink', 1, {
  size: 2,
  id: 'eyJ2IjoxLCJnIjoicGlwZWxpbmsiLCJkIjp7Im4iOjQsImUiOiI1LDcsMTAsMTcifX0',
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
    { hint: "This cell already has its two lines.",
      set: [[6,2]] },
    // 5
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[8,1]] },
    // 6
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[9,1]] },
    // 7
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[11,1]] },
    // 8
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[12,1]] },
    // 9
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[15,1]] },
    // 10
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[16,1]] },
    // 11
    { hint: "This cell already has its two lines.",
      set: [[18,2]] },
    // 12
    { hint: "This cell already has its two lines.",
      set: [[19,2]] },
    // 13
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[20,1]] },
    // 14
    { hint: "This cell already has its two lines.",
      set: [[21,2]] },
    // 15
    { hint: "This cell already has its two lines.",
      set: [[22,2]] },
    // 16
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[23,1]] },
    // 17
    { hint: "Suppose this gets a cross. Then the lines form more than one loop. So a line goes here.",
      set: [[1,1]] },
    // 18
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[4,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
