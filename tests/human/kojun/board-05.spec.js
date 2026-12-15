// Kojun, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kojun', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoia29qdW4iLCJkIjp7InIiOjEwLCJjIjoxMCwiZyI6IjAwMDEwMTAyMDMwNDA0MDQwNTA2MDAwMTAxMDIwMzAzMDMwNTA1MDYwNzAxMDIwMjAyMDgwMzA5MDkwYTA3MDcwYjBjMGMwZDA5MDkwZTBhMDcwNzBiMGMwZjBkMDkwZTBlMGEwZzBnMGgwZjBmMGQwZDBlMGkwaTBnMGgwaDBmMGowajBqMGUwazBrMGwwaDBtMG0wbjBvMG8wbzBrMHAwbDBsMGwwbTBtMG8wcTBxMHAwcDBsMHIwcjByMG0wcTBxMHEwcDBwIiwidiI6IjAzMDA0MTAwMDAwMDAwMDAwMDAwNTAwMDAwMDQwMDIwMDAwMDAwMzAwMDAwMDAwMDAwMDAwMDAwMDAwMDIwMTAwMDAwMDAzMDA1MDQwMDAwMDUwMjAwMDIwMDAwMDAwNTAwNDAifX0',
  steps: [
    // 1
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[0,2]] },
    // 2
    { hint: "Only 5 fits here, because of its region and its neighbours.",
      set: [[2,5]] },
    // 3
    { hint: "Only 3 fits here, because of its region and its neighbours.",
      set: [[3,3]] },
    // 4
    { hint: "Only 3 fits here, because of its region and its neighbours.",
      set: [[6,3]] },
    // 5
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[7,2]] },
    // 6
    { hint: "Only 3 fits here, because of its region and its neighbours.",
      set: [[8,3]] },
    // 7
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[9,2]] },
    // 8
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[10,1]] },
    // 9
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[11,2]] },
    // 10
    { hint: "Only 4 fits here, because of its region and its neighbours.",
      set: [[12,4]] },
    // 11
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[13,2]] },
    // 12
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[14,1]] },
    // 13
    { hint: "Only 3 fits here, because of its region and its neighbours.",
      set: [[15,3]] },
    // 14
    { hint: "Only 5 fits here, because of its region and its neighbours.",
      set: [[16,5]] },
    // 15
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[17,1]] },
    // 16
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[18,2]] },
    // 17
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[19,1]] },
    // 18
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[21,1]] },
    // 19
    { hint: "Only 5 fits here, because of its region and its neighbours.",
      set: [[22,5]] },
    // 20
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[23,1]] },
    // 21
    { hint: "Only 4 fits here, because of its region and its neighbours.",
      set: [[24,4]] },
    // 22
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[25,1]] },
    // 23
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[26,2]] },
    // 24
    { hint: "Only 5 fits here, because of its region and its neighbours.",
      set: [[28,5]] },
    // 25
    { hint: "Only 3 fits here, because of its region and its neighbours.",
      set: [[29,3]] },
    // 26
    { hint: "Only 4 fits here, because of its region and its neighbours.",
      set: [[31,4]] },
    // 27
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[32,2]] },
    // 28
    { hint: "Only 3 fits here, because of its region and its neighbours.",
      set: [[33,3]] },
    // 29
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[34,1]] },
    // 30
    { hint: "Only 4 fits here, because of its region and its neighbours.",
      set: [[35,4]] },
    // 31
    { hint: "Only 3 fits here, because of its region and its neighbours.",
      set: [[36,3]] },
    // 32
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[37,1]] },
    // 33
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[39,2]] },
    // 34
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[40,1]] },
    // 35
    { hint: "Only 3 fits here, because of its region and its neighbours.",
      set: [[41,3]] },
    // 36
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[42,1]] },
    // 37
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[43,2]] },
    // 38
    { hint: "Only 4 fits here, because of its region and its neighbours.",
      set: [[44,4]] },
    // 39
    { hint: "Only 3 fits here, because of its region and its neighbours.",
      set: [[45,3]] },
    // 40
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[46,2]] },
    // 41
    { hint: "Only 5 fits here, because of its region and its neighbours.",
      set: [[47,5]] },
    // 42
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[48,2]] },
    // 43
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[49,1]] },
    // 44
    { hint: "Only 3 fits here, because of its region and its neighbours.",
      set: [[50,3]] },
    // 45
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[51,1]] },
    // 46
    { hint: "Only 4 fits here, because of its region and its neighbours.",
      set: [[52,4]] },
    // 47
    { hint: "Only 3 fits here, because of its region and its neighbours.",
      set: [[53,3]] },
    // 48
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[54,1]] },
    // 49
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[55,2]] },
    // 50
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[56,1]] },
    // 51
    { hint: "Only 4 fits here, because of its region and its neighbours.",
      set: [[57,4]] },
    // 52
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[58,1]] },
    // 53
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[59,2]] },
    // 54
    { hint: "Only 3 fits here, because of its region and its neighbours.",
      set: [[61,3]] },
    // 55
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[63,2]] },
    // 56
    { hint: "Only 3 fits here, because of its region and its neighbours.",
      set: [[64,3]] },
    // 57
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[65,1]] },
    // 58
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[66,2]] },
    // 59
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[67,1]] },
    // 60
    { hint: "Only 3 fits here, because of its region and its neighbours.",
      set: [[68,3]] },
    // 61
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[69,1]] },
    // 62
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[71,2]] },
    // 63
    { hint: "Only 3 fits here, because of its region and its neighbours.",
      set: [[72,3]] },
    // 64
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[74,1]] },
    // 65
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[76,1]] },
    // 66
    { hint: "Only 3 fits here, because of its region and its neighbours.",
      set: [[77,3]] },
    // 67
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[78,2]] },
    // 68
    { hint: "Only 3 fits here, because of its region and its neighbours.",
      set: [[79,3]] },
    // 69
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[80,2]] },
    // 70
    { hint: "Only 4 fits here, because of its region and its neighbours.",
      set: [[82,4]] },
    // 71
    { hint: "Only 4 fits here, because of its region and its neighbours.",
      set: [[84,4]] },
    // 72
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[85,2]] },
    // 73
    { hint: "Only 4 fits here, because of its region and its neighbours.",
      set: [[86,4]] },
    // 74
    { hint: "Only 5 fits here, because of its region and its neighbours.",
      set: [[88,5]] },
    // 75
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[89,2]] },
    // 76
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[90,1]] },
    // 77
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[91,2]] },
    // 78
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[92,1]] },
    // 79
    { hint: "Only 3 fits here, because of its region and its neighbours.",
      set: [[93,3]] },
    // 80
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[94,1]] },
    // 81
    { hint: "Only 3 fits here, because of its region and its neighbours.",
      set: [[96,3]] },
    // 82
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[97,1]] },
    // 83
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[99,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
