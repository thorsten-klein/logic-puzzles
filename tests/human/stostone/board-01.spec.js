// Stostone, board 01 (size 2), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('stostone', 1, {
  size: 2,
  id: 'eyJ2IjoxLCJnIjoic3Rvc3RvbmUiLCJkIjp7InIiOjQsImMiOjQsImciOiIwMDAxMDIwMjAwMDEwMjAyMDMwMTA0MDIwMzAzMDQwNCIsIm4iOiItMSwtMSwyLC0xLC0xIn19',
  steps: [
    // 1
    { hint: "Suppose A3 is a shaded cell.\nThen A2 and B3 are white cells, since cells next to each other across a room border are never both shaded.\nThen A1 is a shaded cell, since every room needs at least one shaded cell.\nThen B1 is a white cell, since cells next to each other across a room border are never both shaded.\nThen A4 is a white cell, since this column already has half its cells shaded.\nThen B2 and B4 are shaded cells, since the stones fill the bottom half, so every column has half its cells shaded.\nThen C2 and C4 are white cells, since cells next to each other across a room border are never both shaded.\nThen C1 and C3 are shaded cells, since the stones fill the bottom half, so every column has half its cells shaded.\nThen D3 is a white cell, since cells next to each other across a room border are never both shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a white cell.",
      set: [[8,2]] },
    // 2
    { hint: "Suppose A4 is a white cell.\nThen A1 and A2 are shaded cells, since the stones fill the bottom half, so every column has half its cells shaded.\nThen B4 is a shaded cell, since every room needs at least one shaded cell.\nThen B1, B2, B3 and C4 are white cells, since cells next to each other across a room border are never both shaded.\nNow a rule is broken at B1, B2, B3 and B4: This column already has half its cells shaded.\nThat is not possible, so A4 must be a shaded cell.",
      set: [[12,1]] },
    // 3
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[0,1]] },
    // 4
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[1,2]] },
    // 5
    { hint: "This column already has half its cells shaded.",
      set: [[4,2]] },
    // 6
    { hint: "Suppose B2 is a white cell.\nThen B3 and B4 are shaded cells, since the stones fill the bottom half, so every column has half its cells shaded.\nThen C3 is a white cell, since cells next to each other across a room border are never both shaded.\nNow a rule is broken at B3 and B4: Cells next to each other across a room border are never both shaded.\nThat is not possible, so B2 must be a shaded cell.",
      set: [[5,1]] },
    // 7
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[6,2]] },
    // 8
    { hint: "Suppose C1 is a white cell.\nThen C3 and C4 are shaded cells, since the stones fill the bottom half, so every column has half its cells shaded.\nThen B3, D3 and B4 are white cells, since cells next to each other across a room border are never both shaded.\nNow a rule is broken at B1, B2, B3 and B4: This column already has half its cells shaded.\nThat is not possible, so C1 must be a shaded cell.",
      set: [[2,1]] },
    // 9
    { hint: "Suppose D2 is a shaded cell.\nThen D1 and D3 are white cells, since the room at C1 already has its 2 shaded cells.\nThen D4 is a shaded cell, since the stones fill the bottom half, so every column has half its cells shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a white cell.",
      set: [[7,2]] },
    // 10
    { hint: "Suppose D4 is a white cell.\nThen D1 and D3 are shaded cells, since the stones fill the bottom half, so every column has half its cells shaded.\nNow a rule is broken at C1: This room already has its 2 shaded cells.\nThat is not possible, so D4 must be a shaded cell.",
      set: [[15,1]] },
    // 11
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[11,2]] },
    // 12
    { hint: "The stones fill the bottom half, so every column has half its cells shaded.",
      set: [[3,1]] },
    // 13
    { hint: "Suppose B3 is a white cell.\nThen B4 is a shaded cell, since the stones fill the bottom half, so every column has half its cells shaded.\nThen C4 is a white cell, since cells next to each other across a room border are never both shaded.\nThen C3 is a shaded cell, since the stones fill the bottom half, so every column has half its cells shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a shaded cell.",
      set: [[9,1]] },
    // 14
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[10,2]] },
    // 15
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[13,2]] },
    // 16
    { hint: "The stones fill the bottom half, so every column has half its cells shaded.",
      set: [[14,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
