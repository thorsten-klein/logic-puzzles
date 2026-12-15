// Suguru, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('suguru', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoic3VndXJ1IiwiZCI6eyJyIjo5LCJjIjo5LCJnIjoiMDAwMDAxMDIwMjAzMDMwMzAzMDQwNDAxMDUwNTAzMDYwNjA2MDQwNDAxMDUwNTA3MDcwNjA2MDgwNDA5MDkwOTA3MDcwYTBhMDgwYjA5MDkwYzBjMGMwZDBkMDgwYjBiMGIwZTBlMGUwZDBkMDgwZjBmMGIwZTBlMGcwZzBkMGgwZjBmMGkwaTBpMGcwZzBnMGgwaDBoMGgwaTBpMGowajBqIiwidiI6IjAwMDAwMDAwNTUwMDAwMDAxMDAyMDAwMDAwMDAwMDA1MDAwMDAwMDAwMDAwMDAwMDQwNDAwMzAwMDAwMDAwMjMwMDAwMDMwMDIwMTAxMDAwMCJ9fQ',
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
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[3,1]] },
    // 5
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[4,2]] },
    // 6
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[5,1]] },
    // 7
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[6,2]] },
    // 8
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[7,3]] },
    // 9
    { hint: "Only 4 fits here, because of its region and the touching cells.",
      set: [[10,4]] },
    // 10
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[11,3]] },
    // 11
    { hint: "Only 4 fits here, because of its region and the touching cells.",
      set: [[12,4]] },
    // 12
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[13,3]] },
    // 13
    { hint: "Only 4 fits here, because of its region and the touching cells.",
      set: [[14,4]] },
    // 14
    { hint: "Only 5 fits here, because of its region and the touching cells.",
      set: [[15,5]] },
    // 15
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[17,2]] },
    // 16
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[18,1]] },
    // 17
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[20,1]] },
    // 18
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[21,2]] },
    // 19
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[22,1]] },
    // 20
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[23,2]] },
    // 21
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[24,3]] },
    // 22
    { hint: "Only 4 fits here, because of its region and the touching cells.",
      set: [[25,4]] },
    // 23
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[26,3]] },
    // 24
    { hint: "Only 4 fits here, because of its region and the touching cells.",
      set: [[27,4]] },
    // 25
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[28,3]] },
    // 26
    { hint: "Only 4 fits here, because of its region and the touching cells.",
      set: [[29,4]] },
    // 27
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[30,3]] },
    // 28
    { hint: "Only 4 fits here, because of its region and the touching cells.",
      set: [[32,4]] },
    // 29
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[33,1]] },
    // 30
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[34,2]] },
    // 31
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[35,1]] },
    // 32
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[36,1]] },
    // 33
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[37,2]] },
    // 34
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[38,1]] },
    // 35
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[39,2]] },
    // 36
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[40,1]] },
    // 37
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[41,2]] },
    // 38
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[42,3]] },
    // 39
    { hint: "Only 4 fits here, because of its region and the touching cells.",
      set: [[43,4]] },
    // 40
    { hint: "Only 5 fits here, because of its region and the touching cells.",
      set: [[44,5]] },
    // 41
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[45,3]] },
    // 42
    { hint: "Only 5 fits here, because of its region and the touching cells.",
      set: [[46,5]] },
    // 43
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[47,3]] },
    // 44
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[49,3]] },
    // 45
    { hint: "Only 5 fits here, because of its region and the touching cells.",
      set: [[51,5]] },
    // 46
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[52,1]] },
    // 47
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[54,2]] },
    // 48
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[55,1]] },
    // 49
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[56,2]] },
    // 50
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[57,1]] },
    // 51
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[58,2]] },
    // 52
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[59,1]] },
    // 53
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[60,2]] },
    // 54
    { hint: "Only 4 fits here, because of its region and the touching cells.",
      set: [[61,4]] },
    // 55
    { hint: "Only 4 fits here, because of its region and the touching cells.",
      set: [[64,4]] },
    // 56
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[65,3]] },
    // 57
    { hint: "Only 5 fits here, because of its region and the touching cells.",
      set: [[66,5]] },
    // 58
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[67,3]] },
    // 59
    { hint: "Only 4 fits here, because of its region and the touching cells.",
      set: [[68,4]] },
    // 60
    { hint: "Only 5 fits here, because of its region and the touching cells.",
      set: [[70,5]] },
    // 61
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[71,1]] },
    // 62
    { hint: "Only 5 fits here, because of its region and the touching cells.",
      set: [[73,5]] },
    // 63
    { hint: "Only 4 fits here, because of its region and the touching cells.",
      set: [[75,4]] },
    // 64
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[77,2]] },
    // 65
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[78,1]] },
    // 66
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[79,2]] },
    // 67
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[80,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
