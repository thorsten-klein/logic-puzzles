// Stostone, board 02 (size 2), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('stostone', 2, {
  size: 2,
  id: 'eyJ2IjoxLCJnIjoic3Rvc3RvbmUiLCJkIjp7InIiOjQsImMiOjQsImciOiIwMTAxMDEwMTAxMDEwMTAyMDAwMTAyMDIwMDAyMDIwMiIsIm4iOiIyLC0xLDQifX0',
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
    { hint: "Suppose C2 is a shaded cell.\nThen D2 and C3 are white cells, since cells next to each other across a room border are never both shaded.\nNow a rule is broken at D2: This room already has its 4 shaded cells.\nThat is not possible, so C2 must be a white cell.",
      set: [[6,2]] },
    // 8
    { hint: "Suppose D1 is a shaded cell.\nThen D2 is a white cell, since cells next to each other across a room border are never both shaded.\nThen C3, D3, C4 and D4 are shaded cells, since the room at D2 needs 4 shaded cells.\nThen C1 is a white cell, since this column already has half its cells shaded.\nNow a rule is broken at D1, D2, D3 and D4: This column already has half its cells shaded.\nThat is not possible, so D1 must be a white cell.",
      set: [[3,2]] },
    // 9
    { hint: "Suppose C3 is a white cell.\nThen C1 and C4 are shaded cells, since the stones fill the bottom half, so every column has half its cells shaded.\nThen D2, D3 and D4 are shaded cells, since the room at D2 needs 4 shaded cells.\nNow a rule is broken at D1, D2, D3 and D4: This column already has half its cells shaded.\nThat is not possible, so C3 must be a shaded cell.",
      set: [[10,1]] },
    // 10
    { hint: "Suppose C1 is a shaded cell.\nThen C4 is a white cell, since this column already has half its cells shaded.\nThen D2, D3 and D4 are shaded cells, since the room at D2 needs 4 shaded cells.\nNow a rule is broken at D1, D2, D3 and D4: This column already has half its cells shaded.\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 11
    { hint: "The stones fill the bottom half, so every column has half its cells shaded.",
      set: [[14,1]] },
    // 12
    { hint: "Suppose D3 is a white cell.\nThen D2 and D4 are shaded cells, since the stones fill the bottom half, so every column has half its cells shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a shaded cell.",
      set: [[11,1]] },
    // 13
    { hint: "Suppose D2 is a shaded cell.\nThen D4 is a white cell, since this column already has half its cells shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a white cell.",
      set: [[7,2]] },
    // 14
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
