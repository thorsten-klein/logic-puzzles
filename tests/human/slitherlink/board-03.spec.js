// Slitherlink, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('slitherlink', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoic2xpdGhlcmxpbmsiLCJkIjp7InIiOjgsImMiOjgsImciOiIwLi4wLjEuMS4xLi4uMi4uLi4uMy4yMS4xMTEuLjIyLi4uLjAyMy4uMjAuLi4uLjMuLjAwMDEuLi4xLi4uMS4zIiwicyI6IjAwMDAwMDAwMDAwMDAxMTEwMTAxMDAwMTAwMTAwMTAwMDAwMDEwMDAxMDAwMDEwMTAwMDAwMDExMDAwMDAwMTExMTExMTExMTAwMDAwMDAwMDAwMDAwMTAwMTAxMTExMTAxMDAxMDAxMDExMDAxMDAwMTExMDEwMDAwMDAwMTEwMDAwMDEwMDEwMDAwMDAwMSJ9fQ',
  steps: [
    // 1
    { hint: "The 0 at A1 already has 0 lines.",
      set: [[0,2],[8,2],[72,2],[73,2]] },
    // 2
    { hint: "The 0 at D1 already has 0 lines.",
      set: [[3,2],[11,2],[75,2],[76,2]] },
    // 3
    { hint: "The 0 at D5 already has 0 lines.",
      set: [[35,2],[43,2],[111,2],[112,2]] },
    // 4
    { hint: "The 0 at B6 already has 0 lines.",
      set: [[41,2],[49,2],[118,2],[119,2]] },
    // 5
    { hint: "The 0 at C7 already has 0 lines.",
      set: [[50,2],[58,2],[128,2],[129,2]] },
    // 6
    { hint: "The 0 at D7 already has 0 lines.",
      set: [[51,2],[59,2],[130,2]] },
    // 7
    { hint: "The 0 at E7 already has 0 lines.",
      set: [[52,2],[60,2],[131,2]] },
    // 8
    { hint: "Only one side of the top-left corner of B1 is open, so no line can pass it.",
      set: [[1,2]] },
    // 9
    { hint: "Only one side of the top-left corner of D1 is open, so no line can pass it.",
      set: [[2,2]] },
    // 10
    { hint: "Only one side of the top-left corner of C1 is open, so no line can pass it.",
      set: [[74,2]] },
    // 11
    { hint: "Only one side of the top-left corner of E1 is open, so no line can pass it.",
      set: [[4,2]] },
    // 12
    { hint: "Only one side of the top-left corner of A2 is open, so no line can pass it.",
      set: [[81,2]] },
    // 13
    { hint: "Only one side of the top-left corner of D7 is open, so no line can pass it.",
      set: [[120,2]] },
    // 14
    { hint: "Only one side of the top-left corner of D6 is open, so no line can pass it.",
      set: [[42,2]] },
    // 15
    { hint: "Only one side of the top-left corner of C6 is open, so no line can pass it.",
      set: [[110,2]] },
    // 16
    { hint: "Only one side of the top-left corner of E7 is open, so no line can pass it.",
      set: [[121,2]] },
    // 17
    { hint: "Only one side of the top-left corner of E6 is open, so no line can pass it.",
      set: [[44,2]] },
    // 18
    { hint: "The 2 at E5 needs 2 lines, and only these sides are left.",
      set: [[36,1],[113,1]] },
    // 19
    { hint: "The line at the top-left corner of E5 must go on, and only one way is open.",
      set: [[103,1]] },
    // 20
    { hint: "Two lines already meet at the top-left corner of F5.",
      set: [[37,2],[104,2]] },
    // 21
    { hint: "The 2 at F4 needs 2 lines, and only these sides are left.",
      set: [[29,1],[105,1]] },
    // 22
    { hint: "The 3 at F5 needs 3 lines, and only these sides are left.",
      set: [[45,1],[114,1]] },
    // 23
    { hint: "Two lines already meet at the top-left corner of G4.",
      set: [[30,2],[96,2]] },
    // 24
    { hint: "Two lines already meet at the top-left corner of G5.",
      set: [[38,2]] },
    // 25
    { hint: "The 2 at G4 needs 2 lines, and only these sides are left.",
      set: [[106,1]] },
    // 26
    { hint: "Two lines already meet at the top-left corner of F6.",
      set: [[122,2]] },
    // 27
    { hint: "Two lines already meet at the top-left corner of G6.",
      set: [[46,2],[123,2]] },
    // 28
    { hint: "Only one side of the top-left corner of F7 is open, so no line can pass it.",
      set: [[53,2]] },
    // 29
    { hint: "Only one side of the top-left corner of D8 is open, so no line can pass it.",
      set: [[138,2]] },
    // 30
    { hint: "Only one side of the top-left corner of E8 is open, so no line can pass it.",
      set: [[139,2]] },
    // 31
    { hint: "A line here would close a small loop, but other lines are left.",
      set: [[28,2]] },
    // 32
    { hint: "The line at the top-left corner of F4 must go on, and only one way is open.",
      set: [[95,1]] },
    // 33
    { hint: "The 2 at F3 already has 2 lines.",
      set: [[21,2]] },
    // 34
    { hint: "Suppose the top of F1 is a line.\nThen the top of F2, the left of F1 and the left of G1 are crosses, since the 1 at F1 already has 1 line.\nNow the line at the top-left corner of F1 has nowhere to go. So the top of F1 is a cross.",
      set: [[5,2]] },
    // 35
    { hint: "Only one side of the top-left corner of F1 is open, so no line can pass it.",
      set: [[77,2]] },
    // 36
    { hint: "Suppose the top of H1 is a line.\nThen the right of H1 is a line, since the line at the top-right corner of H1 must go on, and only one way is open.\nNow the 1 at H1 can not get 1 line. So the top of H1 is a cross.",
      set: [[7,2]] },
    // 37
    { hint: "Only one side of the top-right corner of H1 is open, so no line can pass it.",
      set: [[80,2]] },
    // 38
    { hint: "Suppose the top of B2 is a line.\nThen the top of B3, the left of B2 and the left of C2 are crosses, since the 1 at B2 already has 1 line.\nNow the line at the top-left corner of B2 has nowhere to go. So the top of B2 is a cross.",
      set: [[9,2]] },
    // 39
    { hint: "Only one side of the top-left corner of B2 is open, so no line can pass it.",
      set: [[82,2]] },
    // 40
    { hint: "Suppose the top of D3 is a cross.\nThen the top of D4, the left of D3 and the left of E3 are lines, since the 3 at D3 needs 3 lines, and only these sides are left.\nNow the lines can no longer form one loop. So the top of D3 is a line.",
      set: [[19,1]] },
    // 41
    { hint: "Suppose the top of C5 is a line.\nThen the left of D4 is a line, since the line at the top-left corner of D5 must go on, and only one way is open.\nNow the 1 at C4 can not get 1 line. So the top of C5 is a cross.",
      set: [[34,2]] },
    // 42
    { hint: "Only one side of the top-left corner of D5 is open, so no line can pass it.",
      set: [[102,2]] },
    // 43
    { hint: "Suppose the top of B5 is a line.\nThen the top of B4, the left of B4 and the left of C4 are crosses, since the 1 at B4 already has 1 line.\nNow the line at the top-left corner of C5 has nowhere to go. So the top of B5 is a cross.",
      set: [[33,2]] },
    // 44
    { hint: "Only one side of the top-left corner of C5 is open, so no line can pass it.",
      set: [[101,2]] },
    // 45
    { hint: "The 1 at C4 needs 1 line, and only these sides are left.",
      set: [[26,1]] },
    // 46
    { hint: "Suppose the top of B8 is a line.\nThen the bottom of B8, the left of B8 and the left of C8 are crosses, since the 1 at B8 already has 1 line.\nNow the line at the top-left corner of C8 has nowhere to go. So the top of B8 is a cross.",
      set: [[57,2]] },
    // 47
    { hint: "Only one side of the top-left corner of C8 is open, so no line can pass it.",
      set: [[137,2]] },
    // 48
    { hint: "Suppose the top of F8 is a line.\nThen the bottom of F8, the left of F8 and the left of G8 are crosses, since the 1 at F8 already has 1 line.\nNow the line at the top-left corner of F8 has nowhere to go. So the top of F8 is a cross.",
      set: [[61,2]] },
    // 49
    { hint: "The 1 at F7 needs 1 line, and only these sides are left.",
      set: [[132,1]] },
    // 50
    { hint: "The line at the top-left corner of G7 must go on, and only one way is open.",
      set: [[54,1]] },
    // 51
    { hint: "Only one side of the top-left corner of F8 is open, so no line can pass it.",
      set: [[140,2]] },
    // 52
    { hint: "Suppose the top of H6 is a cross.\nThen the top of H7, the left of H6 and the right of H6 are lines, since the 3 at H6 needs 3 lines, and only these sides are left.\nNow the lines can no longer form one loop. So the top of H6 is a line.",
      set: [[47,1]] },
    // 53
    { hint: "Suppose the bottom of H8 is a cross.\nThen the right of H8 is a cross, since only one side of the bottom-right corner of H8 is open, so no line can pass it.\nNow the 3 at H8 can not get 3 lines. So the bottom of H8 is a line.",
      set: [[71,1]] },
    // 54
    { hint: "The line at the bottom-right corner of H8 must go on, and only one way is open.",
      set: [[143,1]] },
    // 55
    { hint: "Suppose the left of D3 is a cross.\nThen the top of D4 and the left of E3 are lines, since the 3 at D3 needs 3 lines, and only these sides are left.\nNow the lines can no longer form one loop. So the left of D3 is a line.",
      set: [[93,1]] },
    // 56
    { hint: "Two lines already meet at the top-left corner of D3.",
      set: [[18,2],[84,2]] },
    // 57
    { hint: "Only one side of the top-left corner of D2 is open, so no line can pass it.",
      set: [[10,2]] },
    // 58
    { hint: "Only one side of the top-left corner of C2 is open, so no line can pass it.",
      set: [[83,2]] },
    // 59
    { hint: "The 1 at B2 needs 1 line, and only these sides are left.",
      set: [[17,1]] },
    // 60
    { hint: "The line at the top-left corner of C3 must go on, and only one way is open.",
      set: [[92,1]] },
    // 61
    { hint: "Two lines already meet at the top-left corner of C4.",
      set: [[25,2]] },
    // 62
    { hint: "The 1 at B4 needs 1 line, and only these sides are left.",
      set: [[100,1]] },
    // 63
    { hint: "The 1 at A4 already has 1 line.",
      set: [[24,2],[32,2],[99,2]] },
    // 64
    { hint: "Only one side of the top-left corner of A4 is open, so no line can pass it.",
      set: [[90,2]] },
    // 65
    { hint: "Only one side of the top-left corner of A3 is open, so no line can pass it.",
      set: [[16,2]] },
    // 66
    { hint: "The line at the top-left corner of B3 must go on, and only one way is open.",
      set: [[91,1]] },
    // 67
    { hint: "Two lines already meet at the top-left corner of D4.",
      set: [[27,2]] },
    // 68
    { hint: "The 3 at D3 needs 3 lines, and only these sides are left.",
      set: [[94,1]] },
    // 69
    { hint: "Two lines already meet at the top-left corner of E3.",
      set: [[20,2],[85,2]] },
    // 70
    { hint: "Only one side of the top-left corner of E2 is open, so no line can pass it.",
      set: [[12,2]] },
    // 71
    { hint: "The line at the top-left corner of F3 must go on, and only one way is open.",
      set: [[86,1]] },
    // 72
    { hint: "The line at the top-left corner of F2 must go on, and only one way is open.",
      set: [[13,1]] },
    // 73
    { hint: "The 1 at F1 already has 1 line.",
      set: [[78,2]] },
    // 74
    { hint: "The 2 at F2 already has 2 lines.",
      set: [[87,2]] },
    // 75
    { hint: "Only one side of the top-left corner of G1 is open, so no line can pass it.",
      set: [[6,2]] },
    // 76
    { hint: "Only one side of the top-left corner of H1 is open, so no line can pass it.",
      set: [[79,2]] },
    // 77
    { hint: "The 1 at H1 needs 1 line, and only these sides are left.",
      set: [[15,1]] },
    // 78
    { hint: "The line at the top-left corner of G2 must go on, and only one way is open.",
      set: [[14,1]] },
    // 79
    { hint: "Two lines already meet at the top-left corner of H2.",
      set: [[88,2]] },
    // 80
    { hint: "The line at the top-right corner of H2 must go on, and only one way is open.",
      set: [[89,1]] },
    // 81
    { hint: "Only one side of the top-left corner of G3 is open, so no line can pass it.",
      set: [[22,2]] },
    // 82
    { hint: "The 1 at G3 needs 1 line, and only these sides are left.",
      set: [[97,1]] },
    // 83
    { hint: "The line at the top-left corner of H3 must go on, and only one way is open.",
      set: [[23,1]] },
    // 84
    { hint: "Two lines already meet at the top-right corner of H3.",
      set: [[98,2]] },
    // 85
    { hint: "Two lines already meet at the top-left corner of H4.",
      set: [[31,2]] },
    // 86
    { hint: "Only one side of the top-right corner of H4 is open, so no line can pass it.",
      set: [[107,2]] },
    // 87
    { hint: "Only one side of the top-left corner of A5 is open, so no line can pass it.",
      set: [[108,2]] },
    // 88
    { hint: "The line at the top-left corner of B5 must go on, and only one way is open.",
      set: [[109,1]] },
    // 89
    { hint: "The line at the top-left corner of B6 must go on, and only one way is open.",
      set: [[40,1]] },
    // 90
    { hint: "The line at the top-left corner of A6 must go on, and only one way is open.",
      set: [[117,1]] },
    // 91
    { hint: "The 2 at A6 already has 2 lines.",
      set: [[48,2]] },
    // 92
    { hint: "The line at the top-left corner of A7 must go on, and only one way is open.",
      set: [[126,1]] },
    // 93
    { hint: "Only one side of the top-left corner of B7 is open, so no line can pass it.",
      set: [[127,2]] },
    // 94
    { hint: "Suppose the right of H6 is a cross.\nThen the top of H7 and the left of H6 are lines, since the 3 at H6 needs 3 lines, and only these sides are left.\nNow the lines can no longer form one loop. So the right of H6 is a line.",
      set: [[125,1]] },
    // 95
    { hint: "Two lines already meet at the top-right corner of H6.",
      set: [[116,2]] },
    // 96
    { hint: "Only one side of the top-right corner of H5 is open, so no line can pass it.",
      set: [[39,2]] },
    // 97
    { hint: "The line at the top-left corner of H5 must go on, and only one way is open.",
      set: [[115,1]] },
    // 98
    { hint: "Two lines already meet at the top-left corner of H6.",
      set: [[124,2]] },
    // 99
    { hint: "The 3 at H6 needs 3 lines, and only these sides are left.",
      set: [[55,1]] },
    // 100
    { hint: "Two lines already meet at the top-left corner of H7.",
      set: [[133,2]] },
    // 101
    { hint: "Two lines already meet at the top-right corner of H7.",
      set: [[134,2]] },
    // 102
    { hint: "The line at the top-right corner of H8 must go on, and only one way is open.",
      set: [[63,1]] },
    // 103
    { hint: "The 3 at H8 already has 3 lines.",
      set: [[142,2]] },
    // 104
    { hint: "The line at the top-left corner of H8 must go on, and only one way is open.",
      set: [[62,1]] },
    // 105
    { hint: "Two lines already meet at the top-left corner of G8.",
      set: [[141,2]] },
    // 106
    { hint: "The 1 at F8 needs 1 line, and only these sides are left.",
      set: [[69,1]] },
    // 107
    { hint: "The line at the bottom-left corner of F8 must go on, and only one way is open.",
      set: [[68,1]] },
    // 108
    { hint: "The line at the bottom-left corner of E8 must go on, and only one way is open.",
      set: [[67,1]] },
    // 109
    { hint: "The line at the bottom-left corner of D8 must go on, and only one way is open.",
      set: [[66,1]] },
    // 110
    { hint: "The line at the bottom-left corner of C8 must go on, and only one way is open.",
      set: [[65,1]] },
    // 111
    { hint: "The 1 at B8 already has 1 line.",
      set: [[136,2]] },
    // 112
    { hint: "Only one side of the top-left corner of B8 is open, so no line can pass it.",
      set: [[56,2]] },
    // 113
    { hint: "The line at the top-left corner of A8 must go on, and only one way is open.",
      set: [[135,1]] },
    // 114
    { hint: "The line at the bottom-left corner of A8 must go on, and only one way is open.",
      set: [[64,1]] },
    // 115
    { hint: "The line at the bottom-left corner of G8 must go on, and only one way is open.",
      set: [[70,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
