// Stostone, board 02 (size 2), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('stostone', 2, {
  size: 2,
  id: 'eyJ2IjoxLCJnIjoic3Rvc3RvbmUiLCJkIjp7InIiOjQsImMiOjQsImciOiIwMTAxMDEwMTAxMDEwMTAxMDAwMTAxMDIwMDAyMDIwMiIsIm4iOiIyLC0xLDMifX0',
  steps: [
    // 1
    { hint: "This room needs 2 shaded cells.",
      set: [[8,1],[12,1]] },
    // 2
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[4,2]] },
    // 3
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[9,2]] },
    // 4
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[13,2]] },
    // 5
    { hint: "This column already has half its cells shaded.",
      set: [[0,2]] },
    // 6
    { hint: "The stones fill the bottom half, so every column has half its cells shaded.",
      set: [[1,1],[5,1]] },
    // 7
    { hint: "This room needs 3 shaded cells.",
      set: [[11,1],[14,1],[15,1]] },
    // 8
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[7,2]] },
    // 9
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[10,2]] },
    // 10
    { hint: "This column already has half its cells shaded.",
      set: [[3,2]] },
    // 11
    { hint: "Suppose C1 is a white cell.\nThen C2 is a shaded cell, since the stones fill the bottom half, so every column has half its cells shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a shaded cell.",
      set: [[2,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
