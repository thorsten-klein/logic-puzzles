// Stostone, board 05 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('stostone', 5, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoic3Rvc3RvbmUiLCJkIjp7InIiOjYsImMiOjYsImciOiIwMTAxMDEwMTAzMDQwMDAxMDEwMzAzMDQwMDAwMDIwMjAzMDQwNjA1MDIwMjAzMDQwNjA2MDIwMjAyMDQwNjA2MDYwNzA3MDciLCJuIjoiMiwtMSwzLC0xLC0xLC0xLDMsMSJ9fQ',
  steps: [
    // 1
    { hint: "Every room needs at least one shaded cell.",
      set: [[19,1]] },
    // 2
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[13,2]] },
    // 3
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[18,2]] },
    // 4
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[20,2]] },
    // 5
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[25,2]] },
    // 6
    { hint: "This room needs 2 shaded cells.",
      set: [[6,1],[12,1]] },
    // 7
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[0,2]] },
    // 8
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[7,2]] },
    // 9
    { hint: "The stones fill the bottom half, so every column has half its cells shaded.",
      set: [[1,1],[31,1]] },
    // 10
    { hint: "Suppose C6 is a white cell.\nThen A5 and A6 are shaded cells, since the room at A4 needs 3 shaded cells.\nNow a rule is broken at A1, A2, A3, A4, A5 and A6: This column already has half its cells shaded.\nThat is not possible, so C6 must be a shaded cell.",
      set: [[32,1]] },
    // 11
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[26,2]] },
    // 12
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[33,2]] },
    // 13
    { hint: "Suppose A5 is a shaded cell.\nThen A6 is a white cell, since this column already has half its cells shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a white cell.",
      set: [[24,2]] },
    // 14
    { hint: "The stones fill the bottom half, so every column has half its cells shaded.",
      set: [[30,1]] },
    // 15
    { hint: "Suppose C1 is a white cell.\nThen C2 and C3 are shaded cells, since the stones fill the bottom half, so every column has half its cells shaded.\nThen D2 is a white cell, since cells next to each other across a room border are never both shaded.\nNow a rule is broken at C2 and C3: Cells next to each other across a room border are never both shaded.\nThat is not possible, so C1 must be a shaded cell.",
      set: [[2,1]] },
    // 16
    { hint: "Suppose D2 is a shaded cell.\nThen D1, C2 and D3 are white cells, since cells next to each other across a room border are never both shaded.\nThen C3, D4 and D5 are shaded cells, since the stones fill the bottom half, so every column has half its cells shaded.\nThen E5 is a white cell, since the room at C3 already has its 3 shaded cells.\nThen E4 is a white cell, since cells next to each other across a room border are never both shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a white cell.",
      set: [[9,2]] },
    // 17
    { hint: "Suppose D4 is a white cell.\nThen D1, D3 and D5 are shaded cells, since the stones fill the bottom half, so every column has half its cells shaded.\nThen E1 and E3 are white cells, since cells next to each other across a room border are never both shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a shaded cell.",
      set: [[21,1]] },
    // 18
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[22,2]] },
    // 19
    { hint: "Suppose D5 is a white cell.\nThen D1 and D3 are shaded cells, since the stones fill the bottom half, so every column has half its cells shaded.\nThen E1 and E3 are white cells, since cells next to each other across a room border are never both shaded.\nThen E2, E5 and E6 are shaded cells, since the stones fill the bottom half, so every column has half its cells shaded.\nThen C3 is a white cell, since the room at C3 already has its 3 shaded cells.\nThen F6 is a white cell, since the room at D6 already has its 1 shaded cells.\nThen F2 and F5 are white cells, since cells next to each other across a room border are never both shaded.\nNow a rule is broken at E5 and E6: Cells next to each other across a room border are never both shaded.\nThat is not possible, so D5 must be a shaded cell.",
      set: [[27,1]] },
    // 20
    { hint: "Suppose C2 is a white cell.\nThen C3 is a shaded cell, since the stones fill the bottom half, so every column has half its cells shaded.\nThen D3 and E5 are white cells, since the room at C3 already has its 3 shaded cells.\nThen D1 is a shaded cell, since the stones fill the bottom half, so every column has half its cells shaded.\nThen E1 is a white cell, since cells next to each other across a room border are never both shaded.\nThen E2, E3 and E6 are shaded cells, since the stones fill the bottom half, so every column has half its cells shaded.\nThen F6 is a white cell, since the room at D6 already has its 1 shaded cells.\nThen F2 and F3 are white cells, since cells next to each other across a room border are never both shaded.\nThen F1, F4 and F5 are shaded cells, since the stones fill the bottom half, so every column has half its cells shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a shaded cell.",
      set: [[8,1]] },
    // 21
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[14,2]] },
    // 22
    { hint: "Suppose D1 is a shaded cell.\nThen E1 is a white cell, since cells next to each other across a room border are never both shaded.\nThen D3 is a white cell, since this column already has half its cells shaded.\nThen E5 is a shaded cell, since the room at C3 needs 3 shaded cells.\nThen F5 and E6 are white cells, since cells next to each other across a room border are never both shaded.\nThen E2 and E3 are shaded cells, since the stones fill the bottom half, so every column has half its cells shaded.\nThen F6 is a shaded cell, since the room at D6 needs 1 shaded cells.\nThen F2 and F3 are white cells, since cells next to each other across a room border are never both shaded.\nThen F1 and F4 are shaded cells, since the stones fill the bottom half, so every column has half its cells shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a white cell.",
      set: [[3,2]] },
    // 23
    { hint: "The stones fill the bottom half, so every column has half its cells shaded.",
      set: [[15,1]] },
    // 24
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[16,2]] },
    // 25
    { hint: "This room already has its 3 shaded cells.",
      set: [[28,2]] },
    // 26
    { hint: "The stones fill the bottom half, so every column has half its cells shaded.",
      set: [[4,1],[10,1],[34,1]] },
    // 27
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[5,2]] },
    // 28
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[11,2]] },
    // 29
    { hint: "This room already has its 1 shaded cells.",
      set: [[35,2]] },
    // 30
    { hint: "The stones fill the bottom half, so every column has half its cells shaded.",
      set: [[17,1],[23,1],[29,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
