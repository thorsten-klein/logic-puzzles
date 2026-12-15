// Binairo, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('binairo', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiYmluYWlybyIsImQiOnsibiI6MTAsImciOiIwMDIwMDAyMDAwMDAwMDAwMDAxMDAwMDIyMDAwMDIwMDAwMDAwMDAwMDAyMjAxMDAwMDIwMDIwMDAwMDAwMDAwMDAwMDAxMDExMDAwMDAwMTAxMDAwMTAwMjAwMDAwMDAwMTAwIn19',
  steps: [
    // 1
    { hint: "Three 1s next to each other are not allowed.",
      set: [[61,2]] },
    // 2
    { hint: "Three 1s next to each other are not allowed.",
      set: [[91,2]] },
    // 3
    { hint: "Three 0s next to each other are not allowed.",
      set: [[22,1]] },
    // 4
    { hint: "Three 0s next to each other are not allowed.",
      set: [[25,1]] },
    // 5
    { hint: "Three 0s next to each other are not allowed.",
      set: [[33,1]] },
    // 6
    { hint: "Three 0s next to each other are not allowed.",
      set: [[63,1]] },
    // 7
    { hint: "Three 0s next to each other are not allowed.",
      set: [[41,1]] },
    // 8
    { hint: "Three 0s next to each other are not allowed.",
      set: [[44,1]] },
    // 9
    { hint: "Three 1s next to each other are not allowed.",
      set: [[46,2]] },
    // 10
    { hint: "Three 1s next to each other are not allowed.",
      set: [[35,2]] },
    // 11
    { hint: "Three 1s next to each other are not allowed.",
      set: [[70,2]] },
    // 12
    { hint: "Three 0s next to each other are not allowed.",
      set: [[60,1]] },
    // 13
    { hint: "Three 1s next to each other are not allowed.",
      set: [[73,2]] },
    // 14
    { hint: "Three 1s next to each other are not allowed.",
      set: [[59,2]] },
    // 15
    { hint: "Three 1s next to each other are not allowed.",
      set: [[89,2]] },
    // 16
    { hint: "Three 0s next to each other are not allowed.",
      set: [[87,1]] },
    // 17
    { hint: "Three 1s next to each other are not allowed.",
      set: [[77,2]] },
    // 18
    { hint: "Three 1s next to each other are not allowed.",
      set: [[86,2]] },
    // 19
    { hint: "Suppose I3 is a 0.\nThen H3 is a 1, since three 0s next to each other are not allowed.\nThen G3 is a 0, since three 1s next to each other are not allowed.\nThen G2 and G4 are 1s, since three 0s next to each other are not allowed.\nThen H2 is a 0, since three 1s next to each other are not allowed.\nThen A3 and B3 are 1s, since row 3 already has 5 0s. The rest are 1s.\nNow a rule is broken at A3, B3 and C3: Three 1s next to each other are not allowed.\nThat is not possible, so I3 must be a 1.",
      set: [[28,1]] },
    // 20
    { hint: "Three 1s next to each other are not allowed.",
      set: [[8,2]] },
    // 21
    { hint: "Three 0s next to each other are not allowed.",
      set: [[7,1]] },
    // 22
    { hint: "Three 1s next to each other are not allowed.",
      set: [[38,2]] },
    // 23
    { hint: "Suppose F7 is a 1.\nThen F6, F8 and E7 are 0s, since three 1s next to each other are not allowed.\nThen E8, G8 and E6 are 1s, since three 0s next to each other are not allowed.\nThen I8 is a 0, since row 8 already has 5 1s. The rest are 0s.\nThen I7 and I10 are 1s, since three 0s next to each other are not allowed.\nThen G10, J10 and E4 are 0s, since three 1s next to each other are not allowed.\nThen C7, G7 and H7 are 0s, since row 7 already has 5 1s. The rest are 0s.\nThen G2, G3, G4 and G6 are 1s, since column 7 already has 5 0s. The rest are 1s.\nNow a rule is broken at G2, G3 and G4: Three 1s next to each other are not allowed.\nThat is not possible, so F7 must be a 0.",
      set: [[65,2]] },
    // 24
    { hint: "Suppose G7 is a 0.\nThen E7 and H7 are 1s, since three 0s next to each other are not allowed.\nThen I7 is a 0, since three 1s next to each other are not allowed.\nThen G6, G8 and I8 are 1s, since three 0s next to each other are not allowed.\nThen E6 is a 0, since three 1s next to each other are not allowed.\nThen C6 and F6 are 1s, since three 0s next to each other are not allowed.\nThen H6 is a 0, since three 1s next to each other are not allowed.\nThen I6 is a 1, since three 0s next to each other are not allowed.\nThen C7 is a 0, since row 7 already has 5 1s. The rest are 0s.\nThen E8 and F8 are 0s, since row 8 already has 5 1s. The rest are 0s.\nNow a rule is broken at D8, E8 and F8: Three 1s next to each other are not allowed.\nThat is not possible, so G7 must be a 1.",
      set: [[66,1]] },
    // 25
    { hint: "Suppose G10 is a 0.\nThen G8 is a 1, since three 0s next to each other are not allowed.\nThen G6 is a 0, since three 1s next to each other are not allowed.\nThen G2, G3 and G4 are 1s, since column 7 already has 5 0s. The rest are 1s.\nNow a rule is broken at G2, G3 and G4: Three 1s next to each other are not allowed.\nThat is not possible, so G10 must be a 1.",
      set: [[96,1]] },
    // 26
    { hint: "Three 1s next to each other are not allowed.",
      set: [[95,2]] },
    // 27
    { hint: "Three 1s next to each other are not allowed.",
      set: [[98,2]] },
    // 28
    { hint: "Three 0s next to each other are not allowed.",
      set: [[78,1]] },
    // 29
    { hint: "Suppose E8 is a 1.\nThen F8 and G8 are 0s, since row 8 already has 5 1s. The rest are 0s.\nNow a rule is broken at F8, G8 and H8: Three 1s next to each other are not allowed.\nThat is not possible, so E8 must be a 0.",
      set: [[74,2]] },
    // 30
    { hint: "Three 0s next to each other are not allowed.",
      set: [[75,1]] },
    // 31
    { hint: "Row 8 already has 5 1s. The rest are 0s.",
      set: [[76,2]] },
    // 32
    { hint: "Suppose I5 is a 0.\nThen H5 is a 1, since three 0s next to each other are not allowed.\nThen I6 and I7 are 1s, since column 9 already has 5 0s. The rest are 1s.\nNow a rule is broken at I6, I7 and I8: Three 1s next to each other are not allowed.\nThat is not possible, so I5 must be a 1.",
      set: [[48,1]] },
    // 33
    { hint: "Suppose G6 is a 0.\nThen G2, G3 and G4 are 1s, since column 7 already has 5 0s. The rest are 1s.\nNow a rule is broken at G2, G3 and G4: Three 1s next to each other are not allowed.\nThat is not possible, so G6 must be a 1.",
      set: [[56,1]] },
    // 34
    { hint: "Suppose E9 is a 0.\nThen E7 and E10 are 1s, since three 0s next to each other are not allowed.\nThen C7, H7 and I7 are 0s, since row 7 already has 5 1s. The rest are 0s.\nThen H6 is a 1, since three 0s next to each other are not allowed.\nThen I6 is a 1, since column 9 already has 5 0s. The rest are 1s.\nThen C6 is a 1, since three 0s next to each other are not allowed.\nThen E6 is a 0, since three 1s next to each other are not allowed.\nThen F6 is a 1, since three 0s next to each other are not allowed.\nNow a rule is broken at F6, G6 and H6: Three 1s next to each other are not allowed.\nThat is not possible, so E9 must be a 1.",
      set: [[84,1]] },
    // 35
    { hint: "Three 1s next to each other are not allowed.",
      set: [[83,2]] },
    // 36
    { hint: "Column 4 already has 5 0s. The rest are 1s.",
      set: [[3,1],[13,1],[93,1]] },
    // 37
    { hint: "Suppose F2 is a 1.\nThen E2 is a 0, since three 1s next to each other are not allowed.\nThen E1 and E4 are 1s, since three 0s next to each other are not allowed.\nThen E6 is a 0, since three 1s next to each other are not allowed.\nThen E7, C6 and F6 are 1s, since three 0s next to each other are not allowed.\nThen H6 is a 0, since three 1s next to each other are not allowed.\nThen I6 is a 1, since three 0s next to each other are not allowed.\nNow a rule is broken at F1, F2, F3, F4, F5, F6, F7, F8, F9 and F10: Column 6 already has 5 1s. The rest are 0s.\nThat is not possible, so F2 must be a 0.",
      set: [[15,2]] },
    // 38
    { hint: "Suppose E1 is a 1.\nThen F1 is a 0, since three 1s next to each other are not allowed.\nThen F6 is a 1, since column 6 already has 5 0s. The rest are 1s.\nThen E6 and H6 are 0s, since three 1s next to each other are not allowed.\nThen I6 and H7 are 1s, since three 0s next to each other are not allowed.\nThen I7 is a 0, since column 9 already has 5 1s. The rest are 0s.\nThen E7 is a 1, since three 0s next to each other are not allowed.\nThen B6 and C6 are 1s, since row 6 already has 5 0s. The rest are 1s.\nNow a rule is broken at A7, B7, C7, D7, E7, F7, G7, H7, I7 and J7: Row 7 already has 5 1s. The rest are 0s.\nThat is not possible, so E1 must be a 0.",
      set: [[4,2]] },
    // 39
    { hint: "Three 0s next to each other are not allowed.",
      set: [[5,1]] },
    // 40
    { hint: "Three 0s next to each other are not allowed.",
      set: [[14,1]] },
    // 41
    { hint: "Three 1s next to each other are not allowed.",
      set: [[12,2]] },
    // 42
    { hint: "Column 6 already has 5 1s. The rest are 0s.",
      set: [[55,2]] },
    // 43
    { hint: "Three 0s next to each other are not allowed.",
      set: [[54,1]] },
    // 44
    { hint: "Three 1s next to each other are not allowed.",
      set: [[34,2]] },
    // 45
    { hint: "Three 0s next to each other are not allowed.",
      set: [[36,1]] },
    // 46
    { hint: "Three 1s next to each other are not allowed.",
      set: [[64,2]] },
    // 47
    { hint: "Column 5 already has 5 0s. The rest are 1s.",
      set: [[94,1]] },
    // 48
    { hint: "Three 1s next to each other are not allowed.",
      set: [[92,2]] },
    // 49
    { hint: "Three 0s next to each other are not allowed.",
      set: [[90,1]] },
    // 50
    { hint: "Row 10 already has 5 1s. The rest are 0s.",
      set: [[99,2]] },
    // 51
    { hint: "Suppose C4 is a 0.\nThen C6, C7 and C9 are 1s, since column 3 already has 5 0s. The rest are 1s.\nNow a rule is broken at C6, C7 and C8: Three 1s next to each other are not allowed.\nThat is not possible, so C4 must be a 1.",
      set: [[32,1]] },
    // 52
    { hint: "Three 1s next to each other are not allowed.",
      set: [[31,2]] },
    // 53
    { hint: "Suppose C6 is a 0.\nThen C7 and C9 are 1s, since column 3 already has 5 0s. The rest are 1s.\nNow a rule is broken at C7, C8 and C9: Three 1s next to each other are not allowed.\nThat is not possible, so C6 must be a 1.",
      set: [[52,1]] },
    // 54
    { hint: "Three 1s next to each other are not allowed.",
      set: [[62,2]] },
    // 55
    { hint: "Column 3 already has 5 0s. The rest are 1s.",
      set: [[82,1]] },
    // 56
    { hint: "Row 9 already has 5 1s. The rest are 0s.",
      set: [[80,2]] },
    // 57
    { hint: "Suppose B6 is a 0.\nThen H6 and I6 are 1s, since row 6 already has 5 0s. The rest are 1s.\nNow a rule is broken at G6, H6 and I6: Three 1s next to each other are not allowed.\nThat is not possible, so B6 must be a 1.",
      set: [[51,1]] },
    // 58
    { hint: "Suppose B1 is a 1.\nThen B2 and B3 are 0s, since column 2 already has 5 1s. The rest are 0s.\nNow a rule is broken at B2, B3 and B4: Three 1s next to each other are not allowed.\nThat is not possible, so B1 must be a 0.",
      set: [[1,2]] },
    // 59
    { hint: "Row 1 already has 5 0s. The rest are 1s.",
      set: [[0,1],[9,1]] },
    // 60
    { hint: "Suppose J2 is a 1.\nThen H2 is a 0, since three 1s next to each other are not allowed.\nThen G2 is a 1, since three 0s next to each other are not allowed.\nThen G3 is a 0, since column 7 already has 5 1s. The rest are 0s.\nThen A2 and B2 are 0s, since row 2 already has 5 1s. The rest are 0s.\nNow a rule is broken at A2, B2 and C2: Three 1s next to each other are not allowed.\nThat is not possible, so J2 must be a 0.",
      set: [[19,2]] },
    // 61
    { hint: "Column 10 already has 5 0s. The rest are 1s.",
      set: [[39,1],[49,1]] },
    // 62
    { hint: "Row 5 already has 5 1s. The rest are 0s.",
      set: [[40,2],[47,2]] },
    // 63
    { hint: "Three 0s next to each other are not allowed.",
      set: [[30,1]] },
    // 64
    { hint: "Row 4 already has 5 1s. The rest are 0s.",
      set: [[37,2]] },
    // 65
    { hint: "Three 0s next to each other are not allowed.",
      set: [[27,1]] },
    // 66
    { hint: "Three 1s next to each other are not allowed.",
      set: [[26,2]] },
    // 67
    { hint: "Column 7 already has 5 0s. The rest are 1s.",
      set: [[16,1]] },
    // 68
    { hint: "Three 1s next to each other are not allowed.",
      set: [[17,2]] },
    // 69
    { hint: "Three 0s next to each other are not allowed.",
      set: [[57,1]] },
    // 70
    { hint: "Row 6 already has 5 1s. The rest are 0s.",
      set: [[58,2]] },
    // 71
    { hint: "Column 8 already has 5 1s. The rest are 0s.",
      set: [[67,2]] },
    // 72
    { hint: "Row 7 already has 5 0s. The rest are 1s.",
      set: [[68,1]] },
    // 73
    { hint: "Suppose A2 is a 1.\nThen A3 is a 0, since column 1 already has 5 1s. The rest are 0s.\nThen B2 is a 0, since row 2 already has 5 1s. The rest are 0s.\nThen B3 is a 1, since column 2 already has 5 0s. The rest are 1s.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a 0.",
      set: [[10,2]] },
    // 74
    { hint: "Column 1 already has 5 0s. The rest are 1s.",
      set: [[20,1]] },
    // 75
    { hint: "Row 2 already has 5 0s. The rest are 1s.",
      set: [[11,1]] },
    // 76
    { hint: "Column 2 already has 5 1s. The rest are 0s.",
      set: [[21,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
