// Suguru, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('suguru', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic3VndXJ1IiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMDAwMDAwMDAwMTAwMDIwMjAyMDEwMjAyMDMwMzAxMDQwMzAzMDUwNTA0MDQwMzA1MDUiLCJ2IjoiMDMwMDA1MDA0MDAwMDAwMDA1MDMyMzAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Only 4 fits here, because of its region and the touching cells.",
      set: [[0,4]] },
    // 2
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[2,2]] },
    // 3
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[3,1]] },
    // 4
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[4,2]] },
    // 5
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[6,1]] },
    // 6
    { hint: "Only 5 fits here, because of its region and the touching cells.",
      set: [[7,5]] },
    // 7
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[9,3]] },
    // 8
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[10,3]] },
    // 9
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[11,2]] },
    // 10
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[12,3]] },
    // 11
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[13,2]] },
    // 12
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[14,1]] },
    // 13
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[15,1]] },
    // 14
    { hint: "Only 4 fits here, because of its region and the touching cells.",
      set: [[16,4]] },
    // 15
    { hint: "Only 4 fits here, because of its region and the touching cells.",
      set: [[18,4]] },
    // 16
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[22,1]] },
    // 17
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[23,2]] },
    // 18
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[24,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
