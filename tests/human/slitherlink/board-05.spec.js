// Slitherlink, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('slitherlink', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoic2xpdGhlcmxpbmsiLCJkIjp7InIiOjEwLCJjIjoxMCwiZyI6Ii4wLi4xLjEuLjAwLjEuMS4wMC4wMDEuMi4uMC4uLjIuMi4uMi4xMTEzLjEuMDAuLi4yMTIzMS4wLjAxLjEuLi4wLi4uLi4wMjIuLjAuMDEyMDEyLjEuMDAwMS4zLi4xMTExLjIiLCJzIjoiMDAwMTExMDAwMDAwMDAwMTAwMDAwMDAxMDAwMDAwMDExMDAxMDAwMDEwMDEwMDExMTExMTEwMDAwMDAwMDExMDAwMDAxMTAxMDAwMDAwMTEwMDExMDAwMDAwMDExMTAwMDAwMDAxMTExMTExMTEwMDAxMDAxMDAwMDAwMDEwMTAwMDAwMDAwMDExMDAwMDAwMTAxMTAxMDAwMDEwMDAwMDAwMDAxMDAwMTAwMDAwMDEwMTAwMDAwMDEwMDAwMTAwMDAwMDAxMDAwMDEwMDAwMDEwMTAwMDAwMDAwMSJ9fQ',
  steps: [
    // 1
    { hint: "The 0 at B1 already has 0 lines.",
      set: [[1,2],[11,2],[111,2],[112,2]] },
    // 2
    { hint: "The 0 at J1 already has 0 lines.",
      set: [[9,2],[19,2],[119,2],[120,2]] },
    // 3
    { hint: "The 0 at A2 already has 0 lines.",
      set: [[10,2],[20,2],[121,2],[122,2]] },
    // 4
    { hint: "The 0 at G2 already has 0 lines.",
      set: [[16,2],[26,2],[127,2],[128,2]] },
    // 5
    { hint: "The 0 at H2 already has 0 lines.",
      set: [[17,2],[27,2],[129,2]] },
    // 6
    { hint: "The 0 at J2 already has 0 lines.",
      set: [[29,2],[130,2],[131,2]] },
    // 7
    { hint: "The 0 at A3 already has 0 lines.",
      set: [[30,2],[132,2],[133,2]] },
    // 8
    { hint: "The 0 at G3 already has 0 lines.",
      set: [[36,2],[138,2],[139,2]] },
    // 9
    { hint: "The 0 at E5 already has 0 lines.",
      set: [[44,2],[54,2],[158,2],[159,2]] },
    // 10
    { hint: "The 0 at F5 already has 0 lines.",
      set: [[45,2],[55,2],[160,2]] },
    // 11
    { hint: "The 0 at F6 already has 0 lines.",
      set: [[65,2],[170,2],[171,2]] },
    // 12
    { hint: "The 0 at H6 already has 0 lines.",
      set: [[57,2],[67,2],[172,2],[173,2]] },
    // 13
    { hint: "The 0 at E7 already has 0 lines.",
      set: [[64,2],[74,2],[180,2],[181,2]] },
    // 14
    { hint: "The 0 at A8 already has 0 lines.",
      set: [[70,2],[80,2],[187,2],[188,2]] },
    // 15
    { hint: "The 0 at F8 already has 0 lines.",
      set: [[75,2],[85,2],[192,2],[193,2]] },
    // 16
    { hint: "The 0 at H8 already has 0 lines.",
      set: [[77,2],[87,2],[194,2],[195,2]] },
    // 17
    { hint: "The 0 at A9 already has 0 lines.",
      set: [[90,2],[198,2],[199,2]] },
    // 18
    { hint: "The 0 at G9 already has 0 lines.",
      set: [[86,2],[96,2],[204,2],[205,2]] },
    // 19
    { hint: "The 0 at H9 already has 0 lines.",
      set: [[97,2],[206,2]] },
    // 20
    { hint: "The 0 at I9 already has 0 lines.",
      set: [[88,2],[98,2],[207,2]] },
    // 21
    { hint: "Only one side of the top-left corner of B1 is open, so no line can pass it.",
      set: [[0,2]] },
    // 22
    { hint: "Only one side of the top-left corner of A1 is open, so no line can pass it.",
      set: [[110,2]] },
    // 23
    { hint: "Only one side of the top-left corner of C1 is open, so no line can pass it.",
      set: [[2,2]] },
    // 24
    { hint: "Only one side of the top-left corner of J1 is open, so no line can pass it.",
      set: [[8,2]] },
    // 25
    { hint: "Only one side of the top-left corner of H2 is open, so no line can pass it.",
      set: [[117,2]] },
    // 26
    { hint: "Only one side of the top-left corner of J2 is open, so no line can pass it.",
      set: [[18,2]] },
    // 27
    { hint: "Only one side of the top-left corner of I2 is open, so no line can pass it.",
      set: [[118,2]] },
    // 28
    { hint: "Only one side of the top-left corner of I1 is open, so no line can pass it.",
      set: [[7,2]] },
    // 29
    { hint: "Only one side of the top-left corner of H1 is open, so no line can pass it.",
      set: [[6,2]] },
    // 30
    { hint: "The 1 at G1 needs 1 line, and only these sides are left.",
      set: [[116,1]] },
    // 31
    { hint: "The line at the top-left corner of G1 must go on, and only one way is open.",
      set: [[5,1]] },
    // 32
    { hint: "The line at the top-left corner of G2 must go on, and only one way is open.",
      set: [[15,1]] },
    // 33
    { hint: "Only one side of the top-left corner of B3 is open, so no line can pass it.",
      set: [[21,2]] },
    // 34
    { hint: "Only one side of the top-left corner of G3 is open, so no line can pass it.",
      set: [[25,2]] },
    // 35
    { hint: "Only one side of the top-right corner of J3 is open, so no line can pass it.",
      set: [[142,2]] },
    // 36
    { hint: "Only one side of the top-left corner of A4 is open, so no line can pass it.",
      set: [[143,2]] },
    // 37
    { hint: "The 2 at A4 needs 2 lines, and only these sides are left.",
      set: [[40,1],[144,1]] },
    // 38
    { hint: "The line at the top-left corner of B4 must go on, and only one way is open.",
      set: [[31,1]] },
    // 39
    { hint: "The 1 at B3 already has 1 line.",
      set: [[134,2]] },
    // 40
    { hint: "The line at the top-left corner of A5 must go on, and only one way is open.",
      set: [[154,1]] },
    // 41
    { hint: "Two lines already meet at the top-left corner of B5.",
      set: [[41,2],[155,2]] },
    // 42
    { hint: "The 3 at A5 needs 3 lines, and only these sides are left.",
      set: [[50,1]] },
    // 43
    { hint: "The 1 at A6 already has 1 line.",
      set: [[60,2],[165,2],[166,2]] },
    // 44
    { hint: "Only one side of the top-left corner of F5 is open, so no line can pass it.",
      set: [[148,2]] },
    // 45
    { hint: "The 2 at F4 needs 2 lines, and only these sides are left.",
      set: [[35,1],[149,1]] },
    // 46
    { hint: "The line at the top-left corner of G5 must go on, and only one way is open.",
      set: [[46,1]] },
    // 47
    { hint: "The line at the top-left corner of B6 must go on, and only one way is open.",
      set: [[51,1]] },
    // 48
    { hint: "Only one side of the top-left corner of G6 is open, so no line can pass it.",
      set: [[56,2]] },
    // 49
    { hint: "Only one side of the top-left corner of H6 is open, so no line can pass it.",
      set: [[161,2]] },
    // 50
    { hint: "Only one side of the top-left corner of A7 is open, so no line can pass it.",
      set: [[176,2]] },
    // 51
    { hint: "The 1 at A7 needs 1 line, and only these sides are left.",
      set: [[177,1]] },
    // 52
    { hint: "The line at the top-left corner of B7 must go on, and only one way is open.",
      set: [[61,1]] },
    // 53
    { hint: "The 2 at B6 already has 2 lines.",
      set: [[167,2]] },
    // 54
    { hint: "The 3 at C6 needs 3 lines, and only these sides are left.",
      set: [[52,1],[62,1],[168,1]] },
    // 55
    { hint: "The 1 at C5 already has 1 line.",
      set: [[42,2],[156,2],[157,2]] },
    // 56
    { hint: "The 1 at D6 already has 1 line.",
      set: [[53,2],[63,2],[169,2]] },
    // 57
    { hint: "Only one side of the top-left corner of C5 is open, so no line can pass it.",
      set: [[145,2]] },
    // 58
    { hint: "The 2 at C4 needs 2 lines, and only these sides are left.",
      set: [[32,1],[146,1]] },
    // 59
    { hint: "Two lines already meet at the top-left corner of D4.",
      set: [[33,2],[135,2]] },
    // 60
    { hint: "The 2 at D3 needs 2 lines, and only these sides are left.",
      set: [[23,1],[136,1]] },
    // 61
    { hint: "Two lines already meet at the top-left corner of E3.",
      set: [[24,2],[125,2]] },
    // 62
    { hint: "The line at the top-left corner of D5 must go on, and only one way is open.",
      set: [[43,1]] },
    // 63
    { hint: "The line at the top-left corner of E5 must go on, and only one way is open.",
      set: [[147,1]] },
    // 64
    { hint: "Two lines already meet at the top-left corner of E4.",
      set: [[34,2]] },
    // 65
    { hint: "The line at the top-left corner of F4 must go on, and only one way is open.",
      set: [[137,1]] },
    // 66
    { hint: "The line at the top-left corner of F3 must go on, and only one way is open.",
      set: [[126,1]] },
    // 67
    { hint: "The 1 at E2 already has 1 line.",
      set: [[14,2]] },
    // 68
    { hint: "Two lines already meet at the top-left corner of F2.",
      set: [[115,2]] },
    // 69
    { hint: "The line at the top-left corner of F1 must go on, and only one way is open.",
      set: [[4,1]] },
    // 70
    { hint: "The 1 at E1 already has 1 line.",
      set: [[114,2]] },
    // 71
    { hint: "The line at the top-left corner of E1 must go on, and only one way is open.",
      set: [[3,1]] },
    // 72
    { hint: "The line at the top-left corner of D1 must go on, and only one way is open.",
      set: [[113,1]] },
    // 73
    { hint: "Only one side of the top-left corner of E2 is open, so no line can pass it.",
      set: [[13,2]] },
    // 74
    { hint: "Two lines already meet at the top-left corner of C7.",
      set: [[178,2]] },
    // 75
    { hint: "Two lines already meet at the top-left corner of D7.",
      set: [[179,2]] },
    // 76
    { hint: "The line at the top-left corner of B8 must go on, and only one way is open.",
      set: [[71,1]] },
    // 77
    { hint: "Only one side of the top-left corner of B9 is open, so no line can pass it.",
      set: [[81,2]] },
    // 78
    { hint: "The 2 at B8 needs 2 lines, and only these sides are left.",
      set: [[189,1]] },
    // 79
    { hint: "Two lines already meet at the top-left corner of C8.",
      set: [[72,2]] },
    // 80
    { hint: "Only one side of the top-left corner of A10 is open, so no line can pass it.",
      set: [[209,2]] },
    // 81
    { hint: "Only one side of the top-left corner of H10 is open, so no line can pass it.",
      set: [[216,2]] },
    // 82
    { hint: "Only one side of the top-left corner of I10 is open, so no line can pass it.",
      set: [[217,2]] },
    // 83
    { hint: "The 1 at H10 needs 1 line, and only these sides are left.",
      set: [[107,1]] },
    // 84
    { hint: "Only one side of the bottom-left corner of A10 is open, so no line can pass it.",
      set: [[100,2]] },
    // 85
    { hint: "The line at the bottom-left corner of H10 must go on, and only one way is open.",
      set: [[106,1]] },
    // 86
    { hint: "The 1 at G10 already has 1 line.",
      set: [[215,2]] },
    // 87
    { hint: "Only one side of the top-left corner of G10 is open, so no line can pass it.",
      set: [[95,2]] },
    // 88
    { hint: "The line at the bottom-left corner of G10 must go on, and only one way is open.",
      set: [[105,1]] },
    // 89
    { hint: "The 1 at F10 already has 1 line.",
      set: [[214,2]] },
    // 90
    { hint: "The line at the bottom-left corner of F10 must go on, and only one way is open.",
      set: [[104,1]] },
    // 91
    { hint: "The 1 at E10 already has 1 line.",
      set: [[94,2],[213,2]] },
    // 92
    { hint: "Only one side of the top-left corner of F10 is open, so no line can pass it.",
      set: [[203,2]] },
    // 93
    { hint: "Only one side of the top-left corner of F9 is open, so no line can pass it.",
      set: [[84,2]] },
    // 94
    { hint: "The 1 at E9 needs 1 line, and only these sides are left.",
      set: [[202,1]] },
    // 95
    { hint: "The line at the top-left corner of E10 must go on, and only one way is open.",
      set: [[93,1]] },
    // 96
    { hint: "The line at the bottom-left corner of E10 must go on, and only one way is open.",
      set: [[103,1]] },
    // 97
    { hint: "The line at the bottom-left corner of I10 must go on, and only one way is open.",
      set: [[108,1]] },
    // 98
    { hint: "Suppose the left of D2 is a cross.\nThen the top of C2 is a line, since the line at the top-left corner of D2 must go on, and only one way is open.\nThen the top of C3 and the left of C2 are crosses, since the 1 at C2 already has 1 line.\nNow the line at the top-left corner of C2 has nowhere to go.\nThat is not possible, so the left of D2 must be a line.",
      set: [[124,1]] },
    // 99
    { hint: "The 1 at C2 already has 1 line.",
      set: [[12,2],[22,2],[123,2]] },
    // 100
    { hint: "Suppose the top of H4 is a line.\nThen the top of H5, the left of H4 and the left of I4 are crosses, since the 1 at H4 already has 1 line.\nNow the line at the top-left corner of H4 has nowhere to go.\nThat is not possible, so the top of H4 must be a cross.",
      set: [[37,2]] },
    // 101
    { hint: "Only one side of the top-left corner of H4 is open, so no line can pass it.",
      set: [[150,2]] },
    // 102
    { hint: "The line at the top-left corner of H5 must go on, and only one way is open.",
      set: [[47,1]] },
    // 103
    { hint: "The 1 at H4 already has 1 line.",
      set: [[151,2]] },
    // 104
    { hint: "Suppose the top of J4 is a line.\nThen the top of J5, the left of J4 and the right of J4 are crosses, since the 1 at J4 already has 1 line.\nNow the line at the top-right corner of J4 has nowhere to go.\nThat is not possible, so the top of J4 must be a cross.",
      set: [[39,2]] },
    // 105
    { hint: "Only one side of the top-right corner of J4 is open, so no line can pass it.",
      set: [[153,2]] },
    // 106
    { hint: "Suppose the top of G7 is a line.\nThen the left of G7 is a line, since the line at the top-left corner of G7 must go on, and only one way is open.\nThen the left of H7 is a line, since the line at the top-left corner of H7 must go on, and only one way is open.\nThen the top of G8 is a line, since the line at the top-left corner of G8 must go on, and only one way is open.\nNow the lines can no longer form one loop.\nThat is not possible, so the top of G7 must be a cross.",
      set: [[66,2]] },
    // 107
    { hint: "Only one side of the top-left corner of G7 is open, so no line can pass it.",
      set: [[182,2]] },
    // 108
    { hint: "Only one side of the top-left corner of H7 is open, so no line can pass it.",
      set: [[183,2]] },
    // 109
    { hint: "Only one side of the top-left corner of G8 is open, so no line can pass it.",
      set: [[76,2]] },
    // 110
    { hint: "Suppose the top of B10 is a cross.\n(4 steps before)\nThen the top of D8 is a line, since the line at the top-left corner of D8 must go on, and only one way is open.\nThen the left of E8 is a line, since the line at the top-left corner of E8 must go on, and only one way is open.\nThen the top of D9 is a cross, since two lines already meet at the top-left corner of E9.\nThen the left of D9 is a line, since the line at the top-left corner of D9 must go on, and only one way is open.\nThen the top of C10 is a cross, since the 2 at C9 already has 2 lines.\nNow the line at the top-left corner of B10 has nowhere to go.\nThat is not possible, so the top of B10 must be a line.",
      set: [[91,1]] },
    // 111
    { hint: "The 1 at B9 already has 1 line.",
      set: [[200,2]] },
    // 112
    { hint: "The line at the top-left corner of C9 must go on, and only one way is open.",
      set: [[82,1]] },
    // 113
    { hint: "The 2 at C8 already has 2 lines.",
      set: [[190,2]] },
    // 114
    { hint: "Only one side of the top-left corner of D8 is open, so no line can pass it.",
      set: [[73,2]] },
    // 115
    { hint: "Only one side of the top-left corner of E8 is open, so no line can pass it.",
      set: [[191,2]] },
    // 116
    { hint: "The line at the top-left corner of E9 must go on, and only one way is open.",
      set: [[83,1]] },
    // 117
    { hint: "Two lines already meet at the top-left corner of D9.",
      set: [[201,2]] },
    // 118
    { hint: "The 2 at C9 needs 2 lines, and only these sides are left.",
      set: [[92,1]] },
    // 119
    { hint: "The line at the top-left corner of B10 must go on, and only one way is open.",
      set: [[210,1]] },
    // 120
    { hint: "Two lines already meet at the top-left corner of C10.",
      set: [[211,2]] },
    // 121
    { hint: "The 3 at B10 needs 3 lines, and only these sides are left.",
      set: [[101,1]] },
    // 122
    { hint: "Two lines already meet at the top-left corner of D10.",
      set: [[212,2]] },
    // 123
    { hint: "The line at the bottom-left corner of C10 must go on, and only one way is open.",
      set: [[102,1]] },
    // 124
    { hint: "Suppose the top of J9 is a line.\n(3 steps before)\nThen the top of J8 and the right of J8 are crosses, since the 2 at J8 already has 2 lines.\nThen the left of I7 is a cross, since only one side of the top-left corner of I8 is open, so no line can pass it.\nThen the top of I7 is a cross, since only one side of the top-left corner of I7 is open, so no line can pass it.\nThen the left of J7 is a line, since the line at the top-left corner of J8 must go on, and only one way is open.\nThen the right of J7 is a cross, since only one side of the top-right corner of J8 is open, so no line can pass it.\nNow the line at the top-right corner of J9 has nowhere to go.\nThat is not possible, so the top of J9 must be a cross.",
      set: [[89,2]] },
    // 125
    { hint: "Only one side of the top-left corner of J9 is open, so no line can pass it.",
      set: [[196,2]] },
    // 126
    { hint: "The 1 at I8 needs 1 line, and only these sides are left.",
      set: [[78,1]] },
    // 127
    { hint: "The 2 at J8 needs 2 lines, and only these sides are left.",
      set: [[79,1],[197,1]] },
    // 128
    { hint: "The line at the top-left corner of I8 must go on, and only one way is open.",
      set: [[184,1]] },
    // 129
    { hint: "The line at the top-left corner of I7 must go on, and only one way is open.",
      set: [[68,1]] },
    // 130
    { hint: "The 1 at I6 already has 1 line.",
      set: [[58,2],[174,2]] },
    // 131
    { hint: "Only one side of the top-left corner of I6 is open, so no line can pass it.",
      set: [[162,2]] },
    // 132
    { hint: "The line at the top-left corner of I5 must go on, and only one way is open.",
      set: [[48,1]] },
    // 133
    { hint: "The 1 at I4 already has 1 line.",
      set: [[38,2],[152,2]] },
    // 134
    { hint: "The 1 at J4 needs 1 line, and only these sides are left.",
      set: [[49,1]] },
    // 135
    { hint: "Only one side of the top-left corner of I4 is open, so no line can pass it.",
      set: [[140,2]] },
    // 136
    { hint: "Only one side of the top-left corner of I3 is open, so no line can pass it.",
      set: [[28,2]] },
    // 137
    { hint: "Only one side of the top-left corner of J3 is open, so no line can pass it.",
      set: [[141,2]] },
    // 138
    { hint: "Two lines already meet at the top-left corner of J5.",
      set: [[163,2]] },
    // 139
    { hint: "The line at the top-right corner of J5 must go on, and only one way is open.",
      set: [[164,1]] },
    // 140
    { hint: "The 2 at J5 already has 2 lines.",
      set: [[59,2]] },
    // 141
    { hint: "The line at the top-right corner of J6 must go on, and only one way is open.",
      set: [[175,1]] },
    // 142
    { hint: "Two lines already meet at the top-left corner of J8.",
      set: [[185,2]] },
    // 143
    { hint: "The line at the top-left corner of J7 must go on, and only one way is open.",
      set: [[69,1]] },
    // 144
    { hint: "Two lines already meet at the top-right corner of J7.",
      set: [[186,2]] },
    // 145
    { hint: "The line at the top-right corner of J9 must go on, and only one way is open.",
      set: [[208,1]] },
    // 146
    { hint: "The 1 at J9 already has 1 line.",
      set: [[99,2]] },
    // 147
    { hint: "Only one side of the top-left corner of J10 is open, so no line can pass it.",
      set: [[218,2]] },
    // 148
    { hint: "The 2 at J10 needs 2 lines, and only these sides are left.",
      set: [[109,1],[219,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
