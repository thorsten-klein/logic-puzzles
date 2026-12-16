// Stostone, board 04 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('stostone', 4, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoic3Rvc3RvbmUiLCJkIjp7InIiOjYsImMiOjYsImciOiIwNjAxMDEwNTA1MDUwMDAxMDEwMTAxMDUwMDAxMDEwMjAyMDIwMDAzMDQwNDAyMDIwMDAzMDQwNDA0MDcwMzAzMDMwNzA3MDciLCJuIjoiMiwzLDIsMyw0LC0xLC0xLC0xIn19',
  steps: [
    // 1
    { hint: "Every room needs at least one shaded cell.",
      set: [[0,1]] },
    // 2
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[1,2]] },
    // 3
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[6,2]] },
    // 4
    { hint: "Suppose E4 is a shaded cell.\nThen D4 and E5 are white cells, since cells next to each other across a room border are never both shaded.\nNow a rule is broken at C4: This room already has its 4 shaded cells.\nThat is not possible, so E4 must be a white cell.",
      set: [[22,2]] },
    // 5
    { hint: "Suppose A6 is a shaded cell.\nThen A5 is a white cell, since cells next to each other across a room border are never both shaded.\nThen A3 and A4 are shaded cells, since the room at A2 needs 2 shaded cells.\nThen B3 and B4 are white cells, since cells next to each other across a room border are never both shaded.\nNow a rule is broken at A1, A2, A3, A4, A5 and A6: This column already has half its cells shaded.\nThat is not possible, so A6 must be a white cell.",
      set: [[30,2]] },
    // 6
    { hint: "Suppose C5 is a shaded cell.\nThen B5 and C6 are white cells, since cells next to each other across a room border are never both shaded.\nNow a rule is broken at B4: This room already has its 3 shaded cells.\nThat is not possible, so C5 must be a white cell.",
      set: [[26,2]] },
    // 7
    { hint: "This room needs 4 shaded cells.",
      set: [[20,1],[21,1],[27,1],[28,1]] },
    // 8
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[14,2]] },
    // 9
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[15,2]] },
    // 10
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[19,2]] },
    // 11
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[33,2]] },
    // 12
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[29,2]] },
    // 13
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[34,2]] },
    // 14
    { hint: "This room needs 3 shaded cells.",
      set: [[25,1],[31,1],[32,1]] },
    // 15
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[24,2]] },
    // 16
    { hint: "The stones fill the bottom half, so every column has half its cells shaded.",
      set: [[12,1],[18,1]] },
    // 17
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[13,2]] },
    // 18
    { hint: "The stones fill the bottom half, so every column has half its cells shaded.",
      set: [[7,1]] },
    // 19
    { hint: "Every room needs at least one shaded cell.",
      set: [[35,1]] },
    // 20
    { hint: "Suppose E1 is a white cell.\nThen E2 and E3 are shaded cells, since the stones fill the bottom half, so every column has half its cells shaded.\nThen F2 is a white cell, since cells next to each other across a room border are never both shaded.\nNow a rule is broken at E2 and E3: Cells next to each other across a room border are never both shaded.\nThat is not possible, so E1 must be a shaded cell.",
      set: [[4,1]] },
    // 21
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[10,2]] },
    // 22
    { hint: "The stones fill the bottom half, so every column has half its cells shaded.",
      set: [[16,1]] },
    // 23
    { hint: "Suppose F3 is a white cell.\nThen F4 is a shaded cell, since the room at D3 needs 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F3 must be a shaded cell.",
      set: [[17,1]] },
    // 24
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[11,2]] },
    // 25
    { hint: "This room already has its 2 shaded cells.",
      set: [[23,2]] },
    // 26
    { hint: "The stones fill the bottom half, so every column has half its cells shaded.",
      set: [[5,1]] },
    // 27
    { hint: "Suppose C1 is a shaded cell.\nThen D1 is a white cell, since cells next to each other across a room border are never both shaded.\nThen C2 is a white cell, since this column already has half its cells shaded.\nThen D2 is a shaded cell, since the stones fill the bottom half, so every column has half its cells shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 28
    { hint: "The stones fill the bottom half, so every column has half its cells shaded.",
      set: [[8,1]] },
    // 29
    { hint: "This room needs 3 shaded cells.",
      set: [[9,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
