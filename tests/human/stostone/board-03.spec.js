// Stostone, board 03 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('stostone', 3, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoic3Rvc3RvbmUiLCJkIjp7InIiOjYsImMiOjYsImciOiIwNDA0MDQwNzA3MDcwMDAwMDUwNzA3MDcwMDAwMDUwMjAyMDMwMDAxMDEwMjAyMDMwMDAwMDEwMzAzMDMwNjA2MDYwMzAzMDMiLCJuIjoiMiwyLDIsLTEsMSwtMSwtMSwzIn19',
  steps: [
    // 1
    { hint: "Suppose B5 is a shaded cell.\nThen B4, C5 and B6 are white cells, since cells next to each other across a room border are never both shaded.\nNow a rule is broken at B4: This room already has its 2 shaded cells.\nThat is not possible, so B5 must be a white cell.",
      set: [[25,2]] },
    // 2
    { hint: "Suppose C4 is a white cell.\nThen B4 and C5 are shaded cells, since the room at B4 needs 2 shaded cells.\nThen B3, A4, D5 and C6 are white cells, since cells next to each other across a room border are never both shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a shaded cell.",
      set: [[20,1]] },
    // 3
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[14,2]] },
    // 4
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[21,2]] },
    // 5
    { hint: "Every room needs at least one shaded cell.",
      set: [[8,1]] },
    // 6
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[2,2]] },
    // 7
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[7,2]] },
    // 8
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[9,2]] },
    // 9
    { hint: "Suppose E3 is a white cell.\nThen D3 and E4 are shaded cells, since the room at D3 needs 2 shaded cells.\nThen F4 and E5 are white cells, since cells next to each other across a room border are never both shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a shaded cell.",
      set: [[16,1]] },
    // 10
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[10,2]] },
    // 11
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[17,2]] },
    // 12
    { hint: "Suppose E1 is a white cell.\nThen D1, F1 and F2 are shaded cells, since the room at D1 needs 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a shaded cell.",
      set: [[4,1]] },
    // 13
    { hint: "Suppose F1 is a white cell.\nThen D1 and F2 are shaded cells, since the room at D1 needs 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a shaded cell.",
      set: [[5,1]] },
    // 14
    { hint: "Suppose B6 is a white cell.\nThen B1, B3 and B4 are shaded cells, since the stones fill the bottom half, so every column has half its cells shaded.\nThen C5 is a white cell, since the room at B4 already has its 2 shaded cells.\nThen A1 is a white cell, since the room at A1 already has its 1 shaded cells.\nNow a rule is broken at B3 and B4: Cells next to each other across a room border are never both shaded.\nThat is not possible, so B6 must be a shaded cell.",
      set: [[31,1]] },
    // 15
    { hint: "Suppose A1 is a shaded cell.\nThen A2 is a white cell, since cells next to each other across a room border are never both shaded.\nThen B1 is a white cell, since the room at A1 already has its 1 shaded cells.\nThen B3 and B4 are shaded cells, since the stones fill the bottom half, so every column has half its cells shaded.\nThen C5 is a white cell, since the room at B4 already has its 2 shaded cells.\nNow a rule is broken at B3 and B4: Cells next to each other across a room border are never both shaded.\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 16
    { hint: "This room needs 1 shaded cells.",
      set: [[1,1]] },
    // 17
    { hint: "Suppose D1 is a white cell.\nThen D3, D5 and D6 are shaded cells, since the stones fill the bottom half, so every column has half its cells shaded.\nThen E4 is a white cell, since the room at D3 already has its 2 shaded cells.\nThen F2 is a shaded cell, since the room at D1 needs 3 shaded cells.\nThen C5 and C6 are white cells, since cells next to each other across a room border are never both shaded.\nNow a rule is broken at C1, C2, C3, C4, C5 and C6: This column already has half its cells shaded.\nThat is not possible, so D1 must be a shaded cell.",
      set: [[3,1]] },
    // 18
    { hint: "This room already has its 3 shaded cells.",
      set: [[11,2]] },
    // 19
    { hint: "Suppose F5 is a white cell.\nThen F4 and F6 are shaded cells, since the stones fill the bottom half, so every column has half its cells shaded.\nThen E4 is a white cell, since cells next to each other across a room border are never both shaded.\nThen D3 is a shaded cell, since the room at D3 needs 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F5 must be a shaded cell.",
      set: [[29,1]] },
    // 20
    { hint: "Suppose D3 is a white cell.\nThen D5 and D6 are shaded cells, since the stones fill the bottom half, so every column has half its cells shaded.\nThen E4 is a shaded cell, since the room at D3 needs 2 shaded cells.\nThen F4, E5, C5 and C6 are white cells, since cells next to each other across a room border are never both shaded.\nNow a rule is broken at C1, C2, C3, C4, C5 and C6: This column already has half its cells shaded.\nThat is not possible, so D3 must be a shaded cell.",
      set: [[15,1]] },
    // 21
    { hint: "This room already has its 2 shaded cells.",
      set: [[22,2]] },
    // 22
    { hint: "Suppose A4 is a shaded cell.\nThen B4 is a white cell, since cells next to each other across a room border are never both shaded.\nThen B3 is a shaded cell, since the stones fill the bottom half, so every column has half its cells shaded.\nThen A2, A3 and A5 are white cells, since the room at A2 already has its 2 shaded cells.\nThen C5 is a shaded cell, since the room at B4 needs 2 shaded cells.\nThen D5 and C6 are white cells, since cells next to each other across a room border are never both shaded.\nNow a rule is broken at A1, A2, A3, A4, A5 and A6: This column already has half its cells shaded.\nThat is not possible, so A4 must be a white cell.",
      set: [[18,2]] },
    // 23
    { hint: "Suppose A5 is a shaded cell.\nThen A6 is a white cell, since cells next to each other across a room border are never both shaded.\nThen A2 and A3 are shaded cells, since the stones fill the bottom half, so every column has half its cells shaded.\nNow a rule is broken at A2: This room already has its 2 shaded cells.\nThat is not possible, so A5 must be a white cell.",
      set: [[24,2]] },
    // 24
    { hint: "The stones fill the bottom half, so every column has half its cells shaded.",
      set: [[6,1],[12,1],[30,1]] },
    // 25
    { hint: "This room already has its 2 shaded cells.",
      set: [[13,2]] },
    // 26
    { hint: "The stones fill the bottom half, so every column has half its cells shaded.",
      set: [[19,1]] },
    // 27
    { hint: "This room already has its 2 shaded cells.",
      set: [[26,2]] },
    // 28
    { hint: "The stones fill the bottom half, so every column has half its cells shaded.",
      set: [[32,1]] },
    // 29
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[33,2]] },
    // 30
    { hint: "The stones fill the bottom half, so every column has half its cells shaded.",
      set: [[27,1]] },
    // 31
    { hint: "Suppose E5 is a white cell.\nThen E6 is a shaded cell, since the stones fill the bottom half, so every column has half its cells shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a shaded cell.",
      set: [[28,1]] },
    // 32
    { hint: "This column already has half its cells shaded.",
      set: [[34,2]] },
    // 33
    { hint: "Suppose F4 is a white cell.\nThen F6 is a shaded cell, since the stones fill the bottom half, so every column has half its cells shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F4 must be a shaded cell.",
      set: [[23,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
