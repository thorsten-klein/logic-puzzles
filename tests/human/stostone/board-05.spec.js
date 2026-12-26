// Stostone, board 05 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('stostone', 5, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoic3Rvc3RvbmUiLCJkIjp7InIiOjYsImMiOjYsImciOiIwMDAwMDIwMjAyMDIwMDAwMDEwMjAyMDIwMDAxMDEwMjAzMDQwMDAxMDEwMTAzMDQwNTA1MDEwMTA0MDQwNjA2MDYwMTA0MDQiLCJuIjoiNCw0LDMsLTEsLTEsLTEsMiJ9fQ',
  steps: [
    // 1
    { hint: "Suppose B6 is a white cell.\nThen A6 and C6 are shaded cells, since the room at A6 needs 2 shaded cells.\nNow the shaded cells at A6 and C6 can no longer connect inside their room. So B6 is a shaded cell.",
      set: [[31,1]] },
    // 2
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[25,2]] },
    // 3
    { hint: "Every room needs at least one shaded cell.",
      set: [[24,1]] },
    // 4
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[18,2]] },
    // 5
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[30,2]] },
    // 6
    { hint: "This room needs 2 shaded cells.",
      set: [[32,1]] },
    // 7
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[26,2]] },
    // 8
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[33,2]] },
    // 9
    { hint: "Suppose B1 is a white cell.\nThen A1, A2, B2 and A3 are shaded cells, since the room at A1 needs 4 shaded cells.\nNow a rule is broken at A1, A2, A3 and A5: This column already has half its cells shaded. So B1 is a shaded cell.",
      set: [[1,1]] },
    // 10
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[2,2]] },
    // 11
    { hint: "Suppose A2 is a white cell.\nThen A1 and A3 are shaded cells, since the stones fill the bottom half, so every column has half its cells shaded.\nNow the shaded cells at A1 and A3 can no longer connect inside their room. So A2 is a shaded cell.",
      set: [[6,1]] },
    // 12
    { hint: "Suppose B2 is a white cell.\nThen A1 and A3 are shaded cells, since the room at A1 needs 4 shaded cells.\nNow a rule is broken at A1, A2, A3 and A5: This column already has half its cells shaded. So B2 is a shaded cell.",
      set: [[7,1]] },
    // 13
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[8,2]] },
    // 14
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[13,2]] },
    // 15
    { hint: "This column already has half its cells shaded.",
      set: [[19,2]] },
    // 16
    { hint: "The stones fill the bottom half, so every column has half its cells shaded.",
      set: [[14,1],[20,1]] },
    // 17
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[15,2]] },
    // 18
    { hint: "This room needs 4 shaded cells.",
      set: [[21,1],[27,1]] },
    // 19
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[22,2]] },
    // 20
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[28,2]] },
    // 21
    { hint: "Every room needs at least one shaded cell.",
      set: [[16,1]] },
    // 22
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[10,2]] },
    // 23
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[17,2]] },
    // 24
    { hint: "The stones fill the bottom half, so every column has half its cells shaded.",
      set: [[4,1],[34,1]] },
    // 25
    { hint: "Suppose D1 is a white cell.\nThen D2 is a shaded cell, since the stones fill the bottom half, so every column has half its cells shaded.\nNow the shaded cells at E1 and D2 can no longer connect inside their room. So D1 is a shaded cell.",
      set: [[3,1]] },
    // 26
    { hint: "This column already has half its cells shaded.",
      set: [[9,2]] },
    // 27
    { hint: "Suppose F1 is a white cell.\nThen F2 is a shaded cell, since the room at C1 needs 3 shaded cells.\nNow the shaded cells at D1 and F2 can no longer connect inside their room. So F1 is a shaded cell.",
      set: [[5,1]] },
    // 28
    { hint: "This room already has its 3 shaded cells.",
      set: [[11,2]] },
    // 29
    { hint: "Suppose F5 is a white cell.\nThen F4 and F6 are shaded cells, since the stones fill the bottom half, so every column has half its cells shaded.\nNow the shaded cells at F4 and E6 can no longer connect inside their room. So F5 is a shaded cell.",
      set: [[29,1]] },
    // 30
    { hint: "Suppose F6 is a white cell.\nNow the shaded cells at F5 and E6 can no longer connect inside their room. So F6 is a shaded cell.",
      set: [[35,1]] },
    // 31
    { hint: "This column already has half its cells shaded.",
      set: [[23,2]] },
    // 32
    { hint: "Suppose A1 is a white cell.\nThen A3 is a shaded cell, since the stones fill the bottom half, so every column has half its cells shaded.\nNow the stones do not fill the bottom half when they fall. So A1 is a shaded cell.",
      set: [[0,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
