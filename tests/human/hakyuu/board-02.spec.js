// Hakyuu, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hakyuu', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiaGFreXV1IiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMDAwMTAxMDEwMjAyMDAwMDAxMDEwMzAyMDAwNDAzMDMwMzA1MDYwNDA3MDcwMzA1MDYwODA3MDcwOTA5MDgwODA4MDgwOTA5IiwidiI6IjAwMDAwMDAwMDUzMDAwMDAwMDIwMDMwMDAwMDAwMDUwMDEwMCJ9fQ',
  steps: [
    // 1
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[0,2]] },
    // 2
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[1,3]] },
    // 3
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[2,1]] },
    // 4
    { hint: "Only 4 fits here, because of its region and the ripple rule.",
      set: [[3,4]] },
    // 5
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[4,2]] },
    // 6
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[5,3]] },
    // 7
    { hint: "Only 4 fits here, because of its region and the ripple rule.",
      set: [[6,4]] },
    // 8
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[7,1]] },
    // 9
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[8,2]] },
    // 10
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[11,1]] },
    // 11
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[12,3]] },
    // 12
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[13,2]] },
    // 13
    { hint: "Only 5 fits here, because of its region and the ripple rule.",
      set: [[14,5]] },
    // 14
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[15,1]] },
    // 15
    { hint: "Only 4 fits here, because of its region and the ripple rule.",
      set: [[16,4]] },
    // 16
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[17,2]] },
    // 17
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[19,1]] },
    // 18
    { hint: "Only 4 fits here, because of its region and the ripple rule.",
      set: [[20,4]] },
    // 19
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[22,2]] },
    // 20
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[23,1]] },
    // 21
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[24,1]] },
    // 22
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[25,3]] },
    // 23
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[26,1]] },
    // 24
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[27,2]] },
    // 25
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[28,1]] },
    // 26
    { hint: "Only 4 fits here, because of its region and the ripple rule.",
      set: [[29,4]] },
    // 27
    { hint: "Only 4 fits here, because of its region and the ripple rule.",
      set: [[31,4]] },
    // 28
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[32,2]] },
    // 29
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[34,3]] },
    // 30
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[35,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
