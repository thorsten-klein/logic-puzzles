// Slitherlink, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('slitherlink', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoic2xpdGhlcmxpbmsiLCJkIjp7InIiOjgsImMiOjgsImciOiIuLi4uMS4uMDIwMDEuMTEuLjAwLjIuLjEuMi4uLjIyMC4uMjAuLjMuLjAyLi4uLi4wLi4uLjMwLi4uLjMuLi4uIiwicyI6IjAxMTEwMDAwMTAwMDAwMDAwMDAwMTExMDEwMDAxMTEwMDEwMDExMTAwMDEwMDAxMDAwMDEwMTAwMDAwMTAxMDAwMDAxMTEwMDAxMDAxMDAwMDEwMDAxMDAwMDEwMDAwMDAxMDAxMDAxMDAwMDAwMTAwMDAxMDAwMDEwMDEwMDAwMDAxMTAwMDAwMDEwMDEwMCJ9fQ',
  steps: [
    // 1
    { hint: "The 0 at H1 already has 0 lines.",
      set: [[7,2],[15,2],[79,2],[80,2]] },
    // 2
    { hint: "The 0 at B2 already has 0 lines.",
      set: [[9,2],[17,2],[82,2],[83,2]] },
    // 3
    { hint: "The 0 at C2 already has 0 lines.",
      set: [[10,2],[18,2],[84,2]] },
    // 4
    { hint: "The 0 at B3 already has 0 lines.",
      set: [[25,2],[91,2],[92,2]] },
    // 5
    { hint: "The 0 at C3 already has 0 lines.",
      set: [[26,2],[93,2]] },
    // 6
    { hint: "The 0 at H4 already has 0 lines.",
      set: [[31,2],[39,2],[106,2],[107,2]] },
    // 7
    { hint: "The 0 at D5 already has 0 lines.",
      set: [[35,2],[43,2],[111,2],[112,2]] },
    // 8
    { hint: "The 0 at B6 already has 0 lines.",
      set: [[41,2],[49,2],[118,2],[119,2]] },
    // 9
    { hint: "The 0 at A7 already has 0 lines.",
      set: [[48,2],[56,2],[126,2],[127,2]] },
    // 10
    { hint: "The 0 at G7 already has 0 lines.",
      set: [[54,2],[62,2],[132,2],[133,2]] },
    // 11
    { hint: "The 3 at F7 needs 3 lines, and only these sides are left.",
      set: [[53,1],[61,1],[131,1]] },
    // 12
    { hint: "Only one side of the top-left corner of H1 is open, so no line can pass it.",
      set: [[6,2]] },
    // 13
    { hint: "Only one side of the top-left corner of C2 is open, so no line can pass it.",
      set: [[74,2]] },
    // 14
    { hint: "Only one side of the top-right corner of H2 is open, so no line can pass it.",
      set: [[89,2]] },
    // 15
    { hint: "Only one side of the top-left corner of B3 is open, so no line can pass it.",
      set: [[16,2]] },
    // 16
    { hint: "The 2 at A2 needs 2 lines, and only these sides are left.",
      set: [[8,1],[81,1]] },
    // 17
    { hint: "Two lines already meet at the top-left corner of A2.",
      set: [[72,2]] },
    // 18
    { hint: "Only one side of the top-left corner of A1 is open, so no line can pass it.",
      set: [[0,2]] },
    // 19
    { hint: "The line at the top-left corner of B2 must go on, and only one way is open.",
      set: [[73,1]] },
    // 20
    { hint: "The line at the top-left corner of B1 must go on, and only one way is open.",
      set: [[1,1]] },
    // 21
    { hint: "The line at the top-left corner of C1 must go on, and only one way is open.",
      set: [[2,1]] },
    // 22
    { hint: "The line at the top-left corner of A3 must go on, and only one way is open.",
      set: [[90,1]] },
    // 23
    { hint: "Only one side of the top-left corner of D3 is open, so no line can pass it.",
      set: [[19,2]] },
    // 24
    { hint: "Only one side of the top-left corner of C4 is open, so no line can pass it.",
      set: [[101,2]] },
    // 25
    { hint: "The 2 at B4 needs 2 lines, and only these sides are left.",
      set: [[33,1],[100,1]] },
    // 26
    { hint: "The line at the top-left corner of B4 must go on, and only one way is open.",
      set: [[24,1]] },
    // 27
    { hint: "Two lines already meet at the top-left corner of A4.",
      set: [[99,2]] },
    // 28
    { hint: "Only one side of the top-right corner of H4 is open, so no line can pass it.",
      set: [[98,2]] },
    // 29
    { hint: "Only one side of the top-right corner of H3 is open, so no line can pass it.",
      set: [[23,2]] },
    // 30
    { hint: "The 1 at H3 needs 1 line, and only these sides are left.",
      set: [[97,1]] },
    // 31
    { hint: "The line at the top-left corner of H4 must go on, and only one way is open.",
      set: [[30,1]] },
    // 32
    { hint: "Two lines already meet at the top-left corner of B5.",
      set: [[32,2],[109,2]] },
    // 33
    { hint: "Only one side of the top-left corner of A5 is open, so no line can pass it.",
      set: [[108,2]] },
    // 34
    { hint: "Only one side of the top-right corner of H5 is open, so no line can pass it.",
      set: [[116,2]] },
    // 35
    { hint: "Only one side of the top-left corner of B6 is open, so no line can pass it.",
      set: [[40,2]] },
    // 36
    { hint: "Only one side of the top-left corner of A6 is open, so no line can pass it.",
      set: [[117,2]] },
    // 37
    { hint: "Two lines already meet at the top-left corner of F7.",
      set: [[52,2],[122,2]] },
    // 38
    { hint: "The line at the top-left corner of G7 must go on, and only one way is open.",
      set: [[123,1]] },
    // 39
    { hint: "Only one side of the top-left corner of A8 is open, so no line can pass it.",
      set: [[135,2]] },
    // 40
    { hint: "Two lines already meet at the top-left corner of F8.",
      set: [[60,2],[140,2]] },
    // 41
    { hint: "The line at the top-left corner of G8 must go on, and only one way is open.",
      set: [[141,1]] },
    // 42
    { hint: "Only one side of the bottom-left corner of A8 is open, so no line can pass it.",
      set: [[64,2]] },
    // 43
    { hint: "Suppose the top of F6 is a line.\nThen the top of G6 and the left of G5 are crosses, since two lines already meet at the top-left corner of G6.\nNow the 3 at G5 can not get 3 lines.\nThat is not possible, so the top of F6 must be a cross.",
      set: [[45,2]] },
    // 44
    { hint: "Suppose the top of G2 is a line.\nThen the top of G3, the left of G2 and the left of H2 are crosses, since the 1 at G2 already has 1 line.\nNow the line at the top-left corner of H2 has nowhere to go.\nThat is not possible, so the top of G2 must be a cross.",
      set: [[14,2]] },
    // 45
    { hint: "Only one side of the top-left corner of H2 is open, so no line can pass it.",
      set: [[88,2]] },
    // 46
    { hint: "The line at the top-left corner of H3 must go on, and only one way is open.",
      set: [[22,1]] },
    // 47
    { hint: "The 1 at G2 already has 1 line.",
      set: [[87,2]] },
    // 48
    { hint: "A line here would close a small loop, but other lines are left.",
      set: [[96,2]] },
    // 49
    { hint: "The line at the top-left corner of G3 must go on, and only one way is open.",
      set: [[21,1]] },
    // 50
    { hint: "The 1 at F2 already has 1 line.",
      set: [[13,2],[86,2]] },
    // 51
    { hint: "Only one side of the top-left corner of G2 is open, so no line can pass it.",
      set: [[78,2]] },
    // 52
    { hint: "Only one side of the top-left corner of G1 is open, so no line can pass it.",
      set: [[5,2]] },
    // 53
    { hint: "Suppose the left of C5 is a cross.\nThen the top of C5 and the top of C6 are lines, since the 2 at C5 needs 2 lines, and only these sides are left.\nThen the left of D4 is a line, since the line at the top-left corner of D5 must go on, and only one way is open.\nThen the top of D4 is a line, since the line at the top-left corner of D4 must go on, and only one way is open.\nNow the line at the top-left corner of C6 has nowhere to go.\nThat is not possible, so the left of C5 must be a line.",
      set: [[110,1]] },
    // 54
    { hint: "Two lines already meet at the top-left corner of C5.",
      set: [[34,2]] },
    // 55
    { hint: "The 2 at C5 needs 2 lines, and only these sides are left.",
      set: [[42,1]] },
    // 56
    { hint: "Only one side of the top-left corner of D5 is open, so no line can pass it.",
      set: [[102,2]] },
    // 57
    { hint: "Only one side of the top-left corner of D4 is open, so no line can pass it.",
      set: [[27,2]] },
    // 58
    { hint: "The line at the top-left corner of D6 must go on, and only one way is open.",
      set: [[120,1]] },
    // 59
    { hint: "The 2 at C6 already has 2 lines.",
      set: [[50,2]] },
    // 60
    { hint: "Only one side of the top-left corner of C7 is open, so no line can pass it.",
      set: [[128,2]] },
    // 61
    { hint: "Suppose the top of E1 is a line.\nThen the top of E2, the left of E1 and the left of F1 are crosses, since the 1 at E1 already has 1 line.\nThen the top of D1 is a line, since the line at the top-left corner of E1 must go on, and only one way is open.\nThen the left of D1 is a cross, since two lines already meet at the top-left corner of D1.\nNow the line at the top-left corner of F1 has nowhere to go.\nThat is not possible, so the top of E1 must be a cross.",
      set: [[4,2]] },
    // 62
    { hint: "Only one side of the top-left corner of F1 is open, so no line can pass it.",
      set: [[77,2]] },
    // 63
    { hint: "Only one side of the top-left corner of F2 is open, so no line can pass it.",
      set: [[12,2]] },
    // 64
    { hint: "The 1 at E1 needs 1 line, and only these sides are left.",
      set: [[76,1]] },
    // 65
    { hint: "The line at the top-left corner of E1 must go on, and only one way is open.",
      set: [[3,1]] },
    // 66
    { hint: "Two lines already meet at the top-left corner of D1.",
      set: [[75,2]] },
    // 67
    { hint: "Only one side of the top-left corner of D2 is open, so no line can pass it.",
      set: [[11,2]] },
    // 68
    { hint: "The 1 at D2 needs 1 line, and only these sides are left.",
      set: [[85,1]] },
    // 69
    { hint: "Suppose the top of F4 is a cross.\nThen the left of G4 is a line, since the line at the top-left corner of G4 must go on, and only one way is open.\nThen the top of G5 is a cross, since the 2 at G4 already has 2 lines.\nThen the top of G6, the left of G5 and the left of H5 are lines, since the 3 at G5 needs 3 lines, and only these sides are left.\nThen the top of F5 is a cross, since two lines already meet at the top-left corner of G5.\nThen the left of F4 is a line, since the 2 at F4 needs 2 lines, and only these sides are left.\nNow the line at the top-left corner of H5 has nowhere to go.\nThat is not possible, so the top of F4 must be a line.",
      set: [[29,1]] },
    // 70
    { hint: "Two lines already meet at the top-left corner of G4.",
      set: [[105,2]] },
    // 71
    { hint: "The 2 at G4 needs 2 lines, and only these sides are left.",
      set: [[38,1]] },
    // 72
    { hint: "The line at the top-left corner of H5 must go on, and only one way is open.",
      set: [[115,1]] },
    // 73
    { hint: "A line here would close a small loop, but other lines are left.",
      set: [[95,2]] },
    // 74
    { hint: "The line at the top-left corner of F3 must go on, and only one way is open.",
      set: [[20,1]] },
    // 75
    { hint: "Two lines already meet at the top-left corner of E3.",
      set: [[94,2]] },
    // 76
    { hint: "The 2 at E3 needs 2 lines, and only these sides are left.",
      set: [[28,1]] },
    // 77
    { hint: "The line at the top-left corner of E4 must go on, and only one way is open.",
      set: [[103,1]] },
    // 78
    { hint: "Two lines already meet at the top-left corner of F4.",
      set: [[104,2]] },
    // 79
    { hint: "The 2 at F4 needs 2 lines, and only these sides are left.",
      set: [[37,1]] },
    // 80
    { hint: "The line at the top-left corner of E5 must go on, and only one way is open.",
      set: [[36,1]] },
    // 81
    { hint: "Two lines already meet at the top-left corner of F5.",
      set: [[113,2]] },
    // 82
    { hint: "Two lines already meet at the top-left corner of G5.",
      set: [[114,2]] },
    // 83
    { hint: "The 3 at G5 needs 3 lines, and only these sides are left.",
      set: [[46,1]] },
    // 84
    { hint: "Only one side of the top-left corner of F6 is open, so no line can pass it.",
      set: [[44,2]] },
    // 85
    { hint: "Only one side of the top-left corner of E6 is open, so no line can pass it.",
      set: [[121,2]] },
    // 86
    { hint: "Two lines already meet at the top-left corner of H6.",
      set: [[47,2],[124,2]] },
    // 87
    { hint: "Only one side of the top-right corner of H6 is open, so no line can pass it.",
      set: [[125,2]] },
    // 88
    { hint: "Only one side of the top-left corner of H7 is open, so no line can pass it.",
      set: [[55,2]] },
    // 89
    { hint: "Only one side of the top-right corner of H7 is open, so no line can pass it.",
      set: [[134,2]] },
    // 90
    { hint: "Suppose the top of H8 is a line.\nThen the left of H8 is a line, since the line at the top-left corner of H8 must go on, and only one way is open.\nThen the right of H8 is a line, since the line at the top-right corner of H8 must go on, and only one way is open.\nThen the bottom of H8 is a line, since the line at the bottom-right corner of H8 must go on, and only one way is open.\nThen the bottom of G8 is a cross, since two lines already meet at the bottom-left corner of H8.\nThen the bottom of F8 is a line, since the line at the bottom-left corner of G8 must go on, and only one way is open.\nThen the bottom of E8 is a line, since the line at the bottom-left corner of F8 must go on, and only one way is open.\nNow the lines can no longer form one loop.\nThat is not possible, so the top of H8 must be a cross.",
      set: [[63,2]] },
    // 91
    { hint: "Only one side of the top-left corner of H8 is open, so no line can pass it.",
      set: [[142,2]] },
    // 92
    { hint: "Only one side of the top-right corner of H8 is open, so no line can pass it.",
      set: [[143,2]] },
    // 93
    { hint: "Only one side of the bottom-right corner of H8 is open, so no line can pass it.",
      set: [[71,2]] },
    // 94
    { hint: "Only one side of the bottom-left corner of H8 is open, so no line can pass it.",
      set: [[70,2]] },
    // 95
    { hint: "The line at the bottom-left corner of G8 must go on, and only one way is open.",
      set: [[69,1]] },
    // 96
    { hint: "The line at the bottom-left corner of F8 must go on, and only one way is open.",
      set: [[68,1]] },
    // 97
    { hint: "Suppose the top of D8 is a cross.\nThen the bottom of D8, the left of D8 and the left of E8 are lines, since the 3 at D8 needs 3 lines, and only these sides are left.\nThen the left of E7 is a line, since the line at the top-left corner of E8 must go on, and only one way is open.\nThen the top of D7 is a line, since the line at the top-left corner of E7 must go on, and only one way is open.\nThen the left of D7 is a cross, since two lines already meet at the top-left corner of D7.\nThen the top of C8 is a line, since the line at the top-left corner of D8 must go on, and only one way is open.\nThen the bottom of C8 is a cross, since two lines already meet at the bottom-left corner of D8.\nNow three lines meet at the bottom-left corner of E8.\nThat is not possible, so the top of D8 must be a line.",
      set: [[59,1]] },
    // 98
    { hint: "Suppose the left of D8 is a cross.\nThen the bottom of D8 and the left of E8 are lines, since the 3 at D8 needs 3 lines, and only these sides are left.\nThen the left of E7 is a cross, since two lines already meet at the top-left corner of E8.\nThen the top of D7 is a cross, since only one side of the top-left corner of E7 is open, so no line can pass it.\nThen the left of D7 is a line, since the line at the top-left corner of D7 must go on, and only one way is open.\nThen the top of C8 is a cross, since two lines already meet at the top-left corner of D8.\nThen the bottom of C8 is a line, since the line at the bottom-left corner of D8 must go on, and only one way is open.\nNow three lines meet at the bottom-left corner of E8.\nThat is not possible, so the left of D8 must be a line.",
      set: [[138,1]] },
    // 99
    { hint: "Two lines already meet at the top-left corner of D8.",
      set: [[58,2],[129,2]] },
    // 100
    { hint: "The line at the top-left corner of D7 must go on, and only one way is open.",
      set: [[51,1]] },
    // 101
    { hint: "The line at the top-left corner of E7 must go on, and only one way is open.",
      set: [[130,1]] },
    // 102
    { hint: "Two lines already meet at the top-left corner of E8.",
      set: [[139,2]] },
    // 103
    { hint: "The 3 at D8 needs 3 lines, and only these sides are left.",
      set: [[67,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
