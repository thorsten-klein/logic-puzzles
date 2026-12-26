// Stostone, board 03 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('stostone', 3, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoic3Rvc3RvbmUiLCJkIjp7InIiOjYsImMiOjYsImciOiIwNzAxMDEwMTA2MDYwNzAxMDEwMTAxMDYwMDAxMDEwMTAyMDIwMDAwMDEwNTAzMDMwMDA0MDQwNTA1MDMwMDA0MDQwNTAzMDMiLCJuIjoiLTEsLTEsLTEsNCwzLC0xLC0xLDEifX0',
  steps: [
    // 1
    { hint: "Suppose F4 is a white cell.\nThen E4, F5, E6 and F6 are shaded cells, since the room at E4 needs 4 shaded cells.\nNow the shaded cells at E4 and F5 can no longer connect inside their room. So F4 is a shaded cell.",
      set: [[23,1]] },
    // 2
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[17,2]] },
    // 3
    { hint: "Every room needs at least one shaded cell.",
      set: [[16,1]] },
    // 4
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[10,2]] },
    // 5
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[15,2]] },
    // 6
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[22,2]] },
    // 7
    { hint: "This room needs 4 shaded cells.",
      set: [[29,1],[34,1],[35,1]] },
    // 8
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[28,2]] },
    // 9
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[33,2]] },
    // 10
    { hint: "The stones fill the bottom half, so every column has half its cells shaded.",
      set: [[4,1]] },
    // 11
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[3,2]] },
    // 12
    { hint: "The stones fill the bottom half, so every column has half its cells shaded.",
      set: [[9,1],[21,1],[27,1]] },
    // 13
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[20,2]] },
    // 14
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[26,2]] },
    // 15
    { hint: "This column already has half its cells shaded.",
      set: [[5,2],[11,2]] },
    // 16
    { hint: "This room needs 3 shaded cells.",
      set: [[25,1],[31,1],[32,1]] },
    // 17
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[19,2]] },
    // 18
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[24,2]] },
    // 19
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[30,2]] },
    // 20
    { hint: "Suppose A1 is a white cell.\nThen A2, A3 and A4 are shaded cells, since the stones fill the bottom half, so every column has half its cells shaded.\nNow a rule is broken at A2 and A3: Cells next to each other across a room border are never both shaded. So A1 is a shaded cell.",
      set: [[0,1]] },
    // 21
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[1,2]] },
    // 22
    { hint: "This room already has its 1 shaded cells.",
      set: [[6,2]] },
    // 23
    { hint: "The stones fill the bottom half, so every column has half its cells shaded.",
      set: [[12,1],[18,1]] },
    // 24
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[13,2]] },
    // 25
    { hint: "The stones fill the bottom half, so every column has half its cells shaded.",
      set: [[7,1]] },
    // 26
    { hint: "Suppose C2 is a white cell.\nNow the shaded cells at B2 and D2 can no longer connect inside their room. So C2 is a shaded cell.",
      set: [[8,1]] },
    // 27
    { hint: "Suppose C1 is a shaded cell.\nThen C3 is a white cell, since this column already has half its cells shaded.\nNow the stones do not fill the bottom half when they fall. So C1 is a white cell.",
      set: [[2,2]] },
    // 28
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
