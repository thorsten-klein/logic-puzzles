// Stostone, board 02 (size 2), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('stostone', 2, {
  size: 2,
  id: 'eyJ2IjoxLCJnIjoic3Rvc3RvbmUiLCJkIjp7InIiOjQsImMiOjQsImciOiIwMDAwMDAwMDAwMDAwMDAzMDEwMzAzMDMwMTAyMDIwMyIsIm4iOiI0LC0xLDIsLTEifX0',
  steps: [
    // 1
    { hint: "This room needs 2 shaded cells.",
      set: [[13,1],[14,1]] },
    // 2
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[9,2]] },
    // 3
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[10,2]] },
    // 4
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[12,2]] },
    // 5
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[15,2]] },
    // 6
    { hint: "Every room needs at least one shaded cell.",
      set: [[8,1]] },
    // 7
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[4,2]] },
    // 8
    { hint: "The stones fill the bottom half, so every column has half its cells shaded.",
      set: [[0,1]] },
    // 9
    { hint: "Suppose B1 is a white cell.\nThen B2 is a shaded cell, since the stones fill the bottom half, so every column has half its cells shaded.\nNow the shaded cells at A1 and B2 can no longer connect inside their room. So B1 is a shaded cell.",
      set: [[1,1]] },
    // 10
    { hint: "This column already has half its cells shaded.",
      set: [[5,2]] },
    // 11
    { hint: "Suppose C1 is a white cell.\nThen C2 is a shaded cell, since the stones fill the bottom half, so every column has half its cells shaded.\nNow the shaded cells at A1 and C2 can no longer connect inside their room. So C1 is a shaded cell.",
      set: [[2,1]] },
    // 12
    { hint: "This column already has half its cells shaded.",
      set: [[6,2]] },
    // 13
    { hint: "This room needs 4 shaded cells.",
      set: [[3,1]] },
    // 14
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[7,2]] },
    // 15
    { hint: "The stones fill the bottom half, so every column has half its cells shaded.",
      set: [[11,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
