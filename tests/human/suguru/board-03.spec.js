// Suguru, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('suguru', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoic3VndXJ1IiwiZCI6eyJyIjo4LCJjIjo4LCJnIjoiMDAwMTAxMDIwMzAzMDQwNDAwMDEwMjAyMDMwMzA1MDQwMDAwMDIwNjA1MDUwNTA1MDAwNzA3MDYwODA4MDgwODA3MDcwOTA5MDgwYTBhMGIwNzA5MDkwYzBhMGEwYjBiMGQwZTBlMGMwYzBmMGYwYjBkMGUwZTBjMGMwZjBmMGYiLCJ2IjoiMDEwMDAxMDAzMDAwMzAwMDQwMDAwMDAwMDAwMDUwMDAwMDAxMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAyMCJ9fQ',
  steps: [
    // 1
    { hint: "Only 5 fits here, because of its region and the touching cells.",
      set: [[0,5]] },
    // 2
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[2,3]] },
    // 3
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[3,1]] },
    // 4
    { hint: "Only 4 fits here, because of its region and the touching cells.",
      set: [[4,4]] },
    // 5
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[6,3]] },
    // 6
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[7,2]] },
    // 7
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[9,2]] },
    // 8
    { hint: "Only 4 fits here, because of its region and the touching cells.",
      set: [[10,4]] },
    // 9
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[11,2]] },
    // 10
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[13,2]] },
    // 11
    { hint: "Only 5 fits here, because of its region and the touching cells.",
      set: [[14,5]] },
    // 12
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[15,1]] },
    // 13
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[17,1]] },
    // 14
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[18,3]] },
    // 15
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[19,1]] },
    // 16
    { hint: "Only 4 fits here, because of its region and the touching cells.",
      set: [[20,4]] },
    // 17
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[21,1]] },
    // 18
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[22,3]] },
    // 19
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[23,2]] },
    // 20
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[24,2]] },
    // 21
    { hint: "Only 5 fits here, because of its region and the touching cells.",
      set: [[25,5]] },
    // 22
    { hint: "Only 4 fits here, because of its region and the touching cells.",
      set: [[26,4]] },
    // 23
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[27,2]] },
    // 24
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[29,2]] },
    // 25
    { hint: "Only 4 fits here, because of its region and the touching cells.",
      set: [[30,4]] },
    // 26
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[31,1]] },
    // 27
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[32,3]] },
    // 28
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[33,1]] },
    // 29
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[34,3]] },
    // 30
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[36,3]] },
    // 31
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[37,1]] },
    // 32
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[38,3]] },
    // 33
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[39,2]] },
    // 34
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[40,2]] },
    // 35
    { hint: "Only 4 fits here, because of its region and the touching cells.",
      set: [[41,4]] },
    // 36
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[42,2]] },
    // 37
    { hint: "Only 5 fits here, because of its region and the touching cells.",
      set: [[43,5]] },
    // 38
    { hint: "Only 4 fits here, because of its region and the touching cells.",
      set: [[44,4]] },
    // 39
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[45,2]] },
    // 40
    { hint: "Only 4 fits here, because of its region and the touching cells.",
      set: [[46,4]] },
    // 41
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[47,1]] },
    // 42
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[48,1]] },
    // 43
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[49,3]] },
    // 44
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[50,1]] },
    // 45
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[51,3]] },
    // 46
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[52,1]] },
    // 47
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[53,3]] },
    // 48
    { hint: "Only 5 fits here, because of its region and the touching cells.",
      set: [[54,5]] },
    // 49
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[55,3]] },
    // 50
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[56,2]] },
    // 51
    { hint: "Only 4 fits here, because of its region and the touching cells.",
      set: [[57,4]] },
    // 52
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[58,2]] },
    // 53
    { hint: "Only 4 fits here, because of its region and the touching cells.",
      set: [[59,4]] },
    // 54
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[60,2]] },
    // 55
    { hint: "Only 4 fits here, because of its region and the touching cells.",
      set: [[61,4]] },
    // 56
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[63,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
