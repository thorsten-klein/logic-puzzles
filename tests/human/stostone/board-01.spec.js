// Stostone, board 01 (size 2), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('stostone', 1, {
  size: 2,
  id: 'eyJ2IjoxLCJnIjoic3Rvc3RvbmUiLCJkIjp7InIiOjQsImMiOjQsImciOiIwMDAwMDIwMjAwMDEwMTAyMDMwMTAxMDMwMzAzMDMwMyIsIm4iOiIxLDIsLTEsLTEifX0',
  steps: [
    // 1
    { hint: "Suppose A2 is a shaded cell.\nThen B2 and A3 are white cells, since cells next to each other across a room border are never both shaded.\nThen A1 and B1 are white cells, since the room at A1 already has its 1 shaded cells.\nThen A4, B3 and B4 are shaded cells, since the stones fill the bottom half, so every column has half its cells shaded.\nNow a rule is broken at B3 and B4: Cells next to each other across a room border are never both shaded.\nThat is not possible, so A2 must be a white cell.",
      set: [[4,2]] },
    // 2
    { hint: "Suppose A4 is a white cell.\nThen A1 and A3 are shaded cells, since the stones fill the bottom half, so every column has half its cells shaded.\nThen B1 is a white cell, since the room at A1 already has its 1 shaded cells.\nThen B3 is a white cell, since cells next to each other across a room border are never both shaded.\nThen B2 and B4 are shaded cells, since the stones fill the bottom half, so every column has half its cells shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a shaded cell.",
      set: [[12,1]] },
    // 3
    { hint: "Suppose B3 is a shaded cell.\nThen A3 and B4 are white cells, since cells next to each other across a room border are never both shaded.\nThen A1 is a shaded cell, since the stones fill the bottom half, so every column has half its cells shaded.\nThen B1 is a white cell, since the room at A1 already has its 1 shaded cells.\nThen B2 is a shaded cell, since the stones fill the bottom half, so every column has half its cells shaded.\nThen C2 and C3 are white cells, since the room at B2 already has its 2 shaded cells.\nThen C1 and C4 are shaded cells, since the stones fill the bottom half, so every column has half its cells shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a white cell.",
      set: [[9,2]] },
    // 4
    { hint: "Suppose B4 is a white cell.\nThen B1 and B2 are shaded cells, since the stones fill the bottom half, so every column has half its cells shaded.\nThen A1 is a white cell, since the room at A1 already has its 1 shaded cells.\nThen C1 is a white cell, since cells next to each other across a room border are never both shaded.\nNow a rule is broken at B1 and B2: Cells next to each other across a room border are never both shaded.\nThat is not possible, so B4 must be a shaded cell.",
      set: [[13,1]] },
    // 5
    { hint: "Suppose C1 is a shaded cell.\nThen B1 and C2 are white cells, since cells next to each other across a room border are never both shaded.\nThen B2 is a shaded cell, since the stones fill the bottom half, so every column has half its cells shaded.\nThen A1 is a shaded cell, since the room at A1 needs 1 shaded cells.\nThen C3 is a shaded cell, since the room at B2 needs 2 shaded cells.\nThen D3 and C4 are white cells, since cells next to each other across a room border are never both shaded.\nThen A3 is a white cell, since this column already has half its cells shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 6
    { hint: "Suppose C2 is a white cell.\nThen C3 and C4 are shaded cells, since the stones fill the bottom half, so every column has half its cells shaded.\nThen B2 is a shaded cell, since the room at B2 needs 2 shaded cells.\nThen B1 and D3 are white cells, since cells next to each other across a room border are never both shaded.\nNow a rule is broken at C3 and C4: Cells next to each other across a room border are never both shaded.\nThat is not possible, so C2 must be a shaded cell.",
      set: [[6,1]] },
    // 7
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[7,2]] },
    // 8
    { hint: "Every room needs at least one shaded cell.",
      set: [[3,1]] },
    // 9
    { hint: "Suppose A1 is a white cell.\nThen A3 is a shaded cell, since the stones fill the bottom half, so every column has half its cells shaded.\nThen B1 is a shaded cell, since the room at A1 needs 1 shaded cells.\nThen B2 is a white cell, since cells next to each other across a room border are never both shaded.\nThen C3 is a shaded cell, since the room at B2 needs 2 shaded cells.\nThen D3 and C4 are white cells, since cells next to each other across a room border are never both shaded.\nThen D4 is a shaded cell, since the stones fill the bottom half, so every column has half its cells shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a shaded cell.",
      set: [[0,1]] },
    // 10
    { hint: "This column already has half its cells shaded.",
      set: [[8,2]] },
    // 11
    { hint: "This room already has its 1 shaded cells.",
      set: [[1,2]] },
    // 12
    { hint: "The stones fill the bottom half, so every column has half its cells shaded.",
      set: [[5,1]] },
    // 13
    { hint: "This room already has its 2 shaded cells.",
      set: [[10,2]] },
    // 14
    { hint: "The stones fill the bottom half, so every column has half its cells shaded.",
      set: [[14,1]] },
    // 15
    { hint: "Suppose D3 is a shaded cell.\nThen D4 is a white cell, since this column already has half its cells shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a white cell.",
      set: [[11,2]] },
    // 16
    { hint: "The stones fill the bottom half, so every column has half its cells shaded.",
      set: [[15,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
