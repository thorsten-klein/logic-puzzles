// Maze, board 03 (size 15), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('maze', 3, {
  size: 15,
  id: 'eyJ2IjoxLCJnIjoibWF6ZSIsImQiOnsibiI6MTUsInciOiIxMDIyMTAyMjIxMDEyMDExMDIxMTIxMjAzMTIyMzExMzAzMjEyMTIyMzIwMzEyMjMwMzIyMzAyMTAxMDMwMzAyMDIyMjMwMjMzMTEwMjMwMzAxMDIzMDIyMzEyMjEyMjMxMjIxMjEyMDEwMzIxMDEyMjEyMzEwMzEwMjIzMzIwMTEwMjMxMjMxMDIyMjIzMTIzMDIyMjEyMzAxMDMwMzAyMzEwMjMwMjMyMTAzMjEwMDMyMjEyMTIyMTEwMTIzMzAyMjEwMzAxMzExMjEwMTIyMTEyMjMyMjIzMjIzMjIyMzMifX0',
  steps: [
    // 1
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[15,1]] },
    // 2
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[30,1]] },
    // 3
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[45,1]] },
    // 4
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[46,1]] },
    // 5
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[47,1]] },
    // 6
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[32,1]] },
    // 7
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[33,1]] },
    // 8
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[18,1]] },
    // 9
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[17,1]] },
    // 10
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[16,1]] },
    // 11
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[1,1]] },
    // 12
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[2,1]] },
    // 13
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[3,1]] },
    // 14
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[4,1]] },
    // 15
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[19,1]] },
    // 16
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[34,1]] },
    // 17
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[35,1]] },
    // 18
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[50,1]] },
    // 19
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[51,1]] },
    // 20
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[52,1]] },
    // 21
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[37,1]] },
    // 22
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[36,1]] },
    // 23
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[21,1]] },
    // 24
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[20,1]] },
    // 25
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[5,1]] },
    // 26
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[6,1]] },
    // 27
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[7,1]] },
    // 28
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[8,1]] },
    // 29
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[9,1]] },
    // 30
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[24,1]] },
    // 31
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[23,1]] },
    // 32
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[38,1]] },
    // 33
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[39,1]] },
    // 34
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[40,1]] },
    // 35
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[25,1]] },
    // 36
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[10,1]] },
    // 37
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[11,1]] },
    // 38
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[26,1]] },
    // 39
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[27,1]] },
    // 40
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[28,1]] },
    // 41
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[13,1]] },
    // 42
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[14,1]] },
    // 43
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[29,1]] },
    // 44
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[44,1]] },
    // 45
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[59,1]] },
    // 46
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[58,1]] },
    // 47
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[73,1]] },
    // 48
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[88,1]] },
    // 49
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[87,1]] },
    // 50
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[86,1]] },
    // 51
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[85,1]] },
    // 52
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[100,1]] },
    // 53
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[101,1]] },
    // 54
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[116,1]] },
    // 55
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[131,1]] },
    // 56
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[130,1]] },
    // 57
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[129,1]] },
    // 58
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[144,1]] },
    // 59
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[143,1]] },
    // 60
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[128,1]] },
    // 61
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[113,1]] },
    // 62
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[112,1]] },
    // 63
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[111,1]] },
    // 64
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[96,1]] },
    // 65
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[81,1]] },
    // 66
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[80,1]] },
    // 67
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[95,1]] },
    // 68
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[94,1]] },
    // 69
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[93,1]] },
    // 70
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[78,1]] },
    // 71
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[79,1]] },
    // 72
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[64,1]] },
    // 73
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[63,1]] },
    // 74
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[62,1]] },
    // 75
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[77,1]] },
    // 76
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[76,1]] },
    // 77
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[75,1]] },
    // 78
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[90,1]] },
    // 79
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[91,1]] },
    // 80
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[92,1]] },
    // 81
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[107,1]] },
    // 82
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[108,1]] },
    // 83
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[123,1]] },
    // 84
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[122,1]] },
    // 85
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[121,1]] },
    // 86
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[120,1]] },
    // 87
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[135,1]] },
    // 88
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[150,1]] },
    // 89
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[151,1]] },
    // 90
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[136,1]] },
    // 91
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[137,1]] },
    // 92
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[138,1]] },
    // 93
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[139,1]] },
    // 94
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[140,1]] },
    // 95
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[141,1]] },
    // 96
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[126,1]] },
    // 97
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[127,1]] },
    // 98
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[142,1]] },
    // 99
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[157,1]] },
    // 100
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[156,1]] },
    // 101
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[171,1]] },
    // 102
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[170,1]] },
    // 103
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[185,1]] },
    // 104
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[200,1]] },
    // 105
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[215,1]] },
    // 106
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[216,1]] },
    // 107
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[201,1]] },
    // 108
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[186,1]] },
    // 109
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[187,1]] },
    // 110
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[202,1]] },
    // 111
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[203,1]] },
    // 112
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[218,1]] },
    // 113
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[219,1]] },
    // 114
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[204,1]] },
    // 115
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[205,1]] },
    // 116
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[220,1]] },
    // 117
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[221,1]] },
    // 118
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[222,1]] },
    // 119
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[223,1]] },
    // 120
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[208,1]] },
    // 121
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[207,1]] },
    // 122
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[206,1]] },
    // 123
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[191,1]] },
    // 124
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[192,1]] },
    // 125
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[193,1]] },
    // 126
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[194,1]] },
    // 127
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[209,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
