// Slitherlink, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('slitherlink', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoic2xpdGhlcmxpbmsiLCJkIjp7InIiOjksImMiOjksImciOiIxLjMyMTIyLjAzLjIuMS4uLjAxMTIzLjEuLi4uLjAxMS4uMDAzLi4xLi4uLi4zLjAwLjMuLi4yLjEwMS4uLi4uMS4uMS4wLi4yMTExLi4xMDAiLCJzIjoiMDAxMTExMDAwMTAxMTAwMTAwMDExMDAwMTAwMDAwMTAwMDAwMTAwMDExMDAwMTAwMDExMDAwMTEwMDAxMDAwMTEwMDAwMDAwMDAwMDAxMDAwMTExMTExMDAwMDAxMDAwMTAwMDExMDAxMDAxMDAxMDAxMTAxMDAwMTAwMDAwMTAwMDAxMDAxMDAwMDAxMDAwMDAxMDAwMDAxMDAxMDAwMDEwMDAwMTAwMDAxMDAwMDAxMDAwIn19',
  steps: [
    // 1
    { hint: "The 0 at I1 already has 0 lines.",
      set: [[8,2],[17,2],[98,2],[99,2]] },
    // 2
    { hint: "The 0 at I2 already has 0 lines.",
      set: [[26,2],[108,2],[109,2]] },
    // 3
    { hint: "The 0 at C4 already has 0 lines.",
      set: [[29,2],[38,2],[122,2],[123,2]] },
    // 4
    { hint: "The 0 at H4 already has 0 lines.",
      set: [[34,2],[43,2],[127,2],[128,2]] },
    // 5
    { hint: "The 0 at I4 already has 0 lines.",
      set: [[35,2],[44,2],[129,2]] },
    // 6
    { hint: "The 0 at C6 already has 0 lines.",
      set: [[47,2],[56,2],[142,2],[143,2]] },
    // 7
    { hint: "The 0 at D6 already has 0 lines.",
      set: [[48,2],[57,2],[144,2]] },
    // 8
    { hint: "The 0 at D7 already has 0 lines.",
      set: [[66,2],[153,2],[154,2]] },
    // 9
    { hint: "The 0 at G8 already has 0 lines.",
      set: [[69,2],[78,2],[166,2],[167,2]] },
    // 10
    { hint: "The 0 at H9 already has 0 lines.",
      set: [[79,2],[88,2],[177,2],[178,2]] },
    // 11
    { hint: "The 0 at I9 already has 0 lines.",
      set: [[80,2],[89,2],[179,2]] },
    // 12
    { hint: "Only one side of the top-left corner of I1 is open, so no line can pass it.",
      set: [[7,2]] },
    // 13
    { hint: "Only one side of the top-left corner of I2 is open, so no line can pass it.",
      set: [[16,2]] },
    // 14
    { hint: "Only one side of the top-right corner of I3 is open, so no line can pass it.",
      set: [[119,2]] },
    // 15
    { hint: "Only one side of the top-left corner of I4 is open, so no line can pass it.",
      set: [[118,2]] },
    // 16
    { hint: "Only one side of the top-left corner of I3 is open, so no line can pass it.",
      set: [[25,2]] },
    // 17
    { hint: "Only one side of the top-left corner of I5 is open, so no line can pass it.",
      set: [[138,2]] },
    // 18
    { hint: "Only one side of the top-right corner of I5 is open, so no line can pass it.",
      set: [[139,2]] },
    // 19
    { hint: "Only one side of the top-left corner of D6 is open, so no line can pass it.",
      set: [[133,2]] },
    // 20
    { hint: "Only one side of the top-left corner of D5 is open, so no line can pass it.",
      set: [[39,2]] },
    // 21
    { hint: "The 1 at D5 needs 1 line, and only these sides are left.",
      set: [[134,1]] },
    // 22
    { hint: "The line at the top-left corner of E6 must go on, and only one way is open.",
      set: [[49,1]] },
    // 23
    { hint: "Only one side of the top-left corner of E7 is open, so no line can pass it.",
      set: [[58,2]] },
    // 24
    { hint: "Only one side of the top-left corner of I9 is open, so no line can pass it.",
      set: [[168,2]] },
    // 25
    { hint: "Only one side of the top-right corner of I9 is open, so no line can pass it.",
      set: [[169,2]] },
    // 26
    { hint: "Only one side of the bottom-left corner of H9 is open, so no line can pass it.",
      set: [[87,2]] },
    // 27
    { hint: "The 1 at G9 needs 1 line, and only these sides are left.",
      set: [[176,1]] },
    // 28
    { hint: "The line at the top-left corner of G9 must go on, and only one way is open.",
      set: [[77,1]] },
    // 29
    { hint: "The line at the bottom-left corner of G9 must go on, and only one way is open.",
      set: [[86,1]] },
    // 30
    { hint: "A line here would close a small loop, but other lines are left.",
      set: [[175,2]] },
    // 31
    { hint: "The line at the bottom-left corner of F9 must go on, and only one way is open.",
      set: [[85,1]] },
    // 32
    { hint: "Suppose the left of F5 is a line.\nThen the top of F6 and the left of F6 are crosses, since two lines already meet at the top-left corner of F6.\nNow the 3 at F6 can not get 3 lines.\nThat is not possible, so the left of F5 must be a cross.",
      set: [[135,2]] },
    // 33
    { hint: "Suppose the top of F7 is a cross.\nThen the top of F6, the left of F6 and the left of G6 are lines, since the 3 at F6 needs 3 lines, and only these sides are left.\nNow three lines meet at the top-left corner of F6.\nThat is not possible, so the top of F7 must be a line.",
      set: [[59,1]] },
    // 34
    { hint: "Suppose the left of G6 is a cross.\nThen the top of F6 and the left of F6 are lines, since the 3 at F6 needs 3 lines, and only these sides are left.\nNow three lines meet at the top-left corner of F6.\nThat is not possible, so the left of G6 must be a line.",
      set: [[146,1]] },
    // 35
    { hint: "Two lines already meet at the top-left corner of G7.",
      set: [[60,2],[156,2]] },
    // 36
    { hint: "Only one side of the top-left corner of G8 is open, so no line can pass it.",
      set: [[68,2]] },
    // 37
    { hint: "Suppose the left of C3 is a line.\nThen the top of B3, the top of B4 and the left of B3 are crosses, since the 1 at B3 already has 1 line.\nNow the line at the top-left corner of C4 has nowhere to go.\nThat is not possible, so the left of C3 must be a cross.",
      set: [[112,2]] },
    // 38
    { hint: "The 2 at C3 needs 2 lines, and only these sides are left.",
      set: [[20,1],[113,1]] },
    // 39
    { hint: "Two lines already meet at the top-left corner of D3.",
      set: [[21,2],[103,2]] },
    // 40
    { hint: "The 3 at D3 needs 3 lines, and only these sides are left.",
      set: [[30,1],[114,1]] },
    // 41
    { hint: "The 1 at D4 already has 1 line.",
      set: [[124,2]] },
    // 42
    { hint: "Only one side of the top-left corner of C4 is open, so no line can pass it.",
      set: [[28,2]] },
    // 43
    { hint: "Two lines already meet at the top-left corner of E4.",
      set: [[31,2]] },
    // 44
    { hint: "The line at the top-left corner of E5 must go on, and only one way is open.",
      set: [[40,1]] },
    // 45
    { hint: "The 1 at E4 already has 1 line.",
      set: [[125,2]] },
    // 46
    { hint: "The line at the top-left corner of F5 must go on, and only one way is open.",
      set: [[41,1]] },
    // 47
    { hint: "Suppose the top of F4 is a line.\nThen the top of F3, the left of F3 and the left of G3 are crosses, since the 1 at F3 already has 1 line.\nNow the line at the top-left corner of F4 has nowhere to go.\nThat is not possible, so the top of F4 must be a cross.",
      set: [[32,2]] },
    // 48
    { hint: "Only one side of the top-left corner of F4 is open, so no line can pass it.",
      set: [[115,2]] },
    // 49
    { hint: "Suppose the left of F2 is a line.\nThen the top of E2, the top of E3 and the left of E2 are crosses, since the 1 at E2 already has 1 line.\nNow the line at the top-left corner of E3 has nowhere to go.\nThat is not possible, so the left of F2 must be a cross.",
      set: [[105,2]] },
    // 50
    { hint: "Suppose the top of D9 is a line.\nThen the bottom of D9, the left of D9 and the left of E9 are crosses, since the 1 at D9 already has 1 line.\nThen the bottom of C9 is a cross, since only one side of the bottom-left corner of D9 is open, so no line can pass it.\nNow the line at the bottom-left corner of E9 has nowhere to go.\nThat is not possible, so the top of D9 must be a cross.",
      set: [[75,2]] },
    // 51
    { hint: "Suppose the top of E8 is a line.\nThen the left of F7 is a cross, since the 1 at E7 already has 1 line.\nThen the top of E9, the left of E8 and the left of F8 are crosses, since the 1 at E8 already has 1 line.\nThen the left of F6 is a line, since the line at the top-left corner of F7 must go on, and only one way is open.\nThen the top of F6 is a cross, since the 3 at F6 already has 3 lines.\nNow the line at the top-left corner of E8 has nowhere to go.\nThat is not possible, so the top of E8 must be a cross.",
      set: [[67,2]] },
    // 52
    { hint: "The 1 at E7 needs 1 line, and only these sides are left.",
      set: [[155,1]] },
    // 53
    { hint: "Two lines already meet at the top-left corner of F7.",
      set: [[145,2]] },
    // 54
    { hint: "The 3 at F6 needs 3 lines, and only these sides are left.",
      set: [[50,1]] },
    // 55
    { hint: "Two lines already meet at the top-left corner of G6.",
      set: [[51,2],[136,2]] },
    // 56
    { hint: "Only one side of the top-left corner of E8 is open, so no line can pass it.",
      set: [[164,2]] },
    // 57
    { hint: "The line at the top-left corner of F8 must go on, and only one way is open.",
      set: [[165,1]] },
    // 58
    { hint: "The 1 at E8 already has 1 line.",
      set: [[76,2]] },
    // 59
    { hint: "Only one side of the top-left corner of E9 is open, so no line can pass it.",
      set: [[174,2]] },
    // 60
    { hint: "The line at the bottom-left corner of E9 must go on, and only one way is open.",
      set: [[84,1]] },
    // 61
    { hint: "The 1 at D9 already has 1 line.",
      set: [[173,2]] },
    // 62
    { hint: "The line at the bottom-left corner of D9 must go on, and only one way is open.",
      set: [[83,1]] },
    // 63
    { hint: "The 1 at C9 already has 1 line.",
      set: [[74,2],[172,2]] },
    // 64
    { hint: "Only one side of the top-left corner of D9 is open, so no line can pass it.",
      set: [[163,2]] },
    // 65
    { hint: "Only one side of the top-left corner of D8 is open, so no line can pass it.",
      set: [[65,2]] },
    // 66
    { hint: "The 1 at C7 needs 1 line, and only these sides are left.",
      set: [[152,1]] },
    // 67
    { hint: "The line at the top-left corner of C7 must go on, and only one way is open.",
      set: [[55,1]] },
    // 68
    { hint: "The line at the bottom-left corner of C9 must go on, and only one way is open.",
      set: [[82,1]] },
    // 69
    { hint: "The 1 at B9 already has 1 line.",
      set: [[73,2],[171,2]] },
    // 70
    { hint: "Only one side of the top-left corner of C9 is open, so no line can pass it.",
      set: [[162,2]] },
    // 71
    { hint: "The line at the top-left corner of C8 must go on, and only one way is open.",
      set: [[64,1]] },
    // 72
    { hint: "The 1 at B8 already has 1 line.",
      set: [[161,2]] },
    // 73
    { hint: "Only one side of the top-left corner of B9 is open, so no line can pass it.",
      set: [[72,2]] },
    // 74
    { hint: "The 2 at A9 needs 2 lines, and only these sides are left.",
      set: [[81,1],[170,1]] },
    // 75
    { hint: "The line at the top-left corner of A9 must go on, and only one way is open.",
      set: [[160,1]] },
    // 76
    { hint: "A line here would close a small loop, but other lines are left.",
      set: [[151,2]] },
    // 77
    { hint: "The line at the top-left corner of B8 must go on, and only one way is open.",
      set: [[63,1]] },
    // 78
    { hint: "Two lines already meet at the top-left corner of A8.",
      set: [[150,2]] },
    // 79
    { hint: "The 2 at A7 needs 2 lines, and only these sides are left.",
      set: [[54,1]] },
    // 80
    { hint: "The line at the top-left corner of A7 must go on, and only one way is open.",
      set: [[140,1]] },
    // 81
    { hint: "Two lines already meet at the top-left corner of B7.",
      set: [[141,2]] },
    // 82
    { hint: "The 3 at A6 needs 3 lines, and only these sides are left.",
      set: [[45,1]] },
    // 83
    { hint: "Two lines already meet at the top-left corner of A6.",
      set: [[130,2]] },
    // 84
    { hint: "The 3 at A5 needs 3 lines, and only these sides are left.",
      set: [[36,1],[131,1]] },
    // 85
    { hint: "The line at the top-left corner of A5 must go on, and only one way is open.",
      set: [[120,1]] },
    // 86
    { hint: "Two lines already meet at the top-left corner of B5.",
      set: [[37,2],[121,2]] },
    // 87
    { hint: "Only one side of the top-left corner of C5 is open, so no line can pass it.",
      set: [[132,2]] },
    // 88
    { hint: "Two lines already meet at the top-left corner of B6.",
      set: [[46,2]] },
    // 89
    { hint: "Suppose the left of A3 is a cross.\n(2 steps before)\nThen the top of B3 is a line, since the 1 at B3 needs 1 line, and only these sides are left.\nThen the top of A2, the left of A2 and the left of B2 are lines, since the 3 at A2 needs 3 lines, and only these sides are left.\nThen the top of A1, the left of A1 and the left of B1 are crosses, since the 1 at A1 already has 1 line.\nThen the top of B1 is a cross, since only one side of the top-left corner of B1 is open, so no line can pass it.\nThen the top of B2 is a cross, since two lines already meet at the top-left corner of B2.\nNow the line at the top-left corner of A3 has nowhere to go.\nThat is not possible, so the left of A3 must be a line.",
      set: [[110,1]] },
    // 90
    { hint: "The 1 at A3 already has 1 line.",
      set: [[18,2],[27,2],[111,2]] },
    // 91
    { hint: "The 3 at A2 needs 3 lines, and only these sides are left.",
      set: [[9,1],[100,1],[101,1]] },
    // 92
    { hint: "The 1 at A1 already has 1 line.",
      set: [[0,2],[90,2],[91,2]] },
    // 93
    { hint: "The 1 at B3 needs 1 line, and only these sides are left.",
      set: [[19,1]] },
    // 94
    { hint: "Only one side of the top-left corner of B1 is open, so no line can pass it.",
      set: [[1,2]] },
    // 95
    { hint: "Two lines already meet at the top-left corner of B2.",
      set: [[10,2]] },
    // 96
    { hint: "Two lines already meet at the top-left corner of C3.",
      set: [[102,2]] },
    // 97
    { hint: "The 2 at C2 needs 2 lines, and only these sides are left.",
      set: [[11,1]] },
    // 98
    { hint: "The line at the top-left corner of C2 must go on, and only one way is open.",
      set: [[92,1]] },
    // 99
    { hint: "The line at the top-left corner of C1 must go on, and only one way is open.",
      set: [[2,1]] },
    // 100
    { hint: "The 3 at C1 already has 3 lines.",
      set: [[93,2]] },
    // 101
    { hint: "The line at the top-left corner of D1 must go on, and only one way is open.",
      set: [[3,1]] },
    // 102
    { hint: "The line at the top-left corner of D2 must go on, and only one way is open.",
      set: [[12,1]] },
    // 103
    { hint: "The 2 at D1 already has 2 lines.",
      set: [[94,2]] },
    // 104
    { hint: "The line at the top-left corner of E1 must go on, and only one way is open.",
      set: [[4,1]] },
    // 105
    { hint: "The 1 at E1 already has 1 line.",
      set: [[13,2],[95,2]] },
    // 106
    { hint: "The line at the top-left corner of F1 must go on, and only one way is open.",
      set: [[5,1]] },
    // 107
    { hint: "The line at the top-left corner of E2 must go on, and only one way is open.",
      set: [[104,1]] },
    // 108
    { hint: "The 1 at E2 already has 1 line.",
      set: [[22,2]] },
    // 109
    { hint: "Only one side of the top-left corner of F2 is open, so no line can pass it.",
      set: [[14,2]] },
    // 110
    { hint: "The 2 at F1 needs 2 lines, and only these sides are left.",
      set: [[96,1]] },
    // 111
    { hint: "Two lines already meet at the top-left corner of G1.",
      set: [[6,2]] },
    // 112
    { hint: "Only one side of the top-left corner of H1 is open, so no line can pass it.",
      set: [[97,2]] },
    // 113
    { hint: "The 2 at G1 needs 2 lines, and only these sides are left.",
      set: [[15,1]] },
    // 114
    { hint: "Two lines already meet at the top-left corner of G2.",
      set: [[106,2]] },
    // 115
    { hint: "The line at the top-left corner of H2 must go on, and only one way is open.",
      set: [[107,1]] },
    // 116
    { hint: "Only one side of the top-left corner of F3 is open, so no line can pass it.",
      set: [[23,2]] },
    // 117
    { hint: "The 1 at F3 needs 1 line, and only these sides are left.",
      set: [[116,1]] },
    // 118
    { hint: "The line at the top-left corner of G3 must go on, and only one way is open.",
      set: [[24,1]] },
    // 119
    { hint: "Two lines already meet at the top-left corner of H3.",
      set: [[117,2]] },
    // 120
    { hint: "Only one side of the top-left corner of H4 is open, so no line can pass it.",
      set: [[33,2]] },
    // 121
    { hint: "The line at the top-left corner of G4 must go on, and only one way is open.",
      set: [[126,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
