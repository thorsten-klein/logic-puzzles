// Stostone, board 05 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('stostone', 5, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoic3Rvc3RvbmUiLCJkIjp7InIiOjYsImMiOjYsImciOiIwMTAxMDEwMTAzMDMwMDAwMDAwMTAzMDMwMDAwMDAwMjAyMDIwNDA0MDQwMjAyMDIwNDA0MDUwMjAyMDYwNDA0MDUwNTA1MDYiLCJuIjoiLTEsNCwyLC0xLDIsLTEsLTEifX0',
  steps: [
    // 1
    { hint: "Suppose C2 is a shaded cell.\nThen C1 and D2 are white cells, since cells next to each other across a room border are never both shaded.\nNow a rule is broken at A1: This room already has its 4 shaded cells.\nThat is not possible, so C2 must be a white cell.",
      set: [[8,2]] },
    // 2
    { hint: "Suppose B1 is a white cell.\nThen A1, C1, D1 and D2 are shaded cells, since the room at A1 needs 4 shaded cells.\nThen A2, E1, E2 and D3 are white cells, since cells next to each other across a room border are never both shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a shaded cell.",
      set: [[1,1]] },
    // 3
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[7,2]] },
    // 4
    { hint: "Suppose D1 is a white cell.\nThen A1, C1 and D2 are shaded cells, since the room at A1 needs 4 shaded cells.\nThen A2, E2 and D3 are white cells, since cells next to each other across a room border are never both shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a shaded cell.",
      set: [[3,1]] },
    // 5
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[4,2]] },
    // 6
    { hint: "Suppose C1 is a white cell.\nThen A1 and D2 are shaded cells, since the room at A1 needs 4 shaded cells.\nThen A2, E2 and D3 are white cells, since cells next to each other across a room border are never both shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a shaded cell.",
      set: [[2,1]] },
    // 7
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[5,1]] },
    // 8
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[6,1]] },
    // 9
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[0,2]] },
    // 10
    { hint: "This room needs 4 shaded cells.",
      set: [[9,1]] },
    // 11
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[10,2]] },
    // 12
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[15,2]] },
    // 13
    { hint: "Suppose E6 is a white cell.\nThen E3, E4 and E5 are shaded cells, since the stones fill the bottom half, so every column has half its cells shaded.\nNow a rule is broken at D3: This room already has its 2 shaded cells.\nThat is not possible, so E6 must be a shaded cell.",
      set: [[34,1]] },
    // 14
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[28,2]] },
    // 15
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[35,2]] },
    // 16
    { hint: "The stones fill the bottom half, so every column has half its cells shaded.",
      set: [[16,1],[22,1]] },
    // 17
    { hint: "This room already has its 2 shaded cells.",
      set: [[17,2],[21,2],[23,2],[27,2]] },
    // 18
    { hint: "The stones fill the bottom half, so every column has half its cells shaded.",
      set: [[33,1]] },
    // 19
    { hint: "The stones fill the bottom half, so every column has half its cells shaded.",
      set: [[11,1],[29,1]] },
    // 20
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[12,1]] },
    // 21
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[18,2]] },
    // 22
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[13,1]] },
    // 23
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[19,2]] },
    // 24
    { hint: "Suppose C5 is a shaded cell.\nThen C4 and B5 are white cells, since cells next to each other across a room border are never both shaded.\nThen B6 is a shaded cell, since the stones fill the bottom half, so every column has half its cells shaded.\nThen C6 is a white cell, since cells next to each other across a room border are never both shaded.\nThen C3 is a shaded cell, since the stones fill the bottom half, so every column has half its cells shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be a white cell.",
      set: [[26,2]] },
    // 25
    { hint: "Suppose C6 is a white cell.\nThen C3 and C4 are shaded cells, since the stones fill the bottom half, so every column has half its cells shaded.\nNow a rule is broken at C3 and C4: Cells next to each other across a room border are never both shaded.\nThat is not possible, so C6 must be a shaded cell.",
      set: [[32,1]] },
    // 26
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[31,2]] },
    // 27
    { hint: "The stones fill the bottom half, so every column has half its cells shaded.",
      set: [[25,1]] },
    // 28
    { hint: "Suppose C3 is a white cell.\nThen C4 is a shaded cell, since the stones fill the bottom half, so every column has half its cells shaded.\nThen A5 and A6 are white cells, since the room at A4 already has its 2 shaded cells.\nNow a rule is broken at A1, A2, A3, A4, A5 and A6: This column already has half its cells shaded.\nThat is not possible, so C3 must be a shaded cell.",
      set: [[14,1]] },
    // 29
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[20,2]] },
    // 30
    { hint: "Suppose A5 is a white cell.\nThen A6 is a shaded cell, since the stones fill the bottom half, so every column has half its cells shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a shaded cell.",
      set: [[24,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
