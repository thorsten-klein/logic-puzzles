// Stostone, board 04 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('stostone', 4, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoic3Rvc3RvbmUiLCJkIjp7InIiOjYsImMiOjYsImciOiIwMDAwMDIwMjAyMDIwMzAxMDEwMTAyMDIwMzAxMDEwMTAyMDIwNjA0MDQwNDA1MDUwNjA0MDQwNDA1MDUwNjA0MDcwNzA3MDUiLCJuIjoiMiwzLC0xLC0xLDQsMywtMSwyIn19',
  steps: [
    // 1
    { hint: "This room needs 2 shaded cells.",
      set: [[0,1],[1,1]] },
    // 2
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[6,2]] },
    // 3
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[2,2]] },
    // 4
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[7,2]] },
    // 5
    { hint: "Every room needs at least one shaded cell.",
      set: [[12,1]] },
    // 6
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[13,2]] },
    // 7
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[18,2]] },
    // 8
    { hint: "Suppose B5 is a white cell.\nThen B4 and B6 are shaded cells, since the stones fill the bottom half, so every column has half its cells shaded.\nNow the shaded cells at B4 and B6 can no longer connect inside their room. So B5 is a shaded cell.",
      set: [[25,1]] },
    // 9
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[24,2]] },
    // 10
    { hint: "The stones fill the bottom half, so every column has half its cells shaded.",
      set: [[30,1]] },
    // 11
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[31,2]] },
    // 12
    { hint: "The stones fill the bottom half, so every column has half its cells shaded.",
      set: [[19,1]] },
    // 13
    { hint: "Suppose D6 is a white cell.\nThen C6 and E6 are shaded cells, since the room at C6 needs 2 shaded cells.\nNow the shaded cells at C6 and E6 can no longer connect inside their room. So D6 is a shaded cell.",
      set: [[33,1]] },
    // 14
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[27,2]] },
    // 15
    { hint: "Suppose C4 is a white cell.\nThen D4 and C5 are shaded cells, since the room at B4 needs 4 shaded cells.\nNow the shaded cells at B4 and D4 can no longer connect inside their room. So C4 is a shaded cell.",
      set: [[20,1]] },
    // 16
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[14,2]] },
    // 17
    { hint: "This room needs 3 shaded cells.",
      set: [[8,1],[9,1],[15,1]] },
    // 18
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[3,2]] },
    // 19
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[10,2]] },
    // 20
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[16,2]] },
    // 21
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[21,2]] },
    // 22
    { hint: "This room needs 4 shaded cells.",
      set: [[26,1]] },
    // 23
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[32,2]] },
    // 24
    { hint: "This room needs 2 shaded cells.",
      set: [[34,1]] },
    // 25
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[28,2]] },
    // 26
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[35,2]] },
    // 27
    { hint: "The stones fill the bottom half, so every column has half its cells shaded.",
      set: [[4,1],[22,1]] },
    // 28
    { hint: "This room needs 3 shaded cells.",
      set: [[23,1],[29,1]] },
    // 29
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[17,2]] },
    // 30
    { hint: "Suppose F1 is a white cell.\nThen F2 is a shaded cell, since the stones fill the bottom half, so every column has half its cells shaded.\nNow the shaded cells at E1 and F2 can no longer connect inside their room. So F1 is a shaded cell.",
      set: [[5,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
