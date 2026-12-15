// Hakyuu, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hakyuu', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiaGFreXV1IiwiZCI6eyJyIjo4LCJjIjo4LCJnIjoiMDAwMTAxMDIwMzA0MDUwNTAwMDAwMTAyMDIwNDA2MDUwMDA3MDgwOTA5MDYwNjA2MDcwNzA4MDkwOTBhMGEwNjA3MGIwYjA5MGMwYTBhMGQwNzBiMGIwZTBjMGEwZDBkMGYwZTBlMGUwZzBoMGgwaDBmMGUwaTBnMGcwZzBoMGgiLCJ2IjoiNDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMjAwMDAwMDAwMDEwMDAwMDAwMDAwMDAwMDAwMDQwMDAwNDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[1,2]] },
    // 2
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[2,1]] },
    // 3
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[3,3]] },
    // 4
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[4,1]] },
    // 5
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[5,2]] },
    // 6
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[6,1]] },
    // 7
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[7,3]] },
    // 8
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[8,2]] },
    // 9
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[9,1]] },
    // 10
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[10,3]] },
    // 11
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[11,1]] },
    // 12
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[12,2]] },
    // 13
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[13,1]] },
    // 14
    { hint: "Only 4 fits here, because of its region and the ripple rule.",
      set: [[14,4]] },
    // 15
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[15,2]] },
    // 16
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[16,3]] },
    // 17
    { hint: "Only 5 fits here, because of its region and the ripple rule.",
      set: [[17,5]] },
    // 18
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[18,2]] },
    // 19
    { hint: "Only 4 fits here, because of its region and the ripple rule.",
      set: [[19,4]] },
    // 20
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[20,1]] },
    // 21
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[21,3]] },
    // 22
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[22,2]] },
    // 23
    { hint: "Only 5 fits here, because of its region and the ripple rule.",
      set: [[23,5]] },
    // 24
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[24,1]] },
    // 25
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[25,3]] },
    // 26
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[26,1]] },
    // 27
    { hint: "Only 5 fits here, because of its region and the ripple rule.",
      set: [[28,5]] },
    // 28
    { hint: "Only 4 fits here, because of its region and the ripple rule.",
      set: [[29,4]] },
    // 29
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[30,3]] },
    // 30
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[31,1]] },
    // 31
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[32,2]] },
    // 32
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[33,1]] },
    // 33
    { hint: "Only 4 fits here, because of its region and the ripple rule.",
      set: [[34,4]] },
    // 34
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[35,3]] },
    // 35
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[36,2]] },
    // 36
    { hint: "Only 5 fits here, because of its region and the ripple rule.",
      set: [[38,5]] },
    // 37
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[39,2]] },
    // 38
    { hint: "Only 4 fits here, because of its region and the ripple rule.",
      set: [[40,4]] },
    // 39
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[41,2]] },
    // 40
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[42,3]] },
    // 41
    { hint: "Only 5 fits here, because of its region and the ripple rule.",
      set: [[43,5]] },
    // 42
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[44,1]] },
    // 43
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[45,2]] },
    // 44
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[46,1]] },
    // 45
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[47,3]] },
    // 46
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[48,1]] },
    // 47
    { hint: "Only 4 fits here, because of its region and the ripple rule.",
      set: [[49,4]] },
    // 48
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[50,2]] },
    // 49
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[51,1]] },
    // 50
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[52,3]] },
    // 51
    { hint: "Only 5 fits here, because of its region and the ripple rule.",
      set: [[53,5]] },
    // 52
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[54,2]] },
    // 53
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[56,2]] },
    // 54
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[57,3]] },
    // 55
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[58,1]] },
    // 56
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[59,2]] },
    // 57
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[61,1]] },
    // 58
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[62,3]] },
    // 59
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[63,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
