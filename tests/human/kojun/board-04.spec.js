// Kojun, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kojun', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoia29qdW4iLCJkIjp7InIiOjksImMiOjksImciOiIwMDAxMDEwMTAyMDMwMzA0MDQwMDAwMDEwNTAyMDYwNzA3MDgwOTBhMDEwNTA1MDYwNjBiMDgwYzBhMDUwNTBkMDYwYjBiMDgwYzBjMGMwZDBkMGUwYjA4MDgwZjBmMGYwZDBnMGUwYjBoMGgwZjBpMGowazBnMGUwaDBoMGwwbTBpMG4wazBvMGUwcDBsMGwwbTBtMG4wbjBvMHAwcDBwMGwiLCJ2IjoiMDA0MDAwMDAwMDAyMDAwMDAwMDAwMDAwMDAwMDA0MDAwNTAwMDAyMDAwMzQwMDAwMDAwMDAwMDAwMDAwNDAwMDAwMDAwMDAwMDIwMzAwMDMwIn19',
  steps: [
    // 1
    { hint: "Only 3 fits here, because of its region and its neighbours.",
      set: [[0,3]] },
    // 2
    { hint: "Only 5 fits here, because of its region and its neighbours.",
      set: [[1,5]] },
    // 3
    { hint: "Only 3 fits here, because of its region and its neighbours.",
      set: [[3,3]] },
    // 4
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[4,2]] },
    // 5
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[5,1]] },
    // 6
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[6,2]] },
    // 7
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[7,1]] },
    // 8
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[8,2]] },
    // 9
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[9,2]] },
    // 10
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[10,1]] },
    // 11
    { hint: "Only 5 fits here, because of its region and its neighbours.",
      set: [[12,5]] },
    // 12
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[13,1]] },
    // 13
    { hint: "Only 4 fits here, because of its region and its neighbours.",
      set: [[14,4]] },
    // 14
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[15,1]] },
    // 15
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[16,2]] },
    // 16
    { hint: "Only 5 fits here, because of its region and its neighbours.",
      set: [[17,5]] },
    // 17
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[18,1]] },
    // 18
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[19,2]] },
    // 19
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[20,1]] },
    // 20
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[21,2]] },
    // 21
    { hint: "Only 3 fits here, because of its region and its neighbours.",
      set: [[22,3]] },
    // 22
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[23,2]] },
    // 23
    { hint: "Only 3 fits here, because of its region and its neighbours.",
      set: [[24,3]] },
    // 24
    { hint: "Only 4 fits here, because of its region and its neighbours.",
      set: [[25,4]] },
    // 25
    { hint: "Only 3 fits here, because of its region and its neighbours.",
      set: [[26,3]] },
    // 26
    { hint: "Only 3 fits here, because of its region and its neighbours.",
      set: [[27,3]] },
    // 27
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[28,1]] },
    // 28
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[30,1]] },
    // 29
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[31,2]] },
    // 30
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[32,1]] },
    // 31
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[34,1]] },
    // 32
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[35,2]] },
    // 33
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[36,1]] },
    // 34
    { hint: "Only 4 fits here, because of its region and its neighbours.",
      set: [[37,4]] },
    // 35
    { hint: "Only 4 fits here, because of its region and its neighbours.",
      set: [[39,4]] },
    // 36
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[40,1]] },
    // 37
    { hint: "Only 4 fits here, because of its region and its neighbours.",
      set: [[41,4]] },
    // 38
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[44,1]] },
    // 39
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[45,2]] },
    // 40
    { hint: "Only 3 fits here, because of its region and its neighbours.",
      set: [[46,3]] },
    // 41
    { hint: "Only 4 fits here, because of its region and its neighbours.",
      set: [[47,4]] },
    // 42
    { hint: "Only 3 fits here, because of its region and its neighbours.",
      set: [[48,3]] },
    // 43
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[49,2]] },
    // 44
    { hint: "Only 3 fits here, because of its region and its neighbours.",
      set: [[50,3]] },
    // 45
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[51,2]] },
    // 46
    { hint: "Only 3 fits here, because of its region and its neighbours.",
      set: [[52,3]] },
    // 47
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[53,2]] },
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
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[57,2]] },
    // 52
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[58,1]] },
    // 53
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[59,2]] },
    // 54
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[61,1]] },
    // 55
    { hint: "Only 3 fits here, because of its region and its neighbours.",
      set: [[62,3]] },
    // 56
    { hint: "Only 3 fits here, because of its region and its neighbours.",
      set: [[63,3]] },
    // 57
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[64,1]] },
    // 58
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[65,2]] },
    // 59
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[66,1]] },
    // 60
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[67,2]] },
    // 61
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[68,1]] },
    // 62
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[69,2]] },
    // 63
    { hint: "Only 4 fits here, because of its region and its neighbours.",
      set: [[70,4]] },
    // 64
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[71,2]] },
    // 65
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[72,1]] },
    // 66
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[74,1]] },
    // 67
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[76,1]] },
    // 68
    { hint: "Only 4 fits here, because of its region and its neighbours.",
      set: [[77,4]] },
    // 69
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[78,1]] },
    // 70
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[80,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
