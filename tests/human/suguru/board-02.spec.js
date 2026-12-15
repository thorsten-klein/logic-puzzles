// Suguru, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('suguru', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic3VndXJ1IiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMDAwMDAxMDEwMjAyMDAwMzAxMDIwMjAyMDQwMzAxMDUwNTA2MDQwMzA1MDUwNTA2MDQwMzAzMDcwNzA2MDQwNzA3MDcwNjA2IiwidiI6IjAwMDAwMDMwMDAyMDEwMDQxMDQwMDIzMDAwMDAwMDAwMDAwNSJ9fQ',
  steps: [
    // 1
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[0,2]] },
    // 2
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[1,1]] },
    // 3
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[2,2]] },
    // 4
    { hint: "Only 4 fits here, because of its region and the touching cells.",
      set: [[3,4]] },
    // 5
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[4,1]] },
    // 6
    { hint: "Only 4 fits here, because of its region and the touching cells.",
      set: [[5,4]] },
    // 7
    { hint: "Only 5 fits here, because of its region and the touching cells.",
      set: [[7,5]] },
    // 8
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[8,3]] },
    // 9
    { hint: "Only 5 fits here, because of its region and the touching cells.",
      set: [[9,5]] },
    // 10
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[11,3]] },
    // 11
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[13,2]] },
    // 12
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[14,1]] },
    // 13
    { hint: "Only 4 fits here, because of its region and the touching cells.",
      set: [[17,4]] },
    // 14
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[19,3]] },
    // 15
    { hint: "Only 5 fits here, because of its region and the touching cells.",
      set: [[20,5]] },
    // 16
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[23,2]] },
    // 17
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[24,2]] },
    // 18
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[25,1]] },
    // 19
    { hint: "Only 4 fits here, because of its region and the touching cells.",
      set: [[26,4]] },
    // 20
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[27,1]] },
    // 21
    { hint: "Only 4 fits here, because of its region and the touching cells.",
      set: [[28,4]] },
    // 22
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[29,1]] },
    // 23
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[30,3]] },
    // 24
    { hint: "Only 5 fits here, because of its region and the touching cells.",
      set: [[31,5]] },
    // 25
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[32,3]] },
    // 26
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[33,2]] },
    // 27
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[34,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
