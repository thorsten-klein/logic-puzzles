// Stostone, board 03 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('stostone', 3, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoic3Rvc3RvbmUiLCJkIjp7InIiOjYsImMiOjYsImciOiIwMTAxMDEwMTAxMDIwMDAxMDEwMTAyMDIwMDAxMDQwNDA0MDIwMDAzMDQwNDA0MDQwMzAzMDQwNDA0MDQwMzAzMDMwMzAzMDUiLCJuIjoiMyw0LC0xLC0xLDMsLTEifX0',
  steps: [
    // 1
    { hint: "This room needs 3 shaded cells.",
      set: [[6,1],[12,1],[18,1]] },
    // 2
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[0,2]] },
    // 3
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[7,2]] },
    // 4
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[13,2]] },
    // 5
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[19,2]] },
    // 6
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[24,2]] },
    // 7
    { hint: "This column already has half its cells shaded.",
      set: [[30,2]] },
    // 8
    { hint: "The stones fill the bottom half, so every column has half its cells shaded.",
      set: [[1,1],[25,1],[31,1]] },
    // 9
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[26,2]] },
    // 10
    { hint: "Every room needs at least one shaded cell.",
      set: [[35,1]] },
    // 11
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[29,2]] },
    // 12
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[34,2]] },
    // 13
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[2,1]] },
    // 14
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[3,1]] },
    // 15
    { hint: "Suppose D2 is a shaded cell.\nThen E2 and D3 are white cells, since cells next to each other across a room border are never both shaded.\nThen E1 and C2 are white cells, since the room at A1 already has its 4 shaded cells.\nThen E3, E4 and E5 are shaded cells, since the stones fill the bottom half, so every column has half its cells shaded.\nThen C3, C4, D4, F4 and D5 are white cells, since the room at C3 already has its 3 shaded cells.\nThen F3 is a white cell, since cells next to each other across a room border are never both shaded.\nNow a rule is broken at C1, C2, C3, C4, C5 and C6: This column already has half its cells shaded.\nThat is not possible, so D2 must be a white cell.",
      set: [[9,2]] },
    // 16
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[8,1]] },
    // 17
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[14,2]] },
    // 18
    { hint: "This room already has its 4 shaded cells.",
      set: [[4,2]] },
    // 19
    { hint: "Suppose E4 is a white cell.\nThen E2, E3 and E5 are shaded cells, since the stones fill the bottom half, so every column has half its cells shaded.\nNow a rule is broken at E2 and E3: Cells next to each other across a room border are never both shaded.\nThat is not possible, so E4 must be a shaded cell.",
      set: [[22,1]] },
    // 20
    { hint: "Suppose E5 is a white cell.\nThen E2 and E3 are shaded cells, since the stones fill the bottom half, so every column has half its cells shaded.\nNow a rule is broken at E2 and E3: Cells next to each other across a room border are never both shaded.\nThat is not possible, so E5 must be a shaded cell.",
      set: [[28,1]] },
    // 21
    { hint: "Suppose C4 is a shaded cell.\nThen C6 is a white cell, since this column already has half its cells shaded.\nThen D3, E3, D4, F4 and D5 are white cells, since the room at C3 already has its 3 shaded cells.\nNow a rule is broken at D1, D2, D3, D4, D5 and D6: This column already has half its cells shaded.\nThat is not possible, so C4 must be a white cell.",
      set: [[20,2]] },
    // 22
    { hint: "The stones fill the bottom half, so every column has half its cells shaded.",
      set: [[32,1]] },
    // 23
    { hint: "Suppose F4 is a shaded cell.\nThen F3 is a white cell, since cells next to each other across a room border are never both shaded.\nThen D3, E3, D4 and D5 are white cells, since the room at C3 already has its 3 shaded cells.\nNow a rule is broken at D1, D2, D3, D4, D5 and D6: This column already has half its cells shaded.\nThat is not possible, so F4 must be a white cell.",
      set: [[23,2]] },
    // 24
    { hint: "Suppose F2 is a white cell.\nThen F1 and F3 are shaded cells, since the stones fill the bottom half, so every column has half its cells shaded.\nThen E3 is a white cell, since cells next to each other across a room border are never both shaded.\nThen E2 is a shaded cell, since the stones fill the bottom half, so every column has half its cells shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F2 must be a shaded cell.",
      set: [[11,1]] },
    // 25
    { hint: "Suppose D5 is a shaded cell.\nThen D6 is a white cell, since cells next to each other across a room border are never both shaded.\nThen D3, E3 and D4 are white cells, since the room at C3 already has its 3 shaded cells.\nNow a rule is broken at D1, D2, D3, D4, D5 and D6: This column already has half its cells shaded.\nThat is not possible, so D5 must be a white cell.",
      set: [[27,2]] },
    // 26
    { hint: "Suppose D6 is a white cell.\nThen D3 and D4 are shaded cells, since the stones fill the bottom half, so every column has half its cells shaded.\nNow a rule is broken at C3: This room already has its 3 shaded cells.\nThat is not possible, so D6 must be a shaded cell.",
      set: [[33,1]] },
    // 27
    { hint: "Suppose D3 is a shaded cell.\nThen D4 is a white cell, since this column already has half its cells shaded.\nThen E3 is a white cell, since the room at C3 already has its 3 shaded cells.\nThen E2 is a shaded cell, since the stones fill the bottom half, so every column has half its cells shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a white cell.",
      set: [[15,2]] },
    // 28
    { hint: "The stones fill the bottom half, so every column has half its cells shaded.",
      set: [[21,1]] },
    // 29
    { hint: "This room already has its 3 shaded cells.",
      set: [[16,2]] },
    // 30
    { hint: "The stones fill the bottom half, so every column has half its cells shaded.",
      set: [[10,1]] },
    // 31
    { hint: "Suppose F1 is a shaded cell.\nThen F3 is a white cell, since this column already has half its cells shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a white cell.",
      set: [[5,2]] },
    // 32
    { hint: "The stones fill the bottom half, so every column has half its cells shaded.",
      set: [[17,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
