// Binairo, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('binairo', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiYmluYWlybyIsImQiOnsibiI6MTIsImciOiIwMTAwMDAyMDExMDEwMDAxMDIwMDEwMDAwMDAxMDAyMDAwMDAwMjAwMDAxMDAwMDAwMDAwMDIwMDAwMDIwMDAwMTAwMDIwMDAyMDAxMDAyMDAxMDIwMjAwMDAwMDAwMjAwMjEwMDAxMDAyMDAwMDAwMDIwMDAwMDAwMjAwMDExMDAwMjAwMDAxMDAxMDAwMjEifX0',
  steps: [
    // 1
    { hint: "Three 1s next to each other are not allowed.",
      set: [[7,2]] },
    // 2
    { hint: "Three 0s next to each other are not allowed.",
      set: [[5,1]] },
    // 3
    { hint: "Three 1s next to each other are not allowed.",
      set: [[10,2]] },
    // 4
    { hint: "Three 0s next to each other are not allowed.",
      set: [[73,1]] },
    // 5
    { hint: "Three 0s next to each other are not allowed.",
      set: [[109,1]] },
    // 6
    { hint: "Three 1s next to each other are not allowed.",
      set: [[3,2]] },
    // 7
    { hint: "Three 1s next to each other are not allowed.",
      set: [[39,2]] },
    // 8
    { hint: "Three 0s next to each other are not allowed.",
      set: [[38,1]] },
    // 9
    { hint: "Three 1s next to each other are not allowed.",
      set: [[74,2]] },
    // 10
    { hint: "Three 0s next to each other are not allowed.",
      set: [[18,1]] },
    // 11
    { hint: "Three 1s next to each other are not allowed.",
      set: [[19,2]] },
    // 12
    { hint: "Three 1s next to each other are not allowed.",
      set: [[114,2]] },
    // 13
    { hint: "Three 0s next to each other are not allowed.",
      set: [[31,1]] },
    // 14
    { hint: "Three 1s next to each other are not allowed.",
      set: [[32,2]] },
    // 15
    { hint: "Three 0s next to each other are not allowed.",
      set: [[112,1]] },
    // 16
    { hint: "Three 0s next to each other are not allowed.",
      set: [[115,1]] },
    // 17
    { hint: "Three 1s next to each other are not allowed.",
      set: [[124,2]] },
    // 18
    { hint: "Three 1s next to each other are not allowed.",
      set: [[127,2]] },
    // 19
    { hint: "Three 0s next to each other are not allowed.",
      set: [[118,1]] },
    // 20
    { hint: "Three 0s next to each other are not allowed.",
      set: [[71,1]] },
    // 21
    { hint: "Suppose A1 is a 1.\nThen C1 and E1 are 0s, since row 1 already has 6 1s. The rest are 0s.\nNow a rule is broken at C1, D1 and E1: Three 0s next to each other are not allowed. So A1 is a 0.",
      set: [[0,2]] },
    // 22
    { hint: "Suppose G5 is a 1.\nThen G6 and G8 are 0s, since column 7 already has 6 1s. The rest are 0s.\nNow a rule is broken at G6, G7 and G8: Three 0s next to each other are not allowed. So G5 is a 0.",
      set: [[54,2]] },
    // 23
    { hint: "Three 0s next to each other are not allowed.",
      set: [[52,1]] },
    // 24
    { hint: "Three 0s next to each other are not allowed.",
      set: [[55,1]] },
    // 25
    { hint: "Three 1s next to each other are not allowed.",
      set: [[40,2]] },
    // 26
    { hint: "Three 0s next to each other are not allowed.",
      set: [[41,1]] },
    // 27
    { hint: "Three 1s next to each other are not allowed.",
      set: [[43,2]] },
    // 28
    { hint: "Three 1s next to each other are not allowed.",
      set: [[76,2]] },
    // 29
    { hint: "Three 0s next to each other are not allowed.",
      set: [[77,1]] },
    // 30
    { hint: "Three 0s next to each other are not allowed.",
      set: [[66,1]] },
    // 31
    { hint: "Three 1s next to each other are not allowed.",
      set: [[65,2]] },
    // 32
    { hint: "Column 7 already has 6 1s. The rest are 0s.",
      set: [[90,2]] },
    // 33
    { hint: "Suppose H7 is a 0.\nThen I7 and K7 are 1s, since row 7 already has 6 0s. The rest are 1s.\nNow a rule is broken at I7, J7 and K7: Three 1s next to each other are not allowed. So H7 is a 1.",
      set: [[79,1]] },
    // 34
    { hint: "Three 1s next to each other are not allowed.",
      set: [[80,2]] },
    // 35
    { hint: "Row 7 already has 6 0s. The rest are 1s.",
      set: [[82,1]] },
    // 36
    { hint: "Three 1s next to each other are not allowed.",
      set: [[67,2]] },
    // 37
    { hint: "Three 0s next to each other are not allowed.",
      set: [[69,1]] },
    // 38
    { hint: "Three 1s next to each other are not allowed.",
      set: [[70,2]] },
    // 39
    { hint: "Three 0s next to each other are not allowed.",
      set: [[56,1]] },
    // 40
    { hint: "Three 1s next to each other are not allowed.",
      set: [[57,2]] },
    // 41
    { hint: "Three 0s next to each other are not allowed.",
      set: [[58,1]] },
    // 42
    { hint: "Three 0s next to each other are not allowed.",
      set: [[92,1]] },
    // 43
    { hint: "Three 1s next to each other are not allowed.",
      set: [[93,2]] },
    // 44
    { hint: "Three 0s next to each other are not allowed.",
      set: [[95,1]] },
    // 45
    { hint: "Three 0s next to each other are not allowed.",
      set: [[117,1]] },
    // 46
    { hint: "Three 1s next to each other are not allowed.",
      set: [[116,2]] },
    // 47
    { hint: "Three 1s next to each other are not allowed.",
      set: [[119,2]] },
    // 48
    { hint: "Suppose K2 is a 0.\nThen K3, K4 and K9 are 1s, since column 11 already has 6 0s. The rest are 1s.\nNow a rule is broken at K3, K4 and K5: Three 1s next to each other are not allowed. So K2 is a 1.",
      set: [[22,1]] },
    // 49
    { hint: "Three 1s next to each other are not allowed.",
      set: [[21,2]] },
    // 50
    { hint: "Suppose K9 is a 0.\nThen K3 and K4 are 1s, since column 11 already has 6 0s. The rest are 1s.\nNow a rule is broken at K2, K3 and K4: Three 1s next to each other are not allowed. So K9 is a 1.",
      set: [[106,1]] },
    // 51
    { hint: "Suppose H12 is a 0.\nThen H8 and H9 are 1s, since column 8 already has 6 0s. The rest are 1s.\nNow a rule is broken at H7, H8 and H9: Three 1s next to each other are not allowed. So H12 is a 1.",
      set: [[139,1]] },
    // 52
    { hint: "Three 1s next to each other are not allowed.",
      set: [[137,2]] },
    // 53
    { hint: "Three 1s next to each other are not allowed.",
      set: [[140,2]] },
    // 54
    { hint: "Three 0s next to each other are not allowed.",
      set: [[128,1]] },
    // 55
    { hint: "Three 0s next to each other are not allowed.",
      set: [[141,1]] },
    // 56
    { hint: "Three 1s next to each other are not allowed.",
      set: [[129,2]] },
    // 57
    { hint: "Three 0s next to each other are not allowed.",
      set: [[131,1]] },
    // 58
    { hint: "Suppose L2 is a 1.\nThen L3, L4 and L9 are 0s, since column 12 already has 6 1s. The rest are 0s.\nNow a rule is broken at L3, L4 and L5: Three 0s next to each other are not allowed. So L2 is a 0.",
      set: [[23,2]] },
    // 59
    { hint: "Suppose F3 is a 0.\nThen F8 and F9 are 1s, since column 6 already has 6 0s. The rest are 1s.\nNow a rule is broken at F7, F8 and F9: Three 1s next to each other are not allowed. So F3 is a 1.",
      set: [[29,1]] },
    // 60
    { hint: "Three 1s next to each other are not allowed.",
      set: [[28,2]] },
    // 61
    { hint: "Three 0s next to each other are not allowed.",
      set: [[16,1]] },
    // 62
    { hint: "Three 1s next to each other are not allowed.",
      set: [[14,2]] },
    // 63
    { hint: "Suppose L9 is a 1.\nThen L3 and L4 are 0s, since column 12 already has 6 1s. The rest are 0s.\nNow a rule is broken at L2, L3 and L4: Three 0s next to each other are not allowed. So L9 is a 0.",
      set: [[107,2]] },
    // 64
    { hint: "Suppose E12 is a 1.\nThen A12, B12 and C12 are 0s, since row 12 already has 6 1s. The rest are 0s.\nNow a rule is broken at A12, B12 and C12: Three 0s next to each other are not allowed. So E12 is a 0.",
      set: [[136,2]] },
    // 65
    { hint: "Suppose E1 is a 0.\nThen E8 and E9 are 1s, since column 5 already has 6 0s. The rest are 1s.\nNow a rule is broken at E8, E9 and E10: Three 1s next to each other are not allowed. So E1 is a 1.",
      set: [[4,1]] },
    // 66
    { hint: "Row 1 already has 6 1s. The rest are 0s.",
      set: [[2,2]] },
    // 67
    { hint: "Three 0s next to each other are not allowed.",
      set: [[26,1]] },
    // 68
    { hint: "Three 1s next to each other are not allowed.",
      set: [[25,2]] },
    // 69
    { hint: "Three 0s next to each other are not allowed.",
      set: [[13,1]] },
    // 70
    { hint: "Row 2 already has 6 1s. The rest are 0s.",
      set: [[12,2]] },
    // 71
    { hint: "Three 0s next to each other are not allowed.",
      set: [[24,1]] },
    // 72
    { hint: "Three 0s next to each other are not allowed.",
      set: [[49,1]] },
    // 73
    { hint: "Three 1s next to each other are not allowed.",
      set: [[61,2]] },
    // 74
    { hint: "Column 2 already has 6 0s. The rest are 1s.",
      set: [[133,1]] },
    // 75
    { hint: "Three 1s next to each other are not allowed.",
      set: [[50,2]] },
    // 76
    { hint: "Three 0s next to each other are not allowed.",
      set: [[62,1]] },
    // 77
    { hint: "Three 1s next to each other are not allowed.",
      set: [[63,2]] },
    // 78
    { hint: "Three 0s next to each other are not allowed.",
      set: [[51,1]] },
    // 79
    { hint: "Row 5 already has 6 1s. The rest are 0s.",
      set: [[48,2]] },
    // 80
    { hint: "Three 0s next to each other are not allowed.",
      set: [[60,1]] },
    // 81
    { hint: "Row 12 already has 6 1s. The rest are 0s.",
      set: [[132,2],[134,2]] },
    // 82
    { hint: "Suppose L3 is a 1.\nThen J3 and K3 are 0s, since row 3 already has 6 1s. The rest are 0s.\nNow a rule is broken at I3, J3 and K3: Three 0s next to each other are not allowed. So L3 is a 0.",
      set: [[35,2]] },
    // 83
    { hint: "Column 12 already has 6 0s. The rest are 1s.",
      set: [[47,1]] },
    // 84
    { hint: "Suppose A4 is a 0.\nThen A8, A9, A10 and A11 are 1s, since column 1 already has 6 0s. The rest are 1s.\nNow a rule is broken at A8, A9 and A10: Three 1s next to each other are not allowed. So A4 is a 1.",
      set: [[36,1]] },
    // 85
    { hint: "Suppose K4 is a 1.\nThen I4 and J4 are 0s, since row 4 already has 6 1s. The rest are 0s.\nNow a rule is broken at H4, I4 and J4: Three 0s next to each other are not allowed. So K4 is a 0.",
      set: [[46,2]] },
    // 86
    { hint: "Column 11 already has 6 0s. The rest are 1s.",
      set: [[34,1]] },
    // 87
    { hint: "Row 3 already has 6 1s. The rest are 0s.",
      set: [[33,2]] },
    // 88
    { hint: "Column 10 already has 6 0s. The rest are 1s.",
      set: [[45,1]] },
    // 89
    { hint: "Row 4 already has 6 1s. The rest are 0s.",
      set: [[44,2]] },
    // 90
    { hint: "Column 9 already has 6 0s. The rest are 1s.",
      set: [[104,1]] },
    // 91
    { hint: "Three 1s next to each other are not allowed.",
      set: [[103,2]] },
    // 92
    { hint: "Column 8 already has 6 0s. The rest are 1s.",
      set: [[91,1]] },
    // 93
    { hint: "Suppose A8 is a 0.\nThen A9, A10 and A11 are 1s, since column 1 already has 6 0s. The rest are 1s.\nNow a rule is broken at A9, A10 and A11: Three 1s next to each other are not allowed. So A8 is a 1.",
      set: [[84,1]] },
    // 94
    { hint: "Suppose C8 is a 0.\nThen C10 and C11 are 1s, since column 3 already has 6 0s. The rest are 1s.\nNow a rule is broken at C9, C10 and C11: Three 1s next to each other are not allowed. So C8 is a 1.",
      set: [[86,1]] },
    // 95
    { hint: "Three 1s next to each other are not allowed.",
      set: [[110,2]] },
    // 96
    { hint: "Column 3 already has 6 0s. The rest are 1s.",
      set: [[122,1]] },
    // 97
    { hint: "Suppose D8 is a 1.\nThen D9, D10 and D11 are 0s, since column 4 already has 6 1s. The rest are 0s.\nNow a rule is broken at D9, D10 and D11: Three 0s next to each other are not allowed. So D8 is a 0.",
      set: [[87,2]] },
    // 98
    { hint: "Suppose A10 is a 0.\nThen A9 and A11 are 1s, since column 1 already has 6 0s. The rest are 1s.\nNow column 3 is the same as another column. So A10 is a 1.",
      set: [[108,1]] },
    // 99
    { hint: "Three 1s next to each other are not allowed.",
      set: [[96,2]] },
    // 100
    { hint: "Column 1 already has 6 0s. The rest are 1s.",
      set: [[120,1]] },
    // 101
    { hint: "Row 10 already has 6 1s. The rest are 0s.",
      set: [[111,2]] },
    // 102
    { hint: "Three 0s next to each other are not allowed.",
      set: [[99,1]] },
    // 103
    { hint: "Column 4 already has 6 1s. The rest are 0s.",
      set: [[123,2]] },
    // 104
    { hint: "Three 1s next to each other are not allowed.",
      set: [[100,2]] },
    // 105
    { hint: "Column 5 already has 6 0s. The rest are 1s.",
      set: [[88,1]] },
    // 106
    { hint: "Row 8 already has 6 1s. The rest are 0s.",
      set: [[89,2]] },
    // 107
    { hint: "Column 6 already has 6 0s. The rest are 1s.",
      set: [[101,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
