// Stostone, board 01 (size 2), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('stostone', 1, {
  size: 2,
  id: 'eyJ2IjoxLCJnIjoic3Rvc3RvbmUiLCJkIjp7InIiOjQsImMiOjQsImciOiIwMDAwMDAwMzAwMDAwMDAwMDIwMDAxMDEwMjAyMDIwMiIsIm4iOiItMSwtMSwzLC0xIn19',
  steps: [
    // 1
    { hint: "Every room needs at least one shaded cell.",
      set: [[3,1]] },
    // 2
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[2,2]] },
    // 3
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[7,2]] },
    // 4
    { hint: "Suppose C2 is a white cell.\nThen C3 and C4 are shaded cells, since the stones fill the bottom half, so every column has half its cells shaded.\nNow a rule is broken at C3 and C4: Cells next to each other across a room border are never both shaded. So C2 is a shaded cell.",
      set: [[6,1]] },
    // 5
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[10,2]] },
    // 6
    { hint: "The stones fill the bottom half, so every column has half its cells shaded.",
      set: [[14,1]] },
    // 7
    { hint: "Every room needs at least one shaded cell.",
      set: [[11,1]] },
    // 8
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[15,2]] },
    // 9
    { hint: "Suppose A4 is a white cell.\nThen A3 and B4 are shaded cells, since the room at A3 needs 3 shaded cells.\nNow the shaded cells at A3 and B4 can no longer connect inside their room. So A4 is a shaded cell.",
      set: [[12,1]] },
    // 10
    { hint: "Suppose B4 is a white cell.\nNow the shaded cells at A4 and C4 can no longer connect inside their room. So B4 is a shaded cell.",
      set: [[13,1]] },
    // 11
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[9,2]] },
    // 12
    { hint: "This room already has its 3 shaded cells.",
      set: [[8,2]] },
    // 13
    { hint: "Suppose B1 is a shaded cell.\nThen B2 is a white cell, since this column already has half its cells shaded.\nNow the shaded cells at B1 and C2 can no longer connect inside their room. So B1 is a white cell.",
      set: [[1,2]] },
    // 14
    { hint: "The stones fill the bottom half, so every column has half its cells shaded.",
      set: [[5,1]] },
    // 15
    { hint: "Suppose A1 is a shaded cell.\nThen A2 is a white cell, since this column already has half its cells shaded.\nNow the shaded cells at A1 and B2 can no longer connect inside their room. So A1 is a white cell.",
      set: [[0,2]] },
    // 16
    { hint: "The stones fill the bottom half, so every column has half its cells shaded.",
      set: [[4,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
