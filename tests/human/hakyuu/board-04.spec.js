// Hakyuu, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hakyuu', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoiaGFreXV1IiwiZCI6eyJyIjo5LCJjIjo5LCJnIjoiMDAwMDAxMDEwMjAzMDMwMzA0MDUwNTA1MDEwMjAyMDIwMzA0MDUwNTA2MDEwNzAyMDgwMzA0MDkwOTA2MDEwNzA3MDgwODA4MDkwYTA2MGIwNzA3MGMwZDBkMDkwZTBlMGUwZTBmMGMwZDBkMGcwZzBoMGUwZjBmMGkwaTBkMGcwZzBoMGgwajBrMGswaTBpMGcwbDBoMG0wazBrMGswaTBuIiwidiI6IjAwMDA1MjAwMDAwMDA0MDAwMDAyMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAzMDIwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[0,2]] },
    // 2
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[1,1]] },
    // 3
    { hint: "Only 4 fits here, because of its region and the ripple rule.",
      set: [[2,4]] },
    // 4
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[3,1]] },
    // 5
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[6,3]] },
    // 6
    { hint: "Only 4 fits here, because of its region and the ripple rule.",
      set: [[7,4]] },
    // 7
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[8,2]] },
    // 8
    { hint: "Only 5 fits here, because of its region and the ripple rule.",
      set: [[9,5]] },
    // 9
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[10,3]] },
    // 10
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[11,1]] },
    // 11
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[12,2]] },
    // 12
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[14,3]] },
    // 13
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[15,2]] },
    // 14
    { hint: "Only 5 fits here, because of its region and the ripple rule.",
      set: [[16,5]] },
    // 15
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[17,1]] },
    // 16
    { hint: "Only 4 fits here, because of its region and the ripple rule.",
      set: [[18,4]] },
    // 17
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[20,3]] },
    // 18
    { hint: "Only 5 fits here, because of its region and the ripple rule.",
      set: [[21,5]] },
    // 19
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[22,2]] },
    // 20
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[23,1]] },
    // 21
    { hint: "Only 4 fits here, because of its region and the ripple rule.",
      set: [[24,4]] },
    // 22
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[25,1]] },
    // 23
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[26,3]] },
    // 24
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[27,1]] },
    // 25
    { hint: "Only 4 fits here, because of its region and the ripple rule.",
      set: [[28,4]] },
    // 26
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[29,1]] },
    // 27
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[30,3]] },
    // 28
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[31,1]] },
    // 29
    { hint: "Only 5 fits here, because of its region and the ripple rule.",
      set: [[32,5]] },
    // 30
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[33,1]] },
    // 31
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[34,3]] },
    // 32
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[35,2]] },
    // 33
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[36,3]] },
    // 34
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[37,1]] },
    // 35
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[38,2]] },
    // 36
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[39,1]] },
    // 37
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[40,3]] },
    // 38
    { hint: "Only 4 fits here, because of its region and the ripple rule.",
      set: [[41,4]] },
    // 39
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[42,2]] },
    // 40
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[43,1]] },
    // 41
    { hint: "Only 5 fits here, because of its region and the ripple rule.",
      set: [[44,5]] },
    // 42
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[45,2]] },
    // 43
    { hint: "Only 5 fits here, because of its region and the ripple rule.",
      set: [[47,5]] },
    // 44
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[49,1]] },
    // 45
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[50,3]] },
    // 46
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[51,1]] },
    // 47
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[52,2]] },
    // 48
    { hint: "Only 4 fits here, because of its region and the ripple rule.",
      set: [[53,4]] },
    // 49
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[54,1]] },
    // 50
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[55,2]] },
    // 51
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[56,1]] },
    // 52
    { hint: "Only 4 fits here, because of its region and the ripple rule.",
      set: [[57,4]] },
    // 53
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[58,2]] },
    // 54
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[59,1]] },
    // 55
    { hint: "Only 5 fits here, because of its region and the ripple rule.",
      set: [[60,5]] },
    // 56
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[61,1]] },
    // 57
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[62,3]] },
    // 58
    { hint: "Only 4 fits here, because of its region and the ripple rule.",
      set: [[63,4]] },
    // 59
    { hint: "Only 5 fits here, because of its region and the ripple rule.",
      set: [[64,5]] },
    // 60
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[65,2]] },
    // 61
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[66,3]] },
    // 62
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[67,1]] },
    // 63
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[68,2]] },
    // 64
    { hint: "Only 4 fits here, because of its region and the ripple rule.",
      set: [[69,4]] },
    // 65
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[70,3]] },
    // 66
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[71,2]] },
    // 67
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[72,3]] },
    // 68
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[73,1]] },
    // 69
    { hint: "Only 4 fits here, because of its region and the ripple rule.",
      set: [[74,4]] },
    // 70
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[75,1]] },
    // 71
    { hint: "Only 5 fits here, because of its region and the ripple rule.",
      set: [[76,5]] },
    // 72
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[77,1]] },
    // 73
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[78,3]] },
    // 74
    { hint: "Only 4 fits here, because of its region and the ripple rule.",
      set: [[79,4]] },
    // 75
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[80,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
