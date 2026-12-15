// Hitori, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hitori', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoiaGl0b3JpIiwiZCI6eyJuIjo5LCJnIjoiOTY0MzY3MjY5NTU4MjQzMTk2NDE1NjI1NjI3NDQ1NjYyODEzODU1NDk3NjMyMjIxNTg5NzY2NjQyODQ0OTU3Mjk2NTM5NDc1MTg0OTI2NTYxIiwiYiI6IjEwMDAxMDAxMDAxMDAwMDAwMDAwMTAxMDEwMTEwMDEwMDAwMDAwMTAwMTAwMDEwMDAwMDAwMTAxMDAxMDAwMDAwMDEwMTAwMDEwMTAwMDAxMCJ9fQ',
  steps: [
    // 1
    { hint: "This cell sits between two 5s. One of them is shaded, so this cell can not be shaded too.",
      set: [[29,2]] },
    // 2
    { hint: "A white 5 is already in this line. This 5 must be shaded.",
      set: [[20,1]] },
    // 3
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[11,2]] },
    // 4
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[19,2]] },
    // 5
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[21,2]] },
    // 6
    { hint: "A white 6 is already in this line. This 6 must be shaded.",
      set: [[30,1]] },
    // 7
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[39,2]] },
    // 8
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[31,2]] },
    // 9
    { hint: "A white 6 is already in this line. This 6 must be shaded.",
      set: [[24,1]] },
    // 10
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[15,2]] },
    // 11
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[33,2]] },
    // 12
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[23,2]] },
    // 13
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[25,2]] },
    // 14
    { hint: "A white 2 is already in this line. This 2 must be shaded.",
      set: [[22,1]] },
    // 15
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[13,2]] },
    // 16
    { hint: "A white 4 is already in this line. This 4 must be shaded.",
      set: [[58,1]] },
    // 17
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[49,2]] },
    // 18
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[67,2]] },
    // 19
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[57,2]] },
    // 20
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[59,2]] },
    // 21
    { hint: "A white 5 is already in this line. This 5 must be shaded.",
      set: [[38,1]] },
    // 22
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[47,2]] },
    // 23
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[37,2]] },
    // 24
    { hint: "A white 6 is already in this line. This 6 must be shaded.",
      set: [[4,1]] },
    // 25
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[3,2]] },
    // 26
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[5,2]] },
    // 27
    { hint: "A white 7 is already in this line. This 7 must be shaded.",
      set: [[41,1]] },
    // 28
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[32,2]] },
    // 29
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[50,2]] },
    // 30
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[40,2]] },
    // 31
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[42,2]] },
    // 32
    { hint: "A white 5 is already in this line. This 5 must be shaded.",
      set: [[10,1]] },
    // 33
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[1,2]] },
    // 34
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[9,2]] },
    // 35
    { hint: "A white 6 is already in this line. This 6 must be shaded.",
      set: [[7,1]] },
    // 36
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[16,2]] },
    // 37
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[6,2]] },
    // 38
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[8,2]] },
    // 39
    { hint: "A white 9 is already in this line. This 9 must be shaded.",
      set: [[0,1]] },
    // 40
    { hint: "A white 9 is already in this line. This 9 must be shaded.",
      set: [[68,1]] },
    // 41
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[77,2]] },
    // 42
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[69,2]] },
    // 43
    { hint: "A white 4 is already in this line. This 4 must be shaded.",
      set: [[55,1]] },
    // 44
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[46,2]] },
    // 45
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[64,2]] },
    // 46
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[54,2]] },
    // 47
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[56,2]] },
    // 48
    { hint: "A white 2 is already in this line. This 2 must be shaded.",
      set: [[45,1]] },
    // 49
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[36,2]] },
    // 50
    { hint: "A white 6 is already in this line. This 6 must be shaded.",
      set: [[79,1]] },
    // 51
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[70,2]] },
    // 52
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[78,2]] },
    // 53
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[80,2]] },
    // 54
    { hint: "A white 1 is already in this line. This 1 must be shaded.",
      set: [[72,1]] },
    // 55
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[63,2]] },
    // 56
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[73,2]] },
    // 57
    { hint: "This 2 has no twin left in its row or column, so it stays white.",
      set: [[12,2]] },
    // 58
    { hint: "This 3 has no twin left in its row or column, so it stays white.",
      set: [[14,2]] },
    // 59
    { hint: "This 1 has no twin left in its row or column, so it stays white.",
      set: [[34,2]] },
    // 60
    { hint: "This 3 has no twin left in its row or column, so it stays white.",
      set: [[35,2]] },
    // 61
    { hint: "This 3 has no twin left in its row or column, so it stays white.",
      set: [[43,2]] },
    // 62
    { hint: "This 2 has no twin left in its row or column, so it stays white.",
      set: [[44,2]] },
    // 63
    { hint: "This 7 has no twin left in its row or column, so it stays white.",
      set: [[51,2]] },
    // 64
    { hint: "This 9 has no twin left in its row or column, so it stays white.",
      set: [[60,2]] },
    // 65
    { hint: "This 5 has no twin left in its row or column, so it stays white.",
      set: [[61,2]] },
    // 66
    { hint: "This 6 has no twin left in its row or column, so it stays white.",
      set: [[65,2]] },
    // 67
    { hint: "This 9 has no twin left in its row or column, so it stays white.",
      set: [[75,2]] },
    // 68
    { hint: "This 2 has no twin left in its row or column, so it stays white.",
      set: [[76,2]] },
    // 69
    { hint: "Shading this cell would cut the white cells in two. So it stays white.",
      set: [[2,2]] },
    // 70
    { hint: "A white 4 is already in this line. This 4 must be shaded.",
      set: [[74,1]] },
    // 71
    { hint: "Shading this cell would cut the white cells in two. So it stays white.",
      set: [[17,2]] },
    // 72
    { hint: "A white 6 is already in this line. This 6 must be shaded.",
      set: [[53,1]] },
    // 73
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[62,2]] },
    // 74
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[52,2]] },
    // 75
    { hint: "A white 7 is already in this line. This 7 must be shaded.",
      set: [[26,1]] },
    // 76
    { hint: "Shading this cell would cut the white cells in two. So it stays white.",
      set: [[18,2]] },
    // 77
    { hint: "A white 4 is already in this line. This 4 must be shaded.",
      set: [[27,1]] },
    // 78
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[28,2]] },
    // 79
    { hint: "Shading this cell would cut the white cells in two. So it stays white.",
      set: [[71,2]] },
    // 80
    { hint: "A white 5 is already in this line. This 5 must be shaded.",
      set: [[66,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
