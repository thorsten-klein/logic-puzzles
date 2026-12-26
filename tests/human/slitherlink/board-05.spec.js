// Slitherlink, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('slitherlink', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoic2xpdGhlcmxpbmsiLCJkIjp7InIiOjEwLCJjIjoxMCwiZyI6Ii4yMS4yLi4uMTIuMDAuLi4wMC4uLjEuMDEuMC4uMS4yLi4uMDAuMDEuMTEuMi4xMC4xMC4uLjExLi4uLjAuMDAuMTEyMjEuLjAwLjIuLjMuLjAuLjEuLjExMTAuLjAuLjExLjIiLCJzIjoiMDExMTAxMTExMTEwMDAwMDAwMDAxMDAwMTAwMDAwMDAwMDAwMDAwMDAxMTEwMDAwMDAwMDAwMTExMDAwMDAwMDAwMDEwMDAwMDAwMTEwMTAwMDAwMDAwMTEwMDAwMDAwMDAwMDAwMDAwMTExMTEwMTAwMTEwMDAwMTEwMDAxMTAwMDAxMDEwMDAwMDAwMDEwMTAwMDAwMDAwMTAwMDAxMDAwMDAxMDAwMDAwMDEwMDEwMDAwMDAwMDEwMTAwMDAwMTAxMDExMDAwMDAxMDAwMDEwMDAwMDEwMDAwMSJ9fQ',
  steps: [
    // 1
    { hint: "The 0 at B2 already has 0 lines.",
      set: [[11,2],[21,2],[122,2],[123,2]] },
    // 2
    { hint: "The 0 at C2 already has 0 lines.",
      set: [[12,2],[22,2],[124,2]] },
    // 3
    { hint: "The 0 at G2 already has 0 lines.",
      set: [[16,2],[26,2],[127,2],[128,2]] },
    // 4
    { hint: "The 0 at H2 already has 0 lines.",
      set: [[17,2],[27,2],[129,2]] },
    // 5
    { hint: "The 0 at D3 already has 0 lines.",
      set: [[23,2],[33,2],[135,2],[136,2]] },
    // 6
    { hint: "The 0 at G3 already has 0 lines.",
      set: [[36,2],[138,2],[139,2]] },
    // 7
    { hint: "The 0 at F4 already has 0 lines.",
      set: [[35,2],[45,2],[148,2],[149,2]] },
    // 8
    { hint: "The 0 at G4 already has 0 lines.",
      set: [[46,2],[150,2]] },
    // 9
    { hint: "The 0 at I4 already has 0 lines.",
      set: [[38,2],[48,2],[151,2],[152,2]] },
    // 10
    { hint: "The 0 at H5 already has 0 lines.",
      set: [[47,2],[57,2],[161,2],[162,2]] },
    // 11
    { hint: "The 0 at A6 already has 0 lines.",
      set: [[50,2],[60,2],[165,2],[166,2]] },
    // 12
    { hint: "The 0 at A7 already has 0 lines.",
      set: [[70,2],[176,2],[177,2]] },
    // 13
    { hint: "The 0 at C7 already has 0 lines.",
      set: [[62,2],[72,2],[178,2],[179,2]] },
    // 14
    { hint: "The 0 at D7 already has 0 lines.",
      set: [[63,2],[73,2],[180,2]] },
    // 15
    { hint: "The 0 at C8 already has 0 lines.",
      set: [[82,2],[189,2],[190,2]] },
    // 16
    { hint: "The 0 at D8 already has 0 lines.",
      set: [[83,2],[191,2]] },
    // 17
    { hint: "The 0 at B9 already has 0 lines.",
      set: [[81,2],[91,2],[199,2],[200,2]] },
    // 18
    { hint: "The 0 at A10 already has 0 lines.",
      set: [[90,2],[100,2],[209,2],[210,2]] },
    // 19
    { hint: "The 0 at D10 already has 0 lines.",
      set: [[93,2],[103,2],[212,2],[213,2]] },
    // 20
    { hint: "Only one side of the top-left corner of C2 is open, so no line can pass it.",
      set: [[112,2]] },
    // 21
    { hint: "The 2 at B1 needs 2 lines, and only these sides are left.",
      set: [[1,1],[111,1]] },
    // 22
    { hint: "Two lines already meet at the top-left corner of B1.",
      set: [[0,2]] },
    // 23
    { hint: "Only one side of the top-left corner of A1 is open, so no line can pass it.",
      set: [[110,2]] },
    // 24
    { hint: "The line at the top-left corner of C1 must go on, and only one way is open.",
      set: [[2,1]] },
    // 25
    { hint: "The 1 at C1 already has 1 line.",
      set: [[113,2]] },
    // 26
    { hint: "The line at the top-left corner of D1 must go on, and only one way is open.",
      set: [[3,1]] },
    // 27
    { hint: "The line at the top-left corner of B2 must go on, and only one way is open.",
      set: [[10,1]] },
    // 28
    { hint: "The line at the top-left corner of A2 must go on, and only one way is open.",
      set: [[121,1]] },
    // 29
    { hint: "Only one side of the top-left corner of D2 is open, so no line can pass it.",
      set: [[13,2]] },
    // 30
    { hint: "Only one side of the top-left corner of H2 is open, so no line can pass it.",
      set: [[117,2]] },
    // 31
    { hint: "Only one side of the top-left corner of C3 is open, so no line can pass it.",
      set: [[134,2]] },
    // 32
    { hint: "Only one side of the top-left corner of G3 is open, so no line can pass it.",
      set: [[25,2]] },
    // 33
    { hint: "Only one side of the top-left corner of H4 is open, so no line can pass it.",
      set: [[37,2]] },
    // 34
    { hint: "Only one side of the top-left corner of I4 is open, so no line can pass it.",
      set: [[140,2]] },
    // 35
    { hint: "Only one side of the top-left corner of I3 is open, so no line can pass it.",
      set: [[28,2]] },
    // 36
    { hint: "Only one side of the top-left corner of G5 is open, so no line can pass it.",
      set: [[160,2]] },
    // 37
    { hint: "The 1 at G5 needs 1 line, and only these sides are left.",
      set: [[56,1]] },
    // 38
    { hint: "Only one side of the top-left corner of A6 is open, so no line can pass it.",
      set: [[154,2]] },
    // 39
    { hint: "The line at the top-left corner of H6 must go on, and only one way is open.",
      set: [[172,1]] },
    // 40
    { hint: "Only one side of the top-left corner of B7 is open, so no line can pass it.",
      set: [[61,2]] },
    // 41
    { hint: "Only one side of the top-left corner of C7 is open, so no line can pass it.",
      set: [[167,2]] },
    // 42
    { hint: "Only one side of the top-left corner of D7 is open, so no line can pass it.",
      set: [[168,2]] },
    // 43
    { hint: "Only one side of the top-left corner of A8 is open, so no line can pass it.",
      set: [[187,2]] },
    // 44
    { hint: "Only one side of the top-left corner of C8 is open, so no line can pass it.",
      set: [[71,2]] },
    // 45
    { hint: "Only one side of the top-left corner of B8 is open, so no line can pass it.",
      set: [[188,2]] },
    // 46
    { hint: "Only one side of the top-left corner of E8 is open, so no line can pass it.",
      set: [[74,2]] },
    // 47
    { hint: "Only one side of the top-left corner of B9 is open, so no line can pass it.",
      set: [[80,2]] },
    // 48
    { hint: "Only one side of the top-left corner of A9 is open, so no line can pass it.",
      set: [[198,2]] },
    // 49
    { hint: "Only one side of the top-left corner of D9 is open, so no line can pass it.",
      set: [[201,2]] },
    // 50
    { hint: "Only one side of the top-left corner of D10 is open, so no line can pass it.",
      set: [[92,2]] },
    // 51
    { hint: "Only one side of the top-left corner of C10 is open, so no line can pass it.",
      set: [[211,2]] },
    // 52
    { hint: "Only one side of the bottom-left corner of B10 is open, so no line can pass it.",
      set: [[101,2]] },
    // 53
    { hint: "Only one side of the bottom-left corner of C10 is open, so no line can pass it.",
      set: [[102,2]] },
    // 54
    { hint: "Only one side of the bottom-left corner of E10 is open, so no line can pass it.",
      set: [[104,2]] },
    // 55
    { hint: "Suppose the top of I2 is a line.\nThen the left of I1 is a line, since the line at the top-left corner of I2 must go on, and only one way is open.\nNow the 1 at I1 can not get 1 line. So the top of I2 is a cross.",
      set: [[18,2]] },
    // 56
    { hint: "Only one side of the top-left corner of I2 is open, so no line can pass it.",
      set: [[118,2]] },
    // 57
    { hint: "Suppose the top of J4 is a line.\nThen the left of J3 is a line, since the line at the top-left corner of J4 must go on, and only one way is open.\nNow the 1 at J3 can not get 1 line. So the top of J4 is a cross.",
      set: [[39,2]] },
    // 58
    { hint: "Only one side of the top-left corner of J4 is open, so no line can pass it.",
      set: [[141,2]] },
    // 59
    { hint: "Suppose the top of J5 is a line.\nThen the top of J6, the left of J5 and the right of J5 are crosses, since the 1 at J5 already has 1 line.\nNow the line at the top-left corner of J5 has nowhere to go. So the top of J5 is a cross.",
      set: [[49,2]] },
    // 60
    { hint: "The 1 at J4 needs 1 line, and only these sides are left.",
      set: [[153,1]] },
    // 61
    { hint: "The line at the top-right corner of J4 must go on, and only one way is open.",
      set: [[142,1]] },
    // 62
    { hint: "The 1 at J3 already has 1 line.",
      set: [[29,2]] },
    // 63
    { hint: "Only one side of the top-left corner of J3 is open, so no line can pass it.",
      set: [[130,2]] },
    // 64
    { hint: "The line at the top-right corner of J3 must go on, and only one way is open.",
      set: [[131,1]] },
    // 65
    { hint: "Only one side of the top-left corner of J5 is open, so no line can pass it.",
      set: [[163,2]] },
    // 66
    { hint: "The line at the top-right corner of J5 must go on, and only one way is open.",
      set: [[164,1]] },
    // 67
    { hint: "The 1 at J5 already has 1 line.",
      set: [[59,2]] },
    // 68
    { hint: "The line at the top-right corner of J6 must go on, and only one way is open.",
      set: [[175,1]] },
    // 69
    { hint: "Suppose the top of B6 is a line.\nThen the top of B5, the left of B5 and the left of C5 are crosses, since the 1 at B5 already has 1 line.\nNow the line at the top-left corner of B6 has nowhere to go. So the top of B6 is a cross.",
      set: [[51,2]] },
    // 70
    { hint: "Only one side of the top-left corner of B6 is open, so no line can pass it.",
      set: [[155,2]] },
    // 71
    { hint: "Suppose the top of C6 is a line.\nThen the top of C5, the left of C5 and the left of D5 are crosses, since the 1 at C5 already has 1 line.\nNow the line at the top-left corner of C6 has nowhere to go. So the top of C6 is a cross.",
      set: [[52,2]] },
    // 72
    { hint: "Only one side of the top-left corner of C6 is open, so no line can pass it.",
      set: [[156,2]] },
    // 73
    { hint: "The 1 at B5 needs 1 line, and only these sides are left.",
      set: [[41,1]] },
    // 74
    { hint: "Suppose the top of E7 is a line.\nThen the top of E6, the left of E6 and the left of F6 are crosses, since the 1 at E6 already has 1 line.\nNow the line at the top-left corner of E7 has nowhere to go. So the top of E7 is a cross.",
      set: [[64,2]] },
    // 75
    { hint: "Only one side of the top-left corner of E7 is open, so no line can pass it.",
      set: [[169,2]] },
    // 76
    { hint: "Suppose the top of F7 is a line.\nThen the top of F6, the left of F6 and the left of G6 are crosses, since the 1 at F6 already has 1 line.\nNow the line at the top-left corner of G6 has nowhere to go. So the top of F7 is a cross.",
      set: [[65,2]] },
    // 77
    { hint: "Suppose the top of J8 is a line.\nThen the top of J7, the left of J7 and the right of J7 are crosses, since the 1 at J7 already has 1 line.\nNow the line at the top-right corner of J7 has nowhere to go. So the top of J8 is a cross.",
      set: [[79,2]] },
    // 78
    { hint: "Suppose the top of E9 is a line.\nThen the top of E10, the left of E9 and the left of F9 are crosses, since the 1 at E9 already has 1 line.\nNow the line at the top-left corner of E9 has nowhere to go. So the top of E9 is a cross.",
      set: [[84,2]] },
    // 79
    { hint: "Only one side of the top-left corner of E9 is open, so no line can pass it.",
      set: [[202,2]] },
    // 80
    { hint: "Only one side of the top-left corner of E10 is open, so no line can pass it.",
      set: [[94,2]] },
    // 81
    { hint: "The 1 at E9 needs 1 line, and only these sides are left.",
      set: [[203,1]] },
    // 82
    { hint: "Suppose the left of F3 is a line.\nThen the top of E4 is a line, since the line at the top-left corner of F4 must go on, and only one way is open.\nNow the 1 at E3 can not get 1 line. So the left of F3 is a cross.",
      set: [[137,2]] },
    // 83
    { hint: "Only one side of the top-left corner of F4 is open, so no line can pass it.",
      set: [[34,2]] },
    // 84
    { hint: "The 1 at E3 needs 1 line, and only these sides are left.",
      set: [[24,1]] },
    // 85
    { hint: "The line at the top-left corner of E3 must go on, and only one way is open.",
      set: [[125,1]] },
    // 86
    { hint: "The line at the top-left corner of F3 must go on, and only one way is open.",
      set: [[126,1]] },
    // 87
    { hint: "Only one side of the top-left corner of E4 is open, so no line can pass it.",
      set: [[147,2]] },
    // 88
    { hint: "A line here would close a small loop, but other lines are left.",
      set: [[14,2]] },
    // 89
    { hint: "The line at the top-left corner of E2 must go on, and only one way is open.",
      set: [[114,1]] },
    // 90
    { hint: "Two lines already meet at the top-left corner of E1.",
      set: [[4,2]] },
    // 91
    { hint: "The 2 at E1 needs 2 lines, and only these sides are left.",
      set: [[115,1]] },
    // 92
    { hint: "The line at the top-left corner of F1 must go on, and only one way is open.",
      set: [[5,1]] },
    // 93
    { hint: "Two lines already meet at the top-left corner of F2.",
      set: [[15,2]] },
    // 94
    { hint: "Only one side of the top-left corner of G2 is open, so no line can pass it.",
      set: [[116,2]] },
    // 95
    { hint: "The line at the top-left corner of G1 must go on, and only one way is open.",
      set: [[6,1]] },
    // 96
    { hint: "The line at the top-left corner of H1 must go on, and only one way is open.",
      set: [[7,1]] },
    // 97
    { hint: "The line at the top-left corner of I1 must go on, and only one way is open.",
      set: [[8,1]] },
    // 98
    { hint: "The 1 at I1 already has 1 line.",
      set: [[119,2]] },
    // 99
    { hint: "The line at the top-left corner of J1 must go on, and only one way is open.",
      set: [[9,1]] },
    // 100
    { hint: "The line at the top-right corner of J1 must go on, and only one way is open.",
      set: [[120,1]] },
    // 101
    { hint: "The 2 at J1 already has 2 lines.",
      set: [[19,2]] },
    // 102
    { hint: "Suppose the left of F6 is a line.\nThen the top of F6 and the left of G6 are crosses, since the 1 at F6 already has 1 line.\nNow the line at the top-left corner of G6 has nowhere to go. So the left of F6 is a cross.",
      set: [[170,2]] },
    // 103
    { hint: "The 1 at E6 needs 1 line, and only these sides are left.",
      set: [[54,1]] },
    // 104
    { hint: "Only one side of the top-left corner of F7 is open, so no line can pass it.",
      set: [[181,2]] },
    // 105
    { hint: "Suppose the top of E5 is a line.\nThen the left of F5 is a line, since the line at the top-left corner of F5 must go on, and only one way is open.\nNow the 2 at E5 can not get 2 lines. So the top of E5 is a cross.",
      set: [[44,2]] },
    // 106
    { hint: "Only one side of the top-left corner of F5 is open, so no line can pass it.",
      set: [[159,2]] },
    // 107
    { hint: "The 2 at E5 needs 2 lines, and only these sides are left.",
      set: [[158,1]] },
    // 108
    { hint: "The line at the top-left corner of E5 must go on, and only one way is open.",
      set: [[43,1]] },
    // 109
    { hint: "Two lines already meet at the top-left corner of E6.",
      set: [[53,2]] },
    // 110
    { hint: "Only one side of the top-left corner of D6 is open, so no line can pass it.",
      set: [[157,2]] },
    // 111
    { hint: "The 1 at C5 needs 1 line, and only these sides are left.",
      set: [[42,1]] },
    // 112
    { hint: "Two lines already meet at the top-left corner of C5.",
      set: [[145,2]] },
    // 113
    { hint: "Two lines already meet at the top-left corner of D5.",
      set: [[146,2]] },
    // 114
    { hint: "Only one side of the top-left corner of D4 is open, so no line can pass it.",
      set: [[32,2]] },
    // 115
    { hint: "Only one side of the top-left corner of C4 is open, so no line can pass it.",
      set: [[31,2]] },
    // 116
    { hint: "The 1 at B3 needs 1 line, and only these sides are left.",
      set: [[133,1]] },
    // 117
    { hint: "The 2 at B4 needs 2 lines, and only these sides are left.",
      set: [[144,1]] },
    // 118
    { hint: "The line at the top-left corner of B3 must go on, and only one way is open.",
      set: [[20,1]] },
    // 119
    { hint: "Two lines already meet at the top-left corner of A3.",
      set: [[132,2]] },
    // 120
    { hint: "Two lines already meet at the top-left corner of B4.",
      set: [[30,2]] },
    // 121
    { hint: "Only one side of the top-left corner of A4 is open, so no line can pass it.",
      set: [[143,2]] },
    // 122
    { hint: "Only one side of the top-left corner of A5 is open, so no line can pass it.",
      set: [[40,2]] },
    // 123
    { hint: "The line at the top-left corner of F6 must go on, and only one way is open.",
      set: [[55,1]] },
    // 124
    { hint: "The 1 at F6 already has 1 line.",
      set: [[171,2]] },
    // 125
    { hint: "Suppose the top of G7 is a line.\nThen the top of G8, the left of G7 and the left of H7 are crosses, since the 1 at G7 already has 1 line.\nNow the line at the top-left corner of G7 has nowhere to go. So the top of G7 is a cross.",
      set: [[66,2]] },
    // 126
    { hint: "Only one side of the top-left corner of G7 is open, so no line can pass it.",
      set: [[182,2]] },
    // 127
    { hint: "The 1 at F7 needs 1 line, and only these sides are left.",
      set: [[75,1]] },
    // 128
    { hint: "The line at the top-left corner of F8 must go on, and only one way is open.",
      set: [[192,1]] },
    // 129
    { hint: "The 2 at F8 already has 2 lines.",
      set: [[85,2],[193,2]] },
    // 130
    { hint: "The line at the top-left corner of G8 must go on, and only one way is open.",
      set: [[76,1]] },
    // 131
    { hint: "The 1 at G7 already has 1 line.",
      set: [[183,2]] },
    // 132
    { hint: "The line at the top-left corner of H7 must go on, and only one way is open.",
      set: [[67,1]] },
    // 133
    { hint: "Suppose the left of J7 is a line.\nThen the top of J7 and the right of J7 are crosses, since the 1 at J7 already has 1 line.\nNow the line at the top-right corner of J7 has nowhere to go. So the left of J7 is a cross.",
      set: [[185,2]] },
    // 134
    { hint: "Suppose the top of I8 is a cross.\nThen the top of I7 and the left of I7 are lines, since the 2 at I7 needs 2 lines, and only these sides are left.\nNow three lines meet at the top-left corner of I7. So the top of I8 is a line.",
      set: [[78,1]] },
    // 135
    { hint: "The line at the top-left corner of J8 must go on, and only one way is open.",
      set: [[196,1]] },
    // 136
    { hint: "Suppose the left of I8 is a line.\nThen the top of H8 and the left of I7 are crosses, since two lines already meet at the top-left corner of I8.\nNow the 2 at H7 can not get 2 lines. So the left of I8 is a cross.",
      set: [[195,2]] },
    // 137
    { hint: "The 3 at I8 needs 3 lines, and only these sides are left.",
      set: [[88,1]] },
    // 138
    { hint: "The 1 at I9 already has 1 line.",
      set: [[98,2],[206,2],[207,2]] },
    // 139
    { hint: "The line at the top-left corner of I9 must go on, and only one way is open.",
      set: [[87,1]] },
    // 140
    { hint: "The 1 at H9 already has 1 line.",
      set: [[97,2],[205,2]] },
    // 141
    { hint: "Two lines already meet at the top-left corner of J9.",
      set: [[89,2]] },
    // 142
    { hint: "Only one side of the top-left corner of I10 is open, so no line can pass it.",
      set: [[217,2]] },
    // 143
    { hint: "Suppose the top of G10 is a line.\nThen the bottom of G10, the left of G10 and the left of H10 are crosses, since the 1 at G10 already has 1 line.\nNow the line at the top-left corner of H10 has nowhere to go. So the top of G10 is a cross.",
      set: [[96,2]] },
    // 144
    { hint: "Only one side of the top-left corner of H10 is open, so no line can pass it.",
      set: [[216,2]] },
    // 145
    { hint: "The 1 at H10 needs 1 line, and only these sides are left.",
      set: [[107,1]] },
    // 146
    { hint: "The line at the bottom-left corner of H10 must go on, and only one way is open.",
      set: [[106,1]] },
    // 147
    { hint: "The 1 at G10 already has 1 line.",
      set: [[215,2]] },
    // 148
    { hint: "The line at the bottom-left corner of G10 must go on, and only one way is open.",
      set: [[105,1]] },
    // 149
    { hint: "The line at the bottom-left corner of F10 must go on, and only one way is open.",
      set: [[214,1]] },
    // 150
    { hint: "Two lines already meet at the top-left corner of F10.",
      set: [[95,2]] },
    // 151
    { hint: "Only one side of the top-left corner of G10 is open, so no line can pass it.",
      set: [[204,2]] },
    // 152
    { hint: "Only one side of the top-left corner of G9 is open, so no line can pass it.",
      set: [[86,2]] },
    // 153
    { hint: "The line at the top-left corner of H9 must go on, and only one way is open.",
      set: [[194,1]] },
    // 154
    { hint: "Two lines already meet at the top-left corner of H8.",
      set: [[77,2]] },
    // 155
    { hint: "The 2 at H7 needs 2 lines, and only these sides are left.",
      set: [[184,1]] },
    // 156
    { hint: "The 2 at I7 already has 2 lines.",
      set: [[68,2]] },
    // 157
    { hint: "Two lines already meet at the top-left corner of I7.",
      set: [[173,2]] },
    // 158
    { hint: "Only one side of the top-left corner of I6 is open, so no line can pass it.",
      set: [[58,2]] },
    // 159
    { hint: "Only one side of the top-left corner of J6 is open, so no line can pass it.",
      set: [[174,2]] },
    // 160
    { hint: "Only one side of the top-left corner of J7 is open, so no line can pass it.",
      set: [[69,2]] },
    // 161
    { hint: "The 1 at J7 needs 1 line, and only these sides are left.",
      set: [[186,1]] },
    // 162
    { hint: "The line at the top-right corner of J8 must go on, and only one way is open.",
      set: [[197,1]] },
    // 163
    { hint: "The line at the top-right corner of J9 must go on, and only one way is open.",
      set: [[208,1]] },
    // 164
    { hint: "The 1 at J9 already has 1 line.",
      set: [[99,2]] },
    // 165
    { hint: "Only one side of the top-left corner of J10 is open, so no line can pass it.",
      set: [[218,2]] },
    // 166
    { hint: "The 2 at J10 needs 2 lines, and only these sides are left.",
      set: [[109,1],[219,1]] },
    // 167
    { hint: "The line at the bottom-left corner of I10 must go on, and only one way is open.",
      set: [[108,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
