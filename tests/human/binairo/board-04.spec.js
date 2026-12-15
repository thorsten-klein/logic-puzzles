// Binairo, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('binairo', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiYmluYWlybyIsImQiOnsibiI6MTIsImciOiIwMDIyMDIyMDAyMDAwMDAyMDAwMDEyMDAxMDAwMDAwMDAwMDAwMjAwMjAyMDAwMDAwMDAwMDAwMDEwMDExMDAyMDAwMDAwMDAwMDAyMDAxMDAwMDIwMDAwMDEwMTAwMTAyMDAwMDAwMDEwMDAwMjAwMDAxMDEwMDAxMDIwMDEwMDAyMDAwMDIwMDAwMDEwMDAifX0',
  steps: [
    // 1
    { hint: "Three 0s next to each other are not allowed.",
      set: [[1,1]] },
    // 2
    { hint: "Three 0s next to each other are not allowed.",
      set: [[4,1]] },
    // 3
    { hint: "Three 0s next to each other are not allowed.",
      set: [[7,1]] },
    // 4
    { hint: "Three 0s next to each other are not allowed.",
      set: [[110,1]] },
    // 5
    { hint: "Three 0s next to each other are not allowed.",
      set: [[41,1]] },
    // 6
    { hint: "Three 0s next to each other are not allowed.",
      set: [[27,1]] },
    // 7
    { hint: "Three 0s next to each other are not allowed.",
      set: [[51,1]] },
    // 8
    { hint: "Three 1s next to each other are not allowed.",
      set: [[39,2]] },
    // 9
    { hint: "Three 0s next to each other are not allowed.",
      set: [[38,1]] },
    // 10
    { hint: "Three 0s next to each other are not allowed.",
      set: [[87,1]] },
    // 11
    { hint: "Three 1s next to each other are not allowed.",
      set: [[88,2]] },
    // 12
    { hint: "Three 1s next to each other are not allowed.",
      set: [[90,2]] },
    // 13
    { hint: "Three 1s next to each other are not allowed.",
      set: [[92,2]] },
    // 14
    { hint: "Three 1s next to each other are not allowed.",
      set: [[128,2]] },
    // 15
    { hint: "Three 1s next to each other are not allowed.",
      set: [[115,2]] },
    // 16
    { hint: "Three 0s next to each other are not allowed.",
      set: [[33,1]] },
    // 17
    { hint: "Three 0s next to each other are not allowed.",
      set: [[127,1]] },
    // 18
    { hint: "Three 1s next to each other are not allowed.",
      set: [[126,2]] },
    // 19
    { hint: "Three 0s next to each other are not allowed.",
      set: [[130,1]] },
    // 20
    { hint: "Suppose D9 is a 0.\nThen D10, D11 and D12 are 1s, since column 4 already has 6 0s. The rest are 1s.\nNow a rule is broken at D10, D11 and D12: Three 1s next to each other are not allowed.\nThat is not possible, so D9 must be a 1.",
      set: [[99,1]] },
    // 21
    { hint: "Three 1s next to each other are not allowed.",
      set: [[111,2]] },
    // 22
    { hint: "Column 4 already has 6 0s. The rest are 1s.",
      set: [[123,1],[135,1]] },
    // 23
    { hint: "Three 1s next to each other are not allowed.",
      set: [[124,2]] },
    // 24
    { hint: "Suppose I1 is a 1.\nThen I3, I4, I6 and I7 are 0s, since column 9 already has 6 1s. The rest are 0s.\nNow a rule is broken at I6, I7 and I8: Three 1s next to each other are not allowed.\nThat is not possible, so I1 must be a 0.",
      set: [[8,2]] },
    // 25
    { hint: "Row 1 already has 6 0s. The rest are 1s.",
      set: [[0,1],[10,1],[11,1]] },
    // 26
    { hint: "Three 1s next to each other are not allowed.",
      set: [[12,2]] },
    // 27
    { hint: "Suppose I4 is a 1.\nThen I3, I6 and I7 are 0s, since column 9 already has 6 1s. The rest are 0s.\nNow a rule is broken at I6, I7 and I8: Three 1s next to each other are not allowed.\nThat is not possible, so I4 must be a 0.",
      set: [[44,2]] },
    // 28
    { hint: "Three 0s next to each other are not allowed.",
      set: [[43,1]] },
    // 29
    { hint: "Suppose A4 is a 0.\nThen J4, K4 and L4 are 1s, since row 4 already has 6 0s. The rest are 1s.\nNow a rule is broken at J4, K4 and L4: Three 1s next to each other are not allowed.\nThat is not possible, so A4 must be a 1.",
      set: [[36,1]] },
    // 30
    { hint: "Three 1s next to each other are not allowed.",
      set: [[48,2]] },
    // 31
    { hint: "Suppose A7 is a 1.\nThen A8, A10 and A12 are 0s, since column 1 already has 6 1s. The rest are 0s.\nNow a rule is broken at A8, A9 and A10: Three 1s next to each other are not allowed.\nThat is not possible, so A7 must be a 0.",
      set: [[72,2]] },
    // 32
    { hint: "Three 0s next to each other are not allowed.",
      set: [[84,1]] },
    // 33
    { hint: "Column 1 already has 6 1s. The rest are 0s.",
      set: [[108,2],[132,2]] },
    // 34
    { hint: "Three 0s next to each other are not allowed.",
      set: [[133,1]] },
    // 35
    { hint: "Suppose I3 is a 1.\nThen H3 and K3 are 0s, since three 1s next to each other are not allowed.\nThen I6 and I7 are 0s, since column 9 already has 6 1s. The rest are 0s.\nNow a rule is broken at I6, I7 and I8: Three 1s next to each other are not allowed.\nThat is not possible, so I3 must be a 0.",
      set: [[32,2]] },
    // 36
    { hint: "Suppose B9 is a 0.\nThen B8 and B11 are 1s, since three 0s next to each other are not allowed.\nThen C8, J8 and L8 are 0s, since row 8 already has 6 1s. The rest are 0s.\nThen C9 is a 1, since three 0s next to each other are not allowed.\nThen E9 is a 0, since three 1s next to each other are not allowed.\nThen L11 is a 0, since row 11 already has 6 1s. The rest are 0s.\nThen L6, L9, E7 and E10 are 1s, since three 0s next to each other are not allowed.\nThen F7, F10 and L4 are 0s, since three 1s next to each other are not allowed.\nThen J4 and K4 are 1s, since row 4 already has 6 0s. The rest are 1s.\nThen J5 is a 0, since three 1s next to each other are not allowed.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B9 must be a 1.",
      set: [[97,1]] },
    // 37
    { hint: "Three 1s next to each other are not allowed.",
      set: [[98,2]] },
    // 38
    { hint: "Suppose C2 is a 0.\nThen B2 and E2 are 1s, since three 0s next to each other are not allowed.\nThen B3 is a 0, since three 1s next to each other are not allowed.\nThen B5 and C3 are 1s, since three 0s next to each other are not allowed.\nThen C5 and E3 are 0s, since three 1s next to each other are not allowed.\nThen E5 is a 1, since three 0s next to each other are not allowed.\nThen C6, C7 and C8 are 1s, since column 3 already has 6 0s. The rest are 1s.\nNow a rule is broken at C6, C7 and C8: Three 1s next to each other are not allowed.\nThat is not possible, so C2 must be a 1.",
      set: [[14,1]] },
    // 39
    { hint: "Three 1s next to each other are not allowed.",
      set: [[26,2]] },
    // 40
    { hint: "Suppose C5 is a 0.\nThen C6, C7 and C8 are 1s, since column 3 already has 6 0s. The rest are 1s.\nNow a rule is broken at C6, C7 and C8: Three 1s next to each other are not allowed.\nThat is not possible, so C5 must be a 1.",
      set: [[50,1]] },
    // 41
    { hint: "Three 1s next to each other are not allowed.",
      set: [[62,2]] },
    // 42
    { hint: "Column 3 already has 6 0s. The rest are 1s.",
      set: [[74,1],[86,1]] },
    // 43
    { hint: "Three 1s next to each other are not allowed.",
      set: [[49,2]] },
    // 44
    { hint: "Three 0s next to each other are not allowed.",
      set: [[25,1]] },
    // 45
    { hint: "Three 1s next to each other are not allowed.",
      set: [[13,2]] },
    // 46
    { hint: "Three 0s next to each other are not allowed.",
      set: [[61,1]] },
    // 47
    { hint: "Three 1s next to each other are not allowed.",
      set: [[52,2]] },
    // 48
    { hint: "Three 0s next to each other are not allowed.",
      set: [[28,1]] },
    // 49
    { hint: "Three 1s next to each other are not allowed.",
      set: [[29,2]] },
    // 50
    { hint: "Three 1s next to each other are not allowed.",
      set: [[16,2]] },
    // 51
    { hint: "Three 0s next to each other are not allowed.",
      set: [[17,1]] },
    // 52
    { hint: "Three 0s next to each other are not allowed.",
      set: [[64,1]] },
    // 53
    { hint: "Row 8 already has 6 1s. The rest are 0s.",
      set: [[85,2],[93,2],[95,2]] },
    // 54
    { hint: "Three 0s next to each other are not allowed.",
      set: [[71,1]] },
    // 55
    { hint: "Three 1s next to each other are not allowed.",
      set: [[47,2]] },
    // 56
    { hint: "Row 4 already has 6 0s. The rest are 1s.",
      set: [[45,1],[46,1]] },
    // 57
    { hint: "Three 1s next to each other are not allowed.",
      set: [[57,2]] },
    // 58
    { hint: "Three 0s next to each other are not allowed.",
      set: [[107,1]] },
    // 59
    { hint: "Suppose K2 is a 0.\nThen G2, H2 and L2 are 1s, since row 2 already has 6 0s. The rest are 1s.\nNow a rule is broken at F2, G2 and H2: Three 1s next to each other are not allowed.\nThat is not possible, so K2 must be a 1.",
      set: [[22,1]] },
    // 60
    { hint: "Three 1s next to each other are not allowed.",
      set: [[34,2]] },
    // 61
    { hint: "Suppose L2 is a 0.\nThen G2 and H2 are 1s, since row 2 already has 6 0s. The rest are 1s.\nNow a rule is broken at F2, G2 and H2: Three 1s next to each other are not allowed.\nThat is not possible, so L2 must be a 1.",
      set: [[23,1]] },
    // 62
    { hint: "Three 1s next to each other are not allowed.",
      set: [[35,2]] },
    // 63
    { hint: "Suppose K12 is a 1.\nThen K5, K6, K7, K9 and K10 are 0s, since column 11 already has 6 1s. The rest are 0s.\nNow a rule is broken at K5, K6 and K7: Three 1s next to each other are not allowed.\nThat is not possible, so K12 must be a 0.",
      set: [[142,2]] },
    // 64
    { hint: "Suppose K9 is a 1.\nThen J9 is a 0, since three 1s next to each other are not allowed.\nThen J6, J7, J10 and J12 are 1s, since column 10 already has 6 0s. The rest are 1s.\nThen K5, K6, K7 and K10 are 0s, since column 11 already has 6 1s. The rest are 0s.\nNow a rule is broken at K5, K6 and K7: Three 1s next to each other are not allowed.\nThat is not possible, so K9 must be a 0.",
      set: [[106,2]] },
    // 65
    { hint: "Suppose K10 is a 1.\nThen J10 is a 0, since three 1s next to each other are not allowed.\nThen J6, J7, J9 and J12 are 1s, since column 10 already has 6 0s. The rest are 1s.\nThen K5, K6 and K7 are 0s, since column 11 already has 6 1s. The rest are 0s.\nNow a rule is broken at K5, K6 and K7: Three 1s next to each other are not allowed.\nThat is not possible, so K10 must be a 0.",
      set: [[118,2]] },
    // 66
    { hint: "Suppose J10 is a 0.\nThen E10, F10 and L10 are 1s, since row 10 already has 6 0s. The rest are 1s.\nNow a rule is broken at E10, F10 and G10: Three 1s next to each other are not allowed.\nThat is not possible, so J10 must be a 1.",
      set: [[117,1]] },
    // 67
    { hint: "Suppose L10 is a 0.\nThen E10 and F10 are 1s, since row 10 already has 6 0s. The rest are 1s.\nNow a rule is broken at E10, F10 and G10: Three 1s next to each other are not allowed.\nThat is not possible, so L10 must be a 1.",
      set: [[119,1]] },
    // 68
    { hint: "Column 12 already has 6 1s. The rest are 0s.",
      set: [[131,2],[143,2]] },
    // 69
    { hint: "Row 11 already has 6 0s. The rest are 1s.",
      set: [[121,1]] },
    // 70
    { hint: "Column 2 already has 6 1s. The rest are 0s.",
      set: [[73,2]] },
    // 71
    { hint: "Three 0s next to each other are not allowed.",
      set: [[141,1]] },
    // 72
    { hint: "Three 1s next to each other are not allowed.",
      set: [[139,2]] },
    // 73
    { hint: "Suppose G12 is a 0.\nThen E12 and F12 are 1s, since row 12 already has 6 0s. The rest are 1s.\nNow a rule is broken at D12, E12 and F12: Three 1s next to each other are not allowed.\nThat is not possible, so G12 must be a 1.",
      set: [[138,1]] },
    // 74
    { hint: "Suppose F7 is a 1.\nThen F6, F9, E7 and H7 are 0s, since three 1s next to each other are not allowed.\nThen E9, E10 and E12 are 1s, since column 5 already has 6 0s. The rest are 1s.\nThen I7, J7 and K7 are 1s, since row 7 already has 6 0s. The rest are 1s.\nNow a rule is broken at I7, J7 and K7: Three 1s next to each other are not allowed.\nThat is not possible, so F7 must be a 0.",
      set: [[77,2]] },
    // 75
    { hint: "Three 0s next to each other are not allowed.",
      set: [[76,1]] },
    // 76
    { hint: "Suppose H7 is a 0.\nThen I7, J7 and K7 are 1s, since row 7 already has 6 0s. The rest are 1s.\nNow a rule is broken at I7, J7 and K7: Three 1s next to each other are not allowed.\nThat is not possible, so H7 must be a 1.",
      set: [[79,1]] },
    // 77
    { hint: "Three 1s next to each other are not allowed.",
      set: [[80,2]] },
    // 78
    { hint: "Row 7 already has 6 0s. The rest are 1s.",
      set: [[81,1],[82,1]] },
    // 79
    { hint: "Three 1s next to each other are not allowed.",
      set: [[67,2]] },
    // 80
    { hint: "Three 1s next to each other are not allowed.",
      set: [[103,2]] },
    // 81
    { hint: "Column 9 already has 6 0s. The rest are 1s.",
      set: [[68,1]] },
    // 82
    { hint: "Column 11 already has 6 1s. The rest are 0s.",
      set: [[58,2],[70,2]] },
    // 83
    { hint: "Suppose F5 is a 0.\nThen G5 and H5 are 1s, since row 5 already has 6 0s. The rest are 1s.\nNow a rule is broken at G5, H5 and I5: Three 1s next to each other are not allowed.\nThat is not possible, so F5 must be a 1.",
      set: [[53,1]] },
    // 84
    { hint: "Three 1s next to each other are not allowed.",
      set: [[65,2]] },
    // 85
    { hint: "Three 0s next to each other are not allowed.",
      set: [[66,1]] },
    // 86
    { hint: "Row 6 already has 6 1s. The rest are 0s.",
      set: [[69,2]] },
    // 87
    { hint: "Three 1s next to each other are not allowed.",
      set: [[54,2]] },
    // 88
    { hint: "Row 5 already has 6 0s. The rest are 1s.",
      set: [[55,1]] },
    // 89
    { hint: "Three 0s next to each other are not allowed.",
      set: [[30,1]] },
    // 90
    { hint: "Row 3 already has 6 1s. The rest are 0s.",
      set: [[31,2]] },
    // 91
    { hint: "Column 8 already has 6 1s. The rest are 0s.",
      set: [[19,2]] },
    // 92
    { hint: "Row 2 already has 6 0s. The rest are 1s.",
      set: [[18,1]] },
    // 93
    { hint: "Column 7 already has 6 1s. The rest are 0s.",
      set: [[102,2]] },
    // 94
    { hint: "Three 0s next to each other are not allowed.",
      set: [[101,1]] },
    // 95
    { hint: "Column 6 already has 6 1s. The rest are 0s.",
      set: [[113,2],[137,2]] },
    // 96
    { hint: "Three 1s next to each other are not allowed.",
      set: [[100,2]] },
    // 97
    { hint: "Column 5 already has 6 0s. The rest are 1s.",
      set: [[112,1],[136,1]] },
    // 98
    { hint: "Row 9 already has 6 0s. The rest are 1s.",
      set: [[105,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
