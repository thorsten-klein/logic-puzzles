// Binairo, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('binairo', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiYmluYWlybyIsImQiOnsibiI6MTQsImciOiIxMjAwMDEwMjAyMTAwMDAwMDAwMDEwMDAxMDIwMDAxMDAwMDIwMjAwMDEwMDEwMDAwMjEwMDAwMDAyMDAxMDAwMDAyMDAwMDAwMDAwMTAwMTAwMjAwMDAyMDAwMjAwMjAwMDEyMDAwMDAwMDEwMDIxMDAwMDIwMDAwMDEwMjAwMDEwMDAyMDAxMDIwMDEwMDIwMTAwMDAwMDAwMDAwMjAwMDAwMDAxMDAxMDAwMDAwMjAyMDAwMDAwMDAwMDIwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "Three 0s next to each other are not allowed.",
      set: [[8,1]] },
    // 2
    { hint: "Three 1s next to each other are not allowed.",
      set: [[154,2]] },
    // 3
    { hint: "Three 0s next to each other are not allowed.",
      set: [[36,1]] },
    // 4
    { hint: "Three 1s next to each other are not allowed.",
      set: [[16,2]] },
    // 5
    { hint: "Three 1s next to each other are not allowed.",
      set: [[58,2]] },
    // 6
    { hint: "Three 0s next to each other are not allowed.",
      set: [[129,1]] },
    // 7
    { hint: "Three 0s next to each other are not allowed.",
      set: [[171,1]] },
    // 8
    { hint: "Three 0s next to each other are not allowed.",
      set: [[56,1]] },
    // 9
    { hint: "Three 0s next to each other are not allowed.",
      set: [[59,1]] },
    // 10
    { hint: "Three 1s next to each other are not allowed.",
      set: [[61,2]] },
    // 11
    { hint: "Three 0s next to each other are not allowed.",
      set: [[21,1]] },
    // 12
    { hint: "Three 1s next to each other are not allowed.",
      set: [[19,2]] },
    // 13
    { hint: "Three 1s next to each other are not allowed.",
      set: [[22,2]] },
    // 14
    { hint: "Three 0s next to each other are not allowed.",
      set: [[63,1]] },
    // 15
    { hint: "Three 1s next to each other are not allowed.",
      set: [[64,2]] },
    // 16
    { hint: "Three 0s next to each other are not allowed.",
      set: [[65,1]] },
    // 17
    { hint: "Three 1s next to each other are not allowed.",
      set: [[127,2]] },
    // 18
    { hint: "Three 0s next to each other are not allowed.",
      set: [[113,1]] },
    // 19
    { hint: "Three 1s next to each other are not allowed.",
      set: [[130,2]] },
    // 20
    { hint: "Three 0s next to each other are not allowed.",
      set: [[102,1]] },
    // 21
    { hint: "Three 0s next to each other are not allowed.",
      set: [[144,1]] },
    // 22
    { hint: "Three 0s next to each other are not allowed.",
      set: [[131,1]] },
    // 23
    { hint: "Three 1s next to each other are not allowed.",
      set: [[117,2]] },
    // 24
    { hint: "Three 1s next to each other are not allowed.",
      set: [[159,2]] },
    // 25
    { hint: "Three 0s next to each other are not allowed.",
      set: [[115,1]] },
    // 26
    { hint: "Three 1s next to each other are not allowed.",
      set: [[101,2]] },
    // 27
    { hint: "Three 0s next to each other are not allowed.",
      set: [[73,1]] },
    // 28
    { hint: "Three 1s next to each other are not allowed.",
      set: [[45,2]] },
    // 29
    { hint: "Three 0s next to each other are not allowed.",
      set: [[100,1]] },
    // 30
    { hint: "Three 1s next to each other are not allowed.",
      set: [[114,2]] },
    // 31
    { hint: "Three 0s next to each other are not allowed.",
      set: [[118,1]] },
    // 32
    { hint: "Three 0s next to each other are not allowed.",
      set: [[23,1]] },
    // 33
    { hint: "Three 1s next to each other are not allowed.",
      set: [[25,2]] },
    // 34
    { hint: "Three 0s next to each other are not allowed.",
      set: [[27,1]] },
    // 35
    { hint: "Three 1s next to each other are not allowed.",
      set: [[51,2]] },
    // 36
    { hint: "Three 1s next to each other are not allowed.",
      set: [[93,2]] },
    // 37
    { hint: "Three 0s next to each other are not allowed.",
      set: [[92,1]] },
    // 38
    { hint: "Three 0s next to each other are not allowed.",
      set: [[95,1]] },
    // 39
    { hint: "Three 1s next to each other are not allowed.",
      set: [[121,2]] },
    // 40
    { hint: "Three 1s next to each other are not allowed.",
      set: [[146,2]] },
    // 41
    { hint: "Three 0s next to each other are not allowed.",
      set: [[160,1]] },
    // 42
    { hint: "Three 1s next to each other are not allowed.",
      set: [[38,2]] },
    // 43
    { hint: "Three 0s next to each other are not allowed.",
      set: [[39,1]] },
    // 44
    { hint: "Three 1s next to each other are not allowed.",
      set: [[40,2]] },
    // 45
    { hint: "Three 0s next to each other are not allowed.",
      set: [[52,1]] },
    // 46
    { hint: "Three 0s next to each other are not allowed.",
      set: [[80,1]] },
    // 47
    { hint: "Three 1s next to each other are not allowed.",
      set: [[78,2]] },
    // 48
    { hint: "Three 1s next to each other are not allowed.",
      set: [[81,2]] },
    // 49
    { hint: "Three 0s next to each other are not allowed.",
      set: [[83,1]] },
    // 50
    { hint: "Three 0s next to each other are not allowed.",
      set: [[158,1]] },
    // 51
    { hint: "Three 1s next to each other are not allowed.",
      set: [[172,2]] },
    // 52
    { hint: "Three 0s next to each other are not allowed.",
      set: [[176,1]] },
    // 53
    { hint: "Three 0s next to each other are not allowed.",
      set: [[12,1]] },
    // 54
    { hint: "Three 1s next to each other are not allowed.",
      set: [[11,2]] },
    // 55
    { hint: "Three 0s next to each other are not allowed.",
      set: [[54,1]] },
    // 56
    { hint: "Three 1s next to each other are not allowed.",
      set: [[53,2]] },
    // 57
    { hint: "Three 0s next to each other are not allowed.",
      set: [[67,1]] },
    // 58
    { hint: "Three 0s next to each other are not allowed.",
      set: [[96,1]] },
    // 59
    { hint: "Three 1s next to each other are not allowed.",
      set: [[97,2]] },
    // 60
    { hint: "Three 0s next to each other are not allowed.",
      set: [[138,1]] },
    // 61
    { hint: "Three 1s next to each other are not allowed.",
      set: [[13,2]] },
    // 62
    { hint: "Three 1s next to each other are not allowed.",
      set: [[55,2]] },
    // 63
    { hint: "Suppose J14 is a 0.\nThen J11 and J12 are 1s, since column 10 already has 7 0s. The rest are 1s.\nNow a rule is broken at J10, J11 and J12: Three 1s next to each other are not allowed.\nThat is not possible, so J14 must be a 1.",
      set: [[191,1]] },
    // 64
    { hint: "Suppose L13 is a 1.\nThen L11 and L14 are 0s, since three 1s next to each other are not allowed.\nThen L8 and L9 are 1s, since column 12 already has 7 0s. The rest are 1s.\nNow a rule is broken at L7, L8 and L9: Three 1s next to each other are not allowed.\nThat is not possible, so L13 must be a 0.",
      set: [[179,2]] },
    // 65
    { hint: "Three 0s next to each other are not allowed.",
      set: [[178,1]] },
    // 66
    { hint: "Suppose L11 is a 0.\nThen L8, L9 and L14 are 1s, since column 12 already has 7 0s. The rest are 1s.\nNow a rule is broken at L7, L8 and L9: Three 1s next to each other are not allowed.\nThat is not possible, so L11 must be a 1.",
      set: [[151,1]] },
    // 67
    { hint: "Suppose L14 is a 0.\nThen L8 and L9 are 1s, since column 12 already has 7 0s. The rest are 1s.\nNow a rule is broken at L7, L8 and L9: Three 1s next to each other are not allowed.\nThat is not possible, so L14 must be a 1.",
      set: [[193,1]] },
    // 68
    { hint: "Three 1s next to each other are not allowed.",
      set: [[192,2]] },
    // 69
    { hint: "Suppose L8 is a 0.\nThen K8 is a 1, since three 0s next to each other are not allowed.\nThen K10, K11 and K12 are 0s, since column 11 already has 7 1s. The rest are 0s.\nNow a rule is broken at K10, K11 and K12: Three 1s next to each other are not allowed.\nThat is not possible, so L8 must be a 1.",
      set: [[109,1]] },
    // 70
    { hint: "Three 1s next to each other are not allowed.",
      set: [[108,2]] },
    // 71
    { hint: "Column 12 already has 7 1s. The rest are 0s.",
      set: [[123,2]] },
    // 72
    { hint: "Three 0s next to each other are not allowed.",
      set: [[125,1]] },
    // 73
    { hint: "Three 1s next to each other are not allowed.",
      set: [[139,2]] },
    // 74
    { hint: "Suppose A9 is a 0.\nThen H9 and I9 are 1s, since row 9 already has 7 0s. The rest are 1s.\nNow a rule is broken at G9, H9 and I9: Three 1s next to each other are not allowed.\nThat is not possible, so A9 must be a 1.",
      set: [[112,1]] },
    // 75
    { hint: "Three 1s next to each other are not allowed.",
      set: [[84,2]] },
    // 76
    { hint: "Three 1s next to each other are not allowed.",
      set: [[126,2]] },
    // 77
    { hint: "Suppose H10 is a 0.\nThen I10 and K10 are 1s, since row 10 already has 7 0s. The rest are 1s.\nNow a rule is broken at I10, J10 and K10: Three 1s next to each other are not allowed.\nThat is not possible, so H10 must be a 1.",
      set: [[133,1]] },
    // 78
    { hint: "Three 1s next to each other are not allowed.",
      set: [[134,2]] },
    // 79
    { hint: "Row 10 already has 7 0s. The rest are 1s.",
      set: [[136,1]] },
    // 80
    { hint: "Column 11 already has 7 1s. The rest are 0s.",
      set: [[150,2],[164,2]] },
    // 81
    { hint: "Suppose F8 is a 1.\nThen G8, H8 and I8 are 0s, since row 8 already has 7 1s. The rest are 0s.\nNow a rule is broken at G8, H8 and I8: Three 1s next to each other are not allowed.\nThat is not possible, so F8 must be a 0.",
      set: [[103,2]] },
    // 82
    { hint: "Three 0s next to each other are not allowed.",
      set: [[89,1]] },
    // 83
    { hint: "Suppose I8 is a 1.\nThen G8 and H8 are 0s, since row 8 already has 7 1s. The rest are 0s.\nNow a rule is broken at F8, G8 and H8: Three 1s next to each other are not allowed.\nThat is not possible, so I8 must be a 0.",
      set: [[106,2]] },
    // 84
    { hint: "Three 0s next to each other are not allowed.",
      set: [[120,1]] },
    // 85
    { hint: "Row 9 already has 7 1s. The rest are 0s.",
      set: [[119,2]] },
    // 86
    { hint: "Three 0s next to each other are not allowed.",
      set: [[105,1]] },
    // 87
    { hint: "Row 8 already has 7 1s. The rest are 0s.",
      set: [[104,2]] },
    // 88
    { hint: "Suppose I14 is a 1.\nThen I11 and I12 are 0s, since column 9 already has 7 1s. The rest are 0s.\nNow a rule is broken at I10, I11 and I12: Three 1s next to each other are not allowed.\nThat is not possible, so I14 must be a 0.",
      set: [[190,2]] },
    // 89
    { hint: "Three 0s next to each other are not allowed.",
      set: [[189,1]] },
    // 90
    { hint: "Suppose H6 is a 0.\nThen H11 and H12 are 1s, since column 8 already has 7 0s. The rest are 1s.\nNow a rule is broken at H10, H11 and H12: Three 1s next to each other are not allowed.\nThat is not possible, so H6 must be a 1.",
      set: [[77,1]] },
    // 91
    { hint: "Three 1s next to each other are not allowed.",
      set: [[75,2]] },
    // 92
    { hint: "Three 0s next to each other are not allowed.",
      set: [[47,1]] },
    // 93
    { hint: "Suppose A6 is a 1.\nThen A2, A3, A4 and A14 are 0s, since column 1 already has 7 1s. The rest are 0s.\nNow a rule is broken at A2, A3 and A4: Three 1s next to each other are not allowed.\nThat is not possible, so A6 must be a 0.",
      set: [[70,2]] },
    // 94
    { hint: "Suppose A14 is a 1.\nThen A2, A3 and A4 are 0s, since column 1 already has 7 1s. The rest are 0s.\nNow a rule is broken at A2, A3 and A4: Three 1s next to each other are not allowed.\nThat is not possible, so A14 must be a 0.",
      set: [[182,2]] },
    // 95
    { hint: "Suppose E6 is a 1.\nThen E4 and E7 are 0s, since three 1s next to each other are not allowed.\nThen B6 and C6 are 0s, since row 6 already has 7 1s. The rest are 0s.\nNow a rule is broken at A6, B6 and C6: Three 1s next to each other are not allowed.\nThat is not possible, so E6 must be a 0.",
      set: [[74,2]] },
    // 96
    { hint: "Suppose C6 is a 1.\nThen C7 is a 0, since three 1s next to each other are not allowed.\nThen B6 is a 0, since row 6 already has 7 1s. The rest are 0s.\nThen B7, E7 and G7 are 1s, since row 7 already has 7 0s. The rest are 1s.\nNow a rule is broken at E7, F7 and G7: Three 1s next to each other are not allowed.\nThat is not possible, so C6 must be a 0.",
      set: [[72,2]] },
    // 97
    { hint: "Three 0s next to each other are not allowed.",
      set: [[86,1]] },
    // 98
    { hint: "Row 6 already has 7 0s. The rest are 1s.",
      set: [[71,1]] },
    // 99
    { hint: "Suppose B7 is a 0.\nThen E7 and G7 are 1s, since row 7 already has 7 0s. The rest are 1s.\nNow a rule is broken at E7, F7 and G7: Three 1s next to each other are not allowed.\nThat is not possible, so B7 must be a 1.",
      set: [[85,1]] },
    // 100
    { hint: "Suppose H11 is a 0.\nThen H12 is a 1, since column 8 already has 7 0s. The rest are 1s.\nThen I11 is a 1, since three 0s next to each other are not allowed.\nThen I12 is a 0, since three 1s next to each other are not allowed.\nThen J12 is a 1, since three 0s next to each other are not allowed.\nThen J11 is a 0, since column 10 already has 7 1s. The rest are 0s.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H11 must be a 1.",
      set: [[147,1]] },
    // 101
    { hint: "Column 8 already has 7 1s. The rest are 0s.",
      set: [[161,2]] },
    // 102
    { hint: "Suppose I11 is a 0.\nThen I12 is a 1, since column 9 already has 7 0s. The rest are 1s.\nThen J11 is a 1, since three 0s next to each other are not allowed.\nThen J12 is a 0, since column 10 already has 7 1s. The rest are 0s.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I11 must be a 1.",
      set: [[148,1]] },
    // 103
    { hint: "Column 9 already has 7 1s. The rest are 0s.",
      set: [[162,2]] },
    // 104
    { hint: "Three 1s next to each other are not allowed.",
      set: [[149,2]] },
    // 105
    { hint: "Column 10 already has 7 0s. The rest are 1s.",
      set: [[163,1]] },
    // 106
    { hint: "Suppose M11 is a 1.\nThen B11, C11 and N11 are 0s, since row 11 already has 7 1s. The rest are 0s.\nNow a rule is broken at B11, C11 and D11: Three 1s next to each other are not allowed.\nThat is not possible, so M11 must be a 0.",
      set: [[152,2]] },
    // 107
    { hint: "Suppose N11 is a 1.\nThen B11 and C11 are 0s, since row 11 already has 7 1s. The rest are 0s.\nNow a rule is broken at B11, C11 and D11: Three 1s next to each other are not allowed.\nThat is not possible, so N11 must be a 0.",
      set: [[153,2]] },
    // 108
    { hint: "Three 0s next to each other are not allowed.",
      set: [[167,1]] },
    // 109
    { hint: "Three 1s next to each other are not allowed.",
      set: [[166,2]] },
    // 110
    { hint: "Row 12 already has 7 0s. The rest are 1s.",
      set: [[155,1],[156,1]] },
    // 111
    { hint: "Three 1s next to each other are not allowed.",
      set: [[142,2]] },
    // 112
    { hint: "Row 11 already has 7 0s. The rest are 1s.",
      set: [[141,1]] },
    // 113
    { hint: "Three 1s next to each other are not allowed.",
      set: [[169,2]] },
    // 114
    { hint: "Column 13 already has 7 0s. The rest are 1s.",
      set: [[68,1],[180,1],[194,1]] },
    // 115
    { hint: "Row 5 already has 7 1s. The rest are 0s.",
      set: [[62,2],[69,2]] },
    // 116
    { hint: "Three 1s next to each other are not allowed.",
      set: [[195,2]] },
    // 117
    { hint: "Column 14 already has 7 0s. The rest are 1s.",
      set: [[181,1]] },
    // 118
    { hint: "Suppose C13 is a 1.\nThen C1 and C14 are 0s, since column 3 already has 7 1s. The rest are 0s.\nThen F13 and G13 are 0s, since row 13 already has 7 1s. The rest are 0s.\nNow a rule is broken at E13, F13 and G13: Three 1s next to each other are not allowed.\nThat is not possible, so C13 must be a 0.",
      set: [[170,2]] },
    // 119
    { hint: "Suppose F3 is a 0.\nThen G3 is a 1, since three 0s next to each other are not allowed.\nThen F13 and F14 are 1s, since column 6 already has 7 0s. The rest are 1s.\nThen G1 and G4 are 0s, since three 1s next to each other are not allowed.\nThen G13 is a 0, since row 13 already has 7 1s. The rest are 0s.\nNow a rule is broken at G1, G2, G3, G4, G5, G6, G7, G8, G9, G10, G11, G12, G13 and G14: Column 7 already has 7 1s. The rest are 0s.\nThat is not possible, so F3 must be a 1.",
      set: [[33,1]] },
    // 120
    { hint: "Suppose A4 is a 1.\nThen A2 and A3 are 0s, since column 1 already has 7 1s. The rest are 0s.\nThen B2 is a 1, since three 0s next to each other are not allowed.\nThen B4 is a 0, since three 1s next to each other are not allowed.\nThen B3 is a 1, since three 0s next to each other are not allowed.\nThen D3 is a 0, since three 1s next to each other are not allowed.\nThen D2 is a 1, since three 0s next to each other are not allowed.\nThen E2 is a 0, since row 2 already has 7 1s. The rest are 0s.\nThen B14 is a 0, since column 2 already has 7 1s. The rest are 0s.\nThen C14 is a 1, since three 0s next to each other are not allowed.\nThen C1 is a 0, since column 3 already has 7 1s. The rest are 0s.\nThen D1 is a 1, since three 0s next to each other are not allowed.\nThen E1 is a 0, since three 1s next to each other are not allowed.\nThen D14 is a 0, since column 4 already has 7 1s. The rest are 0s.\nThen E3 is a 1, since three 0s next to each other are not allowed.\nThen E4 is a 0, since three 1s next to each other are not allowed.\nThen E14 and F14 are 1s, since row 14 already has 7 0s. The rest are 1s.\nThen G1 is a 1, since row 1 already has 7 0s. The rest are 1s.\nThen G3 is a 0, since row 3 already has 7 1s. The rest are 0s.\nThen G4 is a 1, since row 4 already has 7 0s. The rest are 1s.\nThen E7 is a 1, since column 5 already has 7 0s. The rest are 1s.\nThen F13 is a 0, since column 6 already has 7 1s. The rest are 0s.\nThen G7 is a 0, since row 7 already has 7 1s. The rest are 0s.\nThen G13 is a 1, since column 7 already has 7 0s. The rest are 1s.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a 0.",
      set: [[42,2]] },
    // 121
    { hint: "Suppose B4 is a 0.\nThen B3 is a 1, since three 0s next to each other are not allowed.\nThen A3 and D3 are 0s, since three 1s next to each other are not allowed.\nThen E4 and G4 are 1s, since row 4 already has 7 0s. The rest are 1s.\nNow a rule is broken at E4, F4 and G4: Three 1s next to each other are not allowed.\nThat is not possible, so B4 must be a 1.",
      set: [[43,1]] },
    // 122
    { hint: "Suppose B14 is a 1.\nThen B2 and B3 are 0s, since column 2 already has 7 1s. The rest are 0s.\nNow a rule is broken at B1, B2 and B3: Three 1s next to each other are not allowed.\nThat is not possible, so B14 must be a 0.",
      set: [[183,2]] },
    // 123
    { hint: "Three 0s next to each other are not allowed.",
      set: [[184,1]] },
    // 124
    { hint: "Column 3 already has 7 1s. The rest are 0s.",
      set: [[2,2]] },
    // 125
    { hint: "Three 0s next to each other are not allowed.",
      set: [[3,1]] },
    // 126
    { hint: "Three 1s next to each other are not allowed.",
      set: [[4,2]] },
    // 127
    { hint: "Row 1 already has 7 0s. The rest are 1s.",
      set: [[6,1]] },
    // 128
    { hint: "Three 1s next to each other are not allowed.",
      set: [[34,2]] },
    // 129
    { hint: "Three 0s next to each other are not allowed.",
      set: [[48,1]] },
    // 130
    { hint: "Row 4 already has 7 1s. The rest are 0s.",
      set: [[46,2]] },
    // 131
    { hint: "Suppose D14 is a 1.\nThen D2 and D3 are 0s, since column 4 already has 7 1s. The rest are 0s.\nNow a rule is broken at D2, D3 and D4: Three 1s next to each other are not allowed.\nThat is not possible, so D14 must be a 0.",
      set: [[185,2]] },
    // 132
    { hint: "Row 14 already has 7 0s. The rest are 1s.",
      set: [[186,1],[187,1]] },
    // 133
    { hint: "Column 6 already has 7 1s. The rest are 0s.",
      set: [[173,2]] },
    // 134
    { hint: "Row 13 already has 7 0s. The rest are 1s.",
      set: [[174,1]] },
    // 135
    { hint: "Column 7 already has 7 1s. The rest are 0s.",
      set: [[90,2]] },
    // 136
    { hint: "Row 7 already has 7 0s. The rest are 1s.",
      set: [[88,1]] },
    // 137
    { hint: "Suppose E2 is a 0.\nThen D2 is a 1, since three 0s next to each other are not allowed.\nThen D3 is a 0, since column 4 already has 7 1s. The rest are 0s.\nThen E3 is a 1, since column 5 already has 7 0s. The rest are 1s.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a 1.",
      set: [[18,1]] },
    // 138
    { hint: "Column 5 already has 7 1s. The rest are 0s.",
      set: [[32,2]] },
    // 139
    { hint: "Suppose D2 is a 1.\nThen A2 and B2 are 0s, since row 2 already has 7 1s. The rest are 0s.\nNow a rule is broken at A2, B2 and C2: Three 1s next to each other are not allowed.\nThat is not possible, so D2 must be a 0.",
      set: [[17,2]] },
    // 140
    { hint: "Three 0s next to each other are not allowed.",
      set: [[15,1]] },
    // 141
    { hint: "Row 2 already has 7 1s. The rest are 0s.",
      set: [[14,2]] },
    // 142
    { hint: "Column 1 already has 7 0s. The rest are 1s.",
      set: [[28,1]] },
    // 143
    { hint: "Column 2 already has 7 1s. The rest are 0s.",
      set: [[29,2]] },
    // 144
    { hint: "Row 3 already has 7 0s. The rest are 1s.",
      set: [[31,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
