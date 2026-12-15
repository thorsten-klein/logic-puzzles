// Hitori, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hitori', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoiaGl0b3JpIiwiZCI6eyJuIjoxMCwiZyI6IjdhNjk0MTUxMjk0NDI5Njc4MTUyNjUxYTk2NDJhMTEzYTI1MTc4Njg5MjU3NjgyYTM0NDFhNTM3MjQ4MTU4NzY5Mzg2ODI5NGEzODg5N2E1Mjk0OGE1MjgxNzU2YTQyNjE1NmEiLCJiIjoiMDAwMTAwMDEwMDAxMDAwMTAwMDExMDEwMTAwMDEwMDAwMDAxMDEwMDAwMDAxMDEwMDAxMDEwMDAwMDAxMDAwMTAwMTAxMDEwMTAwMTAwMDAwMDAxMDAxMDAwMTAxMDAxMDAxMCJ9fQ',
  steps: [
    // 1
    { hint: "This cell sits between two 1s. One of them is shaded, so this cell can not be shaded too.",
      set: [[6,2]] },
    // 2
    { hint: "This cell sits between two 10s. One of them is shaded, so this cell can not be shaded too.",
      set: [[42,2]] },
    // 3
    { hint: "This cell sits between two 8s. One of them is shaded, so this cell can not be shaded too.",
      set: [[38,2]] },
    // 4
    { hint: "A white 6 is already in this line. This 6 must be shaded.",
      set: [[98,1]] },
    // 5
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[88,2]] },
    // 6
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[97,2]] },
    // 7
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[99,2]] },
    // 8
    { hint: "A white 5 is already in this line. This 5 must be shaded.",
      set: [[90,1]] },
    // 9
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[80,2]] },
    // 10
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[91,2]] },
    // 11
    { hint: "A white 2 is already in this line. This 2 must be shaded.",
      set: [[86,1]] },
    // 12
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[76,2]] },
    // 13
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[96,2]] },
    // 14
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[85,2]] },
    // 15
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[87,2]] },
    // 16
    { hint: "A white 9 is already in this line. This 9 must be shaded.",
      set: [[70,1]] },
    // 17
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[60,2]] },
    // 18
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[71,2]] },
    // 19
    { hint: "A white 4 is already in this line. This 4 must be shaded.",
      set: [[11,1]] },
    // 20
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[1,2]] },
    // 21
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[21,2]] },
    // 22
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[10,2]] },
    // 23
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[12,2]] },
    // 24
    { hint: "A white 4 is already in this line. This 4 must be shaded.",
      set: [[50,1]] },
    // 25
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[40,2]] },
    // 26
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[51,2]] },
    // 27
    { hint: "A white 2 is already in this line. This 2 must be shaded.",
      set: [[19,1]] },
    // 28
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[9,2]] },
    // 29
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[29,2]] },
    // 30
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[18,2]] },
    // 31
    { hint: "A white 9 is already in this line. This 9 must be shaded.",
      set: [[3,1]] },
    // 32
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[13,2]] },
    // 33
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[2,2]] },
    // 34
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[4,2]] },
    // 35
    { hint: "A white 1 is already in this line. This 1 must be shaded.",
      set: [[22,1]] },
    // 36
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[32,2]] },
    // 37
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[23,2]] },
    // 38
    { hint: "A white 10 is already in this line. This 10 must be shaded.",
      set: [[28,1]] },
    // 39
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[27,2]] },
    // 40
    { hint: "A white 1 is already in this line. This 1 must be shaded.",
      set: [[59,1]] },
    // 41
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[49,2]] },
    // 42
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[69,2]] },
    // 43
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[58,2]] },
    // 44
    { hint: "A white 10 is already in this line. This 10 must be shaded.",
      set: [[52,1]] },
    // 45
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[62,2]] },
    // 46
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[53,2]] },
    // 47
    { hint: "A white 10 is already in this line. This 10 must be shaded.",
      set: [[72,1]] },
    // 48
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[82,2]] },
    // 49
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[73,2]] },
    // 50
    { hint: "A white 10 is already in this line. This 10 must be shaded.",
      set: [[92,1]] },
    // 51
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[93,2]] },
    // 52
    { hint: "A white 8 is already in this line. This 8 must be shaded.",
      set: [[68,1]] },
    // 53
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[78,2]] },
    // 54
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[67,2]] },
    // 55
    { hint: "A white 6 is already in this line. This 6 must be shaded.",
      set: [[63,1]] },
    // 56
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[64,2]] },
    // 57
    { hint: "A white 9 is already in this line. This 9 must be shaded.",
      set: [[24,1]] },
    // 58
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[14,2]] },
    // 59
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[34,2]] },
    // 60
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[25,2]] },
    // 61
    { hint: "A white 6 is already in this line. This 6 must be shaded.",
      set: [[44,1]] },
    // 62
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[54,2]] },
    // 63
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[43,2]] },
    // 64
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[45,2]] },
    // 65
    { hint: "A white 6 is already in this line. This 6 must be shaded.",
      set: [[20,1]] },
    // 66
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[30,2]] },
    // 67
    { hint: "A white 6 is already in this line. This 6 must be shaded.",
      set: [[95,1]] },
    // 68
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[94,2]] },
    // 69
    { hint: "A white 1 is already in this line. This 1 must be shaded.",
      set: [[35,1]] },
    // 70
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[36,2]] },
    // 71
    { hint: "A white 8 is already in this line. This 8 must be shaded.",
      set: [[75,1]] },
    // 72
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[65,2]] },
    // 73
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[74,2]] },
    // 74
    { hint: "A white 8 is already in this line. This 8 must be shaded.",
      set: [[83,1]] },
    // 75
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[84,2]] },
    // 76
    { hint: "A white 8 is already in this line. This 8 must be shaded.",
      set: [[37,1]] },
    // 77
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[47,2]] },
    // 78
    { hint: "This 7 has no twin left in its row or column, so it stays white.",
      set: [[0,2]] },
    // 79
    { hint: "This 2 has no twin left in its row or column, so it stays white.",
      set: [[8,2]] },
    // 80
    { hint: "This 4 has no twin left in its row or column, so it stays white.",
      set: [[26,2]] },
    // 81
    { hint: "This 3 has no twin left in its row or column, so it stays white.",
      set: [[31,2]] },
    // 82
    { hint: "This 2 has no twin left in its row or column, so it stays white.",
      set: [[33,2]] },
    // 83
    { hint: "This 8 has no twin left in its row or column, so it stays white.",
      set: [[39,2]] },
    // 84
    { hint: "This 3 has no twin left in its row or column, so it stays white.",
      set: [[48,2]] },
    // 85
    { hint: "This 4 has no twin left in its row or column, so it stays white.",
      set: [[57,2]] },
    // 86
    { hint: "This 7 has no twin left in its row or column, so it stays white.",
      set: [[77,2]] },
    // 87
    { hint: "This 5 has no twin left in its row or column, so it stays white.",
      set: [[79,2]] },
    // 88
    { hint: "This 9 has no twin left in its row or column, so it stays white.",
      set: [[81,2]] },
    // 89
    { hint: "This 7 has no twin left in its row or column, so it stays white.",
      set: [[89,2]] },
    // 90
    { hint: "Shading this cell would cut the white cells in two. So it stays white.",
      set: [[41,2]] },
    // 91
    { hint: "A white 2 is already in this line. This 2 must be shaded.",
      set: [[46,1]] },
    // 92
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[56,2]] },
    // 93
    { hint: "Shading this cell would cut the white cells in two. So it stays white.",
      set: [[55,2]] },
    // 94
    { hint: "A white 7 is already in this line. This 7 must be shaded.",
      set: [[15,1]] },
    // 95
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[5,2]] },
    // 96
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[16,2]] },
    // 97
    { hint: "A white 1 is already in this line. This 1 must be shaded.",
      set: [[7,1]] },
    // 98
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[17,2]] },
    // 99
    { hint: "A white 8 is already in this line. This 8 must be shaded.",
      set: [[66,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
