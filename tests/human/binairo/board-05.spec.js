// Binairo, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('binairo', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiYmluYWlybyIsImQiOnsibiI6MTQsImciOiIwMDAxMTAwMTAwMDAwMDAwMDAwMDIwMDIwMTAwMDAwMDEyMDAwMDAwMjAxMDAwMDAwMDAyMjAwMDAyMjAwMDEwMTAwMTAwMDAwMDAwMjAwMTEwMTAwMjAyMTAwMDEwMDEwMDAxMDEwMDAxMTAwMDAwMDAwMDAxMDAwMDEwMjAyMTAwMDAwMDAwMDAwMDAwMDAxMDIwMDEwMTAwMjAwMjAwMDAwMDEwMDAwMDAwMDAyMDAwMDAyMDEwMDAwMDIwMTAxMDAxIn19',
  steps: [
    // 1
    { hint: "Three 1s next to each other are not allowed.",
      set: [[2,2]] },
    // 2
    { hint: "Three 1s next to each other are not allowed.",
      set: [[5,2]] },
    // 3
    { hint: "Three 0s next to each other are not allowed.",
      set: [[140,1]] },
    // 4
    { hint: "Three 0s next to each other are not allowed.",
      set: [[71,1]] },
    // 5
    { hint: "Three 1s next to each other are not allowed.",
      set: [[113,2]] },
    // 6
    { hint: "Three 0s next to each other are not allowed.",
      set: [[50,1]] },
    // 7
    { hint: "Three 0s next to each other are not allowed.",
      set: [[53,1]] },
    // 8
    { hint: "Three 0s next to each other are not allowed.",
      set: [[56,1]] },
    // 9
    { hint: "Three 1s next to each other are not allowed.",
      set: [[28,2]] },
    // 10
    { hint: "Three 1s next to each other are not allowed.",
      set: [[70,2]] },
    // 11
    { hint: "Three 0s next to each other are not allowed.",
      set: [[59,1]] },
    // 12
    { hint: "Three 1s next to each other are not allowed.",
      set: [[63,2]] },
    // 13
    { hint: "Three 1s next to each other are not allowed.",
      set: [[18,2]] },
    // 14
    { hint: "Three 0s next to each other are not allowed.",
      set: [[19,1]] },
    // 15
    { hint: "Three 1s next to each other are not allowed.",
      set: [[78,2]] },
    // 16
    { hint: "Three 0s next to each other are not allowed.",
      set: [[77,1]] },
    // 17
    { hint: "Three 1s next to each other are not allowed.",
      set: [[81,2]] },
    // 18
    { hint: "Three 0s next to each other are not allowed.",
      set: [[86,1]] },
    // 19
    { hint: "Three 0s next to each other are not allowed.",
      set: [[160,1]] },
    // 20
    { hint: "Three 1s next to each other are not allowed.",
      set: [[100,2]] },
    // 21
    { hint: "Three 1s next to each other are not allowed.",
      set: [[104,2]] },
    // 22
    { hint: "Three 0s next to each other are not allowed.",
      set: [[90,1]] },
    // 23
    { hint: "Three 1s next to each other are not allowed.",
      set: [[89,2]] },
    // 24
    { hint: "Three 1s next to each other are not allowed.",
      set: [[91,2]] },
    // 25
    { hint: "Three 1s next to each other are not allowed.",
      set: [[107,2]] },
    // 26
    { hint: "Three 1s next to each other are not allowed.",
      set: [[36,2]] },
    // 27
    { hint: "Three 1s next to each other are not allowed.",
      set: [[120,2]] },
    // 28
    { hint: "Three 0s next to each other are not allowed.",
      set: [[37,1]] },
    // 29
    { hint: "Three 1s next to each other are not allowed.",
      set: [[150,2]] },
    // 30
    { hint: "Three 1s next to each other are not allowed.",
      set: [[178,2]] },
    // 31
    { hint: "Three 1s next to each other are not allowed.",
      set: [[39,2]] },
    // 32
    { hint: "Three 0s next to each other are not allowed.",
      set: [[38,1]] },
    // 33
    { hint: "Three 0s next to each other are not allowed.",
      set: [[41,1]] },
    // 34
    { hint: "Three 0s next to each other are not allowed.",
      set: [[179,1]] },
    // 35
    { hint: "Three 1s next to each other are not allowed.",
      set: [[165,2]] },
    // 36
    { hint: "Three 1s next to each other are not allowed.",
      set: [[191,2]] },
    // 37
    { hint: "Suppose G1 is a 0.\nThen G3, G4, G9 and G10 are 1s, since column 7 already has 7 0s. The rest are 1s.\nNow a rule is broken at G3, G4 and G5: Three 1s next to each other are not allowed. So G1 is a 1.",
      set: [[6,1]] },
    // 38
    { hint: "Three 1s next to each other are not allowed.",
      set: [[8,2]] },
    // 39
    { hint: "Three 0s next to each other are not allowed.",
      set: [[22,1]] },
    // 40
    { hint: "Suppose L1 is a 1.\nThen L8, L9, L10 and L14 are 0s, since column 12 already has 7 1s. The rest are 0s.\nNow a rule is broken at L8, L9 and L10: Three 0s next to each other are not allowed. So L1 is a 0.",
      set: [[11,2]] },
    // 41
    { hint: "Suppose G9 is a 0.\nThen G3, G4 and G10 are 1s, since column 7 already has 7 0s. The rest are 1s.\nNow a rule is broken at G3, G4 and G5: Three 1s next to each other are not allowed. So G9 is a 1.",
      set: [[118,1]] },
    // 42
    { hint: "Three 1s next to each other are not allowed.",
      set: [[116,2]] },
    // 43
    { hint: "Three 1s next to each other are not allowed.",
      set: [[119,2]] },
    // 44
    { hint: "Three 0s next to each other are not allowed.",
      set: [[121,1]] },
    // 45
    { hint: "Three 1s next to each other are not allowed.",
      set: [[123,2]] },
    // 46
    { hint: "Three 0s next to each other are not allowed.",
      set: [[125,1]] },
    // 47
    { hint: "Three 1s next to each other are not allowed.",
      set: [[135,2]] },
    // 48
    { hint: "Suppose G10 is a 0.\nThen G3 and G4 are 1s, since column 7 already has 7 0s. The rest are 1s.\nNow a rule is broken at G3, G4 and G5: Three 1s next to each other are not allowed. So G10 is a 1.",
      set: [[132,1]] },
    // 49
    { hint: "Suppose I10 is a 1.\nThen I11, I12 and I13 are 0s, since column 9 already has 7 1s. The rest are 0s.\nNow a rule is broken at I11, I12 and I13: Three 0s next to each other are not allowed. So I10 is a 0.",
      set: [[134,2]] },
    // 50
    { hint: "Three 0s next to each other are not allowed.",
      set: [[148,1]] },
    // 51
    { hint: "Column 9 already has 7 1s. The rest are 0s.",
      set: [[162,2],[176,2]] },
    // 52
    { hint: "Three 0s next to each other are not allowed.",
      set: [[133,1]] },
    // 53
    { hint: "Three 1s next to each other are not allowed.",
      set: [[131,2]] },
    // 54
    { hint: "Three 0s next to each other are not allowed.",
      set: [[136,1]] },
    // 55
    { hint: "Three 1s next to each other are not allowed.",
      set: [[147,2]] },
    // 56
    { hint: "Three 0s next to each other are not allowed.",
      set: [[145,1]] },
    // 57
    { hint: "Three 1s next to each other are not allowed.",
      set: [[143,2]] },
    // 58
    { hint: "Three 0s next to each other are not allowed.",
      set: [[129,1]] },
    // 59
    { hint: "Three 1s next to each other are not allowed.",
      set: [[115,2]] },
    // 60
    { hint: "Three 0s next to each other are not allowed.",
      set: [[171,1]] },
    // 61
    { hint: "Row 9 already has 7 0s. The rest are 1s.",
      set: [[112,1],[114,1]] },
    // 62
    { hint: "Three 1s next to each other are not allowed.",
      set: [[128,2]] },
    // 63
    { hint: "Three 1s next to each other are not allowed.",
      set: [[108,2]] },
    // 64
    { hint: "Three 0s next to each other are not allowed.",
      set: [[109,1]] },
    // 65
    { hint: "Column 12 already has 7 1s. The rest are 0s.",
      set: [[137,2],[193,2]] },
    // 66
    { hint: "Three 0s next to each other are not allowed.",
      set: [[175,1]] },
    // 67
    { hint: "Three 0s next to each other are not allowed.",
      set: [[177,1]] },
    // 68
    { hint: "Three 1s next to each other are not allowed.",
      set: [[163,2]] },
    // 69
    { hint: "Three 0s next to each other are not allowed.",
      set: [[161,1]] },
    // 70
    { hint: "Three 1s next to each other are not allowed.",
      set: [[189,2]] },
    // 71
    { hint: "Three 1s next to each other are not allowed.",
      set: [[159,2]] },
    // 72
    { hint: "Three 0s next to each other are not allowed.",
      set: [[158,1]] },
    // 73
    { hint: "Three 1s next to each other are not allowed.",
      set: [[130,2]] },
    // 74
    { hint: "Three 0s next to each other are not allowed.",
      set: [[102,1]] },
    // 75
    { hint: "Three 1s next to each other are not allowed.",
      set: [[74,2]] },
    // 76
    { hint: "Three 1s next to each other are not allowed.",
      set: [[172,2]] },
    // 77
    { hint: "Three 0s next to each other are not allowed.",
      set: [[75,1]] },
    // 78
    { hint: "Three 1s next to each other are not allowed.",
      set: [[103,2]] },
    // 79
    { hint: "Row 10 already has 7 0s. The rest are 1s.",
      set: [[138,1],[139,1]] },
    // 80
    { hint: "Three 0s next to each other are not allowed.",
      set: [[173,1]] },
    // 81
    { hint: "Three 0s next to each other are not allowed.",
      set: [[187,1]] },
    // 82
    { hint: "Three 1s next to each other are not allowed.",
      set: [[111,2]] },
    // 83
    { hint: "Three 1s next to each other are not allowed.",
      set: [[153,2]] },
    // 84
    { hint: "Suppose J1 is a 0.\nThen J5 and J7 are 1s, since column 10 already has 7 0s. The rest are 1s.\nNow a rule is broken at J5, J6 and J7: Three 1s next to each other are not allowed. So J1 is a 1.",
      set: [[9,1]] },
    // 85
    { hint: "Suppose H2 is a 1.\nThen H3 and H4 are 0s, since column 8 already has 7 1s. The rest are 0s.\nNow a rule is broken at H3, H4 and H5: Three 0s next to each other are not allowed. So H2 is a 0.",
      set: [[21,2]] },
    // 86
    { hint: "Suppose N6 is a 1.\nThen C6 and D6 are 0s, since row 6 already has 7 1s. The rest are 0s.\nNow a rule is broken at C6, D6 and E6: Three 0s next to each other are not allowed. So N6 is a 0.",
      set: [[83,2]] },
    // 87
    { hint: "Three 0s next to each other are not allowed.",
      set: [[97,1]] },
    // 88
    { hint: "Three 1s next to each other are not allowed.",
      set: [[96,2]] },
    // 89
    { hint: "Three 0s next to each other are not allowed.",
      set: [[110,1]] },
    // 90
    { hint: "Row 8 already has 7 1s. The rest are 0s.",
      set: [[98,2]] },
    // 91
    { hint: "Three 0s next to each other are not allowed.",
      set: [[84,1]] },
    // 92
    { hint: "Row 7 already has 7 1s. The rest are 0s.",
      set: [[93,2],[94,2]] },
    // 93
    { hint: "Column 10 already has 7 0s. The rest are 1s.",
      set: [[65,1]] },
    // 94
    { hint: "Three 1s next to each other are not allowed.",
      set: [[66,2]] },
    // 95
    { hint: "Suppose M11 is a 1.\nThen B11 and C11 are 0s, since row 11 already has 7 1s. The rest are 0s.\nNow a rule is broken at B11, C11 and D11: Three 0s next to each other are not allowed. So M11 is a 0.",
      set: [[152,2]] },
    // 96
    { hint: "Three 0s next to each other are not allowed.",
      set: [[166,1]] },
    // 97
    { hint: "Suppose A13 is a 1.\nThen A1 and A2 are 0s, since column 1 already has 7 1s. The rest are 0s.\nNow a rule is broken at A1, A2 and A3: Three 0s next to each other are not allowed. So A13 is a 0.",
      set: [[168,2]] },
    // 98
    { hint: "Suppose N13 is a 0.\nThen B13 and C13 are 1s, since row 13 already has 7 0s. The rest are 1s.\nNow a rule is broken at B13, C13 and D13: Three 1s next to each other are not allowed. So N13 is a 1.",
      set: [[181,1]] },
    // 99
    { hint: "Three 1s next to each other are not allowed.",
      set: [[167,2]] },
    // 100
    { hint: "Row 12 already has 7 0s. The rest are 1s.",
      set: [[155,1],[156,1]] },
    // 101
    { hint: "Three 1s next to each other are not allowed.",
      set: [[141,2]] },
    // 102
    { hint: "Row 11 already has 7 0s. The rest are 1s.",
      set: [[142,1]] },
    // 103
    { hint: "Three 1s next to each other are not allowed.",
      set: [[170,2]] },
    // 104
    { hint: "Row 13 already has 7 0s. The rest are 1s.",
      set: [[169,1]] },
    // 105
    { hint: "Three 1s next to each other are not allowed.",
      set: [[183,2]] },
    // 106
    { hint: "Suppose N1 is a 1.\nThen N2, N4 and N5 are 0s, since column 14 already has 7 1s. The rest are 0s.\nNow a rule is broken at N4, N5 and N6: Three 0s next to each other are not allowed. So N1 is a 0.",
      set: [[13,2]] },
    // 107
    { hint: "Three 0s next to each other are not allowed.",
      set: [[12,1]] },
    // 108
    { hint: "Suppose K1 is a 1.\nThen A1 and B1 are 0s, since row 1 already has 7 1s. The rest are 0s.\nNow a rule is broken at A1, B1 and C1: Three 0s next to each other are not allowed. So K1 is a 0.",
      set: [[10,2]] },
    // 109
    { hint: "Column 11 already has 7 0s. The rest are 1s.",
      set: [[24,1]] },
    // 110
    { hint: "Three 1s next to each other are not allowed.",
      set: [[26,2]] },
    // 111
    { hint: "Three 0s next to each other are not allowed.",
      set: [[54,1]] },
    // 112
    { hint: "Three 1s next to each other are not allowed.",
      set: [[55,2]] },
    // 113
    { hint: "Three 1s next to each other are not allowed.",
      set: [[68,2]] },
    // 114
    { hint: "Column 13 already has 7 0s. The rest are 1s.",
      set: [[194,1]] },
    // 115
    { hint: "Three 0s next to each other are not allowed.",
      set: [[69,1]] },
    // 116
    { hint: "Row 5 already has 7 1s. The rest are 0s.",
      set: [[60,2],[61,2]] },
    // 117
    { hint: "Three 0s next to each other are not allowed.",
      set: [[46,1]] },
    // 118
    { hint: "Column 5 already has 7 1s. The rest are 0s.",
      set: [[186,2]] },
    // 119
    { hint: "Column 6 already has 7 0s. The rest are 1s.",
      set: [[47,1]] },
    // 120
    { hint: "Three 1s next to each other are not allowed.",
      set: [[45,2]] },
    // 121
    { hint: "Three 1s next to each other are not allowed.",
      set: [[48,2]] },
    // 122
    { hint: "Column 7 already has 7 0s. The rest are 1s.",
      set: [[34,1]] },
    // 123
    { hint: "Column 14 already has 7 1s. The rest are 0s.",
      set: [[27,2]] },
    // 124
    { hint: "Suppose A2 is a 0.\nThen B2, C2 and D2 are 1s, since row 2 already has 7 0s. The rest are 1s.\nNow a rule is broken at B2, C2 and D2: Three 1s next to each other are not allowed. So A2 is a 1.",
      set: [[14,1]] },
    // 125
    { hint: "Column 1 already has 7 1s. The rest are 0s.",
      set: [[0,2]] },
    // 126
    { hint: "Row 1 already has 7 0s. The rest are 1s.",
      set: [[1,1]] },
    // 127
    { hint: "Suppose B2 is a 1.\nThen B3 and B4 are 0s, since column 2 already has 7 1s. The rest are 0s.\nNow a rule is broken at B3, B4 and B5: Three 0s next to each other are not allowed. So B2 is a 0.",
      set: [[15,2]] },
    // 128
    { hint: "Row 2 already has 7 0s. The rest are 1s.",
      set: [[16,1],[17,1]] },
    // 129
    { hint: "Three 1s next to each other are not allowed.",
      set: [[31,2]] },
    // 130
    { hint: "Suppose H4 is a 1.\nThen B4 and C4 are 0s, since row 4 already has 7 1s. The rest are 0s.\nNow a rule is broken at B4, C4 and D4: Three 0s next to each other are not allowed. So H4 is a 0.",
      set: [[49,2]] },
    // 131
    { hint: "Column 8 already has 7 0s. The rest are 1s.",
      set: [[35,1]] },
    // 132
    { hint: "Suppose B3 is a 1.\nThen B4 is a 0, since column 2 already has 7 1s. The rest are 0s.\nNow column 8 is the same as another column. So B3 is a 0.",
      set: [[29,2]] },
    // 133
    { hint: "Column 2 already has 7 0s. The rest are 1s.",
      set: [[43,1]] },
    // 134
    { hint: "Row 3 already has 7 0s. The rest are 1s.",
      set: [[30,1]] },
    // 135
    { hint: "Three 1s next to each other are not allowed.",
      set: [[44,2]] },
    // 136
    { hint: "Three 0s next to each other are not allowed.",
      set: [[72,1]] },
    // 137
    { hint: "Column 3 already has 7 1s. The rest are 0s.",
      set: [[184,2]] },
    // 138
    { hint: "Row 6 already has 7 1s. The rest are 0s.",
      set: [[73,2]] },
    // 139
    { hint: "Column 4 already has 7 0s. The rest are 1s.",
      set: [[185,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
