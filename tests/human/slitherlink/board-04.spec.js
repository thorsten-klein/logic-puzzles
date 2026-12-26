// Slitherlink, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('slitherlink', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoic2xpdGhlcmxpbmsiLCJkIjp7InIiOjksImMiOjksImciOiIuMTEuMS4uLi4xLi4uMC4wLjMxLi4wLi4uLi4uMC4uMC4uMi4uLjMxLi4uMDEyMi4uLjEwMC4xLi4xMC4uMC4uMC4uLi4uMC4uMC4wLi4uLjAiLCJzIjoiMTExMTExMTExMDAwMDAwMDAxMDAwMDAwMDAxMDAwMDAwMTEwMDAxMDAwMDAxMDAwMDExMDAwMTEwMTAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMTAwMDAwMDAwMTEwMDAwMDAwMTAxMDAwMDAwMDAxMTAwMDAwMTAxMTEwMTEwMDEwMDAxMDExMTAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "The 0 at E2 already has 0 lines.",
      set: [[13,2],[22,2],[104,2],[105,2]] },
    // 2
    { hint: "The 0 at G2 already has 0 lines.",
      set: [[15,2],[24,2],[106,2],[107,2]] },
    // 3
    { hint: "The 0 at D3 already has 0 lines.",
      set: [[21,2],[30,2],[113,2],[114,2]] },
    // 4
    { hint: "The 0 at B4 already has 0 lines.",
      set: [[28,2],[37,2],[121,2],[122,2]] },
    // 5
    { hint: "The 0 at E4 already has 0 lines.",
      set: [[31,2],[40,2],[124,2],[125,2]] },
    // 6
    { hint: "The 0 at H5 already has 0 lines.",
      set: [[43,2],[52,2],[137,2],[138,2]] },
    // 7
    { hint: "The 0 at G6 already has 0 lines.",
      set: [[51,2],[60,2],[146,2],[147,2]] },
    // 8
    { hint: "The 0 at H6 already has 0 lines.",
      set: [[61,2],[148,2]] },
    // 9
    { hint: "The 0 at E7 already has 0 lines.",
      set: [[58,2],[67,2],[154,2],[155,2]] },
    // 10
    { hint: "The 0 at H7 already has 0 lines.",
      set: [[70,2],[157,2],[158,2]] },
    // 11
    { hint: "The 0 at B8 already has 0 lines.",
      set: [[64,2],[73,2],[161,2],[162,2]] },
    // 12
    { hint: "The 0 at H8 already has 0 lines.",
      set: [[79,2],[167,2],[168,2]] },
    // 13
    { hint: "The 0 at B9 already has 0 lines.",
      set: [[82,2],[171,2],[172,2]] },
    // 14
    { hint: "The 0 at D9 already has 0 lines.",
      set: [[75,2],[84,2],[173,2],[174,2]] },
    // 15
    { hint: "The 0 at I9 already has 0 lines.",
      set: [[80,2],[89,2],[178,2],[179,2]] },
    // 16
    { hint: "Only one side of the top-left corner of I6 is open, so no line can pass it.",
      set: [[53,2]] },
    // 17
    { hint: "Only one side of the top-left corner of I7 is open, so no line can pass it.",
      set: [[62,2]] },
    // 18
    { hint: "Only one side of the top-left corner of H8 is open, so no line can pass it.",
      set: [[69,2]] },
    // 19
    { hint: "Only one side of the top-left corner of I8 is open, so no line can pass it.",
      set: [[71,2]] },
    // 20
    { hint: "Only one side of the top-left corner of B9 is open, so no line can pass it.",
      set: [[72,2]] },
    // 21
    { hint: "Only one side of the top-left corner of C9 is open, so no line can pass it.",
      set: [[74,2]] },
    // 22
    { hint: "Only one side of the top-left corner of D9 is open, so no line can pass it.",
      set: [[163,2]] },
    // 23
    { hint: "Only one side of the top-right corner of I9 is open, so no line can pass it.",
      set: [[169,2]] },
    // 24
    { hint: "Only one side of the top-right corner of I8 is open, so no line can pass it.",
      set: [[159,2]] },
    // 25
    { hint: "Only one side of the top-right corner of I7 is open, so no line can pass it.",
      set: [[149,2]] },
    // 26
    { hint: "Only one side of the top-right corner of I6 is open, so no line can pass it.",
      set: [[139,2]] },
    // 27
    { hint: "The 1 at I5 needs 1 line, and only these sides are left.",
      set: [[44,1]] },
    // 28
    { hint: "The line at the top-left corner of I5 must go on, and only one way is open.",
      set: [[128,1]] },
    // 29
    { hint: "The line at the top-right corner of I5 must go on, and only one way is open.",
      set: [[129,1]] },
    // 30
    { hint: "Only one side of the bottom-left corner of B9 is open, so no line can pass it.",
      set: [[81,2]] },
    // 31
    { hint: "Only one side of the bottom-left corner of A9 is open, so no line can pass it.",
      set: [[170,2]] },
    // 32
    { hint: "Only one side of the top-left corner of A9 is open, so no line can pass it.",
      set: [[160,2]] },
    // 33
    { hint: "Only one side of the bottom-left corner of C9 is open, so no line can pass it.",
      set: [[83,2]] },
    // 34
    { hint: "Only one side of the bottom-left corner of E9 is open, so no line can pass it.",
      set: [[85,2]] },
    // 35
    { hint: "Only one side of the bottom-left corner of I9 is open, so no line can pass it.",
      set: [[88,2]] },
    // 36
    { hint: "Suppose the top of A4 is a line.\nThen the left of B3 is a line, since the line at the top-left corner of B4 must go on, and only one way is open.\nNow the 1 at A3 can not get 1 line. So the top of A4 is a cross.",
      set: [[27,2]] },
    // 37
    { hint: "Only one side of the top-left corner of B4 is open, so no line can pass it.",
      set: [[111,2]] },
    // 38
    { hint: "Suppose the top of C5 is a cross.\nThen the top of C6, the left of C5 and the left of D5 are lines, since the 3 at C5 needs 3 lines, and only these sides are left.\nNow the line at the top-left corner of C5 has nowhere to go. So the top of C5 is a line.",
      set: [[38,1]] },
    // 39
    { hint: "The line at the top-left corner of C5 must go on, and only one way is open.",
      set: [[132,1]] },
    // 40
    { hint: "A line here would close a small loop, but other lines are left.",
      set: [[35,2]] },
    // 41
    { hint: "The line at the top-right corner of I4 must go on, and only one way is open.",
      set: [[119,1]] },
    // 42
    { hint: "Suppose the top of I2 is a cross.\nThen the top of I3, the left of I2 and the right of I2 are lines, since the 3 at I2 needs 3 lines, and only these sides are left.\nNow the lines can no longer form one loop. So the top of I2 is a line.",
      set: [[17,1]] },
    // 43
    { hint: "Suppose the top of F7 is a line.\nThen the left of F6 is a line, since the line at the top-left corner of F7 must go on, and only one way is open.\nNow the 1 at F6 can not get 1 line. So the top of F7 is a cross.",
      set: [[59,2]] },
    // 44
    { hint: "Only one side of the top-left corner of F7 is open, so no line can pass it.",
      set: [[145,2]] },
    // 45
    { hint: "The 1 at F6 needs 1 line, and only these sides are left.",
      set: [[50,1]] },
    // 46
    { hint: "The line at the top-left corner of G6 must go on, and only one way is open.",
      set: [[136,1]] },
    // 47
    { hint: "Only one side of the top-left corner of G7 is open, so no line can pass it.",
      set: [[156,2]] },
    // 48
    { hint: "Suppose the top of F5 is a line.\nThen the left of F5 is a line, since the line at the top-left corner of F5 must go on, and only one way is open.\nNow the lines can no longer form one loop. So the top of F5 is a cross.",
      set: [[41,2]] },
    // 49
    { hint: "Only one side of the top-left corner of F5 is open, so no line can pass it.",
      set: [[135,2]] },
    // 50
    { hint: "The line at the top-left corner of F6 must go on, and only one way is open.",
      set: [[49,1]] },
    // 51
    { hint: "Suppose the top of A8 is a line.\nThen the left of A7 is a line, since the line at the top-left corner of A8 must go on, and only one way is open.\nNow the 1 at A7 can not get 1 line. So the top of A8 is a cross.",
      set: [[63,2]] },
    // 52
    { hint: "Only one side of the top-left corner of A8 is open, so no line can pass it.",
      set: [[150,2]] },
    // 53
    { hint: "Only one side of the top-left corner of B8 is open, so no line can pass it.",
      set: [[151,2]] },
    // 54
    { hint: "The 1 at A7 needs 1 line, and only these sides are left.",
      set: [[54,1]] },
    // 55
    { hint: "The line at the top-left corner of A7 must go on, and only one way is open.",
      set: [[140,1]] },
    // 56
    { hint: "The 2 at A6 already has 2 lines.",
      set: [[45,2],[141,2]] },
    // 57
    { hint: "The line at the top-left corner of A6 must go on, and only one way is open.",
      set: [[130,1]] },
    // 58
    { hint: "The line at the top-left corner of B7 must go on, and only one way is open.",
      set: [[55,1]] },
    // 59
    { hint: "Suppose the top of C6 is a line.\nThen the top of B6 and the left of C6 are crosses, since two lines already meet at the top-left corner of C6.\nNow the 2 at B6 can not get 2 lines. So the top of C6 is a cross.",
      set: [[47,2]] },
    // 60
    { hint: "The 3 at C5 needs 3 lines, and only these sides are left.",
      set: [[133,1]] },
    // 61
    { hint: "The 1 at D5 already has 1 line.",
      set: [[39,2],[48,2],[134,2]] },
    // 62
    { hint: "Two lines already meet at the top-left corner of D5.",
      set: [[123,2]] },
    // 63
    { hint: "Only one side of the top-left corner of D4 is open, so no line can pass it.",
      set: [[29,2]] },
    // 64
    { hint: "Only one side of the top-left corner of C4 is open, so no line can pass it.",
      set: [[112,2]] },
    // 65
    { hint: "The line at the top-left corner of D6 must go on, and only one way is open.",
      set: [[143,1]] },
    // 66
    { hint: "The line at the top-left corner of E6 must go on, and only one way is open.",
      set: [[144,1]] },
    // 67
    { hint: "The line at the top-left corner of E7 must go on, and only one way is open.",
      set: [[57,1]] },
    // 68
    { hint: "The 1 at D7 already has 1 line.",
      set: [[66,2],[153,2]] },
    // 69
    { hint: "Two lines already meet at the top-left corner of D7.",
      set: [[56,2]] },
    // 70
    { hint: "Only one side of the top-left corner of D8 is open, so no line can pass it.",
      set: [[65,2]] },
    // 71
    { hint: "Only one side of the top-left corner of C8 is open, so no line can pass it.",
      set: [[152,2]] },
    // 72
    { hint: "The line at the top-left corner of C7 must go on, and only one way is open.",
      set: [[142,1]] },
    // 73
    { hint: "The 2 at B6 already has 2 lines.",
      set: [[46,2]] },
    // 74
    { hint: "Only one side of the top-left corner of B6 is open, so no line can pass it.",
      set: [[131,2]] },
    // 75
    { hint: "Only one side of the top-left corner of B5 is open, so no line can pass it.",
      set: [[36,2]] },
    // 76
    { hint: "The line at the top-left corner of A5 must go on, and only one way is open.",
      set: [[120,1]] },
    // 77
    { hint: "The line at the top-left corner of A4 must go on, and only one way is open.",
      set: [[110,1]] },
    // 78
    { hint: "The 1 at A3 already has 1 line.",
      set: [[18,2]] },
    // 79
    { hint: "The line at the top-left corner of A3 must go on, and only one way is open.",
      set: [[100,1]] },
    // 80
    { hint: "The 1 at A2 already has 1 line.",
      set: [[9,2],[101,2]] },
    // 81
    { hint: "The line at the top-left corner of A2 must go on, and only one way is open.",
      set: [[90,1]] },
    // 82
    { hint: "The line at the top-left corner of A1 must go on, and only one way is open.",
      set: [[0,1]] },
    // 83
    { hint: "Only one side of the top-left corner of B3 is open, so no line can pass it.",
      set: [[19,2]] },
    // 84
    { hint: "Only one side of the top-left corner of E8 is open, so no line can pass it.",
      set: [[164,2]] },
    // 85
    { hint: "Only one side of the top-left corner of E9 is open, so no line can pass it.",
      set: [[76,2]] },
    // 86
    { hint: "Suppose the top of B2 is a line.\nThen the top of B1, the left of B1 and the left of C1 are crosses, since the 1 at B1 already has 1 line.\nNow the line at the top-left corner of B1 has nowhere to go. So the top of B2 is a cross.",
      set: [[10,2]] },
    // 87
    { hint: "Only one side of the top-left corner of B2 is open, so no line can pass it.",
      set: [[91,2]] },
    // 88
    { hint: "The line at the top-left corner of B1 must go on, and only one way is open.",
      set: [[1,1]] },
    // 89
    { hint: "The 1 at B1 already has 1 line.",
      set: [[92,2]] },
    // 90
    { hint: "The line at the top-left corner of C1 must go on, and only one way is open.",
      set: [[2,1]] },
    // 91
    { hint: "The 1 at C1 already has 1 line.",
      set: [[11,2],[93,2]] },
    // 92
    { hint: "The line at the top-left corner of D1 must go on, and only one way is open.",
      set: [[3,1]] },
    // 93
    { hint: "Only one side of the top-left corner of C2 is open, so no line can pass it.",
      set: [[102,2]] },
    // 94
    { hint: "Only one side of the top-left corner of C3 is open, so no line can pass it.",
      set: [[20,2]] },
    // 95
    { hint: "Only one side of the top-left corner of D3 is open, so no line can pass it.",
      set: [[103,2]] },
    // 96
    { hint: "Only one side of the top-left corner of D2 is open, so no line can pass it.",
      set: [[12,2]] },
    // 97
    { hint: "Only one side of the top-left corner of E2 is open, so no line can pass it.",
      set: [[94,2]] },
    // 98
    { hint: "The line at the top-left corner of E1 must go on, and only one way is open.",
      set: [[4,1]] },
    // 99
    { hint: "The 1 at E1 already has 1 line.",
      set: [[95,2]] },
    // 100
    { hint: "The line at the top-left corner of F1 must go on, and only one way is open.",
      set: [[5,1]] },
    // 101
    { hint: "Only one side of the top-left corner of F2 is open, so no line can pass it.",
      set: [[14,2]] },
    // 102
    { hint: "Only one side of the top-left corner of G2 is open, so no line can pass it.",
      set: [[96,2]] },
    // 103
    { hint: "The line at the top-left corner of G1 must go on, and only one way is open.",
      set: [[6,1]] },
    // 104
    { hint: "Suppose the left of I2 is a cross.\nThen the top of I3 and the right of I2 are lines, since the 3 at I2 needs 3 lines, and only these sides are left.\nNow the lines can no longer form one loop. So the left of I2 is a line.",
      set: [[108,1]] },
    // 105
    { hint: "Two lines already meet at the top-left corner of I2.",
      set: [[16,2],[98,2]] },
    // 106
    { hint: "Only one side of the top-left corner of H2 is open, so no line can pass it.",
      set: [[97,2]] },
    // 107
    { hint: "The line at the top-left corner of H1 must go on, and only one way is open.",
      set: [[7,1]] },
    // 108
    { hint: "The line at the top-left corner of I1 must go on, and only one way is open.",
      set: [[8,1]] },
    // 109
    { hint: "The line at the top-right corner of I1 must go on, and only one way is open.",
      set: [[99,1]] },
    // 110
    { hint: "Two lines already meet at the top-right corner of I2.",
      set: [[109,2]] },
    // 111
    { hint: "The 3 at I2 needs 3 lines, and only these sides are left.",
      set: [[26,1]] },
    // 112
    { hint: "Two lines already meet at the top-left corner of I3.",
      set: [[25,2],[118,2]] },
    // 113
    { hint: "Only one side of the top-left corner of H3 is open, so no line can pass it.",
      set: [[117,2]] },
    // 114
    { hint: "The line at the top-left corner of I4 must go on, and only one way is open.",
      set: [[34,1]] },
    // 115
    { hint: "The 2 at H4 already has 2 lines.",
      set: [[127,2]] },
    // 116
    { hint: "The line at the top-left corner of H4 must go on, and only one way is open.",
      set: [[33,1]] },
    // 117
    { hint: "Only one side of the top-left corner of H5 is open, so no line can pass it.",
      set: [[42,2]] },
    // 118
    { hint: "The line at the top-left corner of G5 must go on, and only one way is open.",
      set: [[126,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
