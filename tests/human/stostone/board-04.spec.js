// Stostone, board 04 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('stostone', 4, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoic3Rvc3RvbmUiLCJkIjp7InIiOjYsImMiOjYsImciOiIwMTAxMDEwMTAzMDMwMDAwMDEwMjAyMDMwMDAwMDAwMjAyMDIwMDAwMDAwMjAyMDYwMDA0MDAwNTAyMDYwNDA0MDQwNDA2MDYiLCJuIjoiLTEsMiwtMSwzLDMsLTEsMiJ9fQ',
  steps: [
    // 1
    { hint: "This room needs 3 shaded cells.",
      set: [[4,1],[5,1],[11,1]] },
    // 2
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[3,2]] },
    // 3
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[10,2]] },
    // 4
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[17,2]] },
    // 5
    { hint: "Every room needs at least one shaded cell.",
      set: [[27,1]] },
    // 6
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[21,2]] },
    // 7
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[26,2]] },
    // 8
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[28,2]] },
    // 9
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[33,2]] },
    // 10
    { hint: "The stones fill the bottom half, so every column has half its cells shaded.",
      set: [[9,1],[15,1]] },
    // 11
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[8,2]] },
    // 12
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[14,2]] },
    // 13
    { hint: "The stones fill the bottom half, so every column has half its cells shaded.",
      set: [[2,1],[20,1],[32,1]] },
    // 14
    { hint: "Suppose A1 is a shaded cell.\nThen A2 is a white cell, since cells next to each other across a room border are never both shaded.\nThen B1 is a white cell, since the room at A1 already has its 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 15
    { hint: "This room needs 2 shaded cells.",
      set: [[1,1]] },
    // 16
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[7,2]] },
    // 17
    { hint: "Suppose A5 is a shaded cell.\nThen B5 and A6 are white cells, since cells next to each other across a room border are never both shaded.\nNow a rule is broken at B5: This room already has its 3 shaded cells.\nThat is not possible, so A5 must be a white cell.",
      set: [[24,2]] },
    // 18
    { hint: "Suppose A3 is a white cell.\nThen A2, A4 and A6 are shaded cells, since the stones fill the bottom half, so every column has half its cells shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a shaded cell.",
      set: [[12,1]] },
    // 19
    { hint: "Suppose B4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a shaded cell.",
      set: [[19,1]] },
    // 20
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[25,2]] },
    // 21
    { hint: "This room needs 3 shaded cells.",
      set: [[30,1],[31,1]] },
    // 22
    { hint: "This column already has half its cells shaded.",
      set: [[13,2]] },
    // 23
    { hint: "Suppose A2 is a shaded cell.\nThen A4 is a white cell, since this column already has half its cells shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a white cell.",
      set: [[6,2]] },
    // 24
    { hint: "The stones fill the bottom half, so every column has half its cells shaded.",
      set: [[18,1]] },
    // 25
    { hint: "Suppose E3 is a white cell.\nThen E4 and E6 are shaded cells, since the stones fill the bottom half, so every column has half its cells shaded.\nThen F4 is a white cell, since cells next to each other across a room border are never both shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a shaded cell.",
      set: [[16,1]] },
    // 26
    { hint: "Suppose E4 is a shaded cell.\nThen F4 is a white cell, since cells next to each other across a room border are never both shaded.\nThen E6 is a white cell, since this column already has half its cells shaded.\nThen F5 and F6 are shaded cells, since the room at F4 needs 2 shaded cells.\nNow a rule is broken at F1, F2, F3, F4, F5 and F6: This column already has half its cells shaded.\nThat is not possible, so E4 must be a white cell.",
      set: [[22,2]] },
    // 27
    { hint: "The stones fill the bottom half, so every column has half its cells shaded.",
      set: [[34,1]] },
    // 28
    { hint: "Suppose F4 is a shaded cell.\nThen F5 and F6 are white cells, since this column already has half its cells shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F4 must be a white cell.",
      set: [[23,2]] },
    // 29
    { hint: "Suppose F5 is a shaded cell.\nThen F6 is a white cell, since this column already has half its cells shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F5 must be a white cell.",
      set: [[29,2]] },
    // 30
    { hint: "The stones fill the bottom half, so every column has half its cells shaded.",
      set: [[35,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
