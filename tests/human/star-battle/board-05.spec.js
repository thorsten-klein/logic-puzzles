// Star Battle, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('star-battle', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoic3Rhci1iYXR0bGUiLCJkIjp7Im4iOjksImsiOjIsImciOiIxMTExMDAwMDAxMTExMzAwNDQxMjIxMzMzMzQxMjIyMzMzMzQxNzc3NzczNDQ3Nzc3NzMzNDQ4ODc2NjY2NTQ4ODY2NjY2NTU4ODY2NjY2NTUifX0',
  steps: [
    // 1
    { hint: "Suppose A8 is a star.\nThen A7, B7, B8, A9 and B9 are empty cells, since stars may not touch, not even at a corner.\nNow a rule is broken at A7, B7, A8, B8, A9 and B9: This region already has 2 stars. No more stars go there.\nThat is not possible, so A8 must stay empty.",
      set: [[63,2]] },
    // 2
    { hint: "Suppose I8 is a star.\nThen H7, I7, H8, H9 and I9 are empty cells, since stars may not touch, not even at a corner.\nNow a rule is broken at H7, H8, I8, H9 and I9: This region already has 2 stars. No more stars go there.\nThat is not possible, so I8 must stay empty.",
      set: [[71,2]] },
    // 3
    { hint: "Suppose B8 is a star.\nThen A7, B7, C7, C8, A9, B9 and C9 are empty cells, since stars may not touch, not even at a corner.\nNow a rule is broken at A7, B7, A8, B8, A9 and B9: This region already has 2 stars. No more stars go there.\nThat is not possible, so B8 must stay empty.",
      set: [[64,2]] },
    // 4
    { hint: "Suppose A6 is a star.\nThen A5, B5, B6, A7 and B7 are empty cells, since stars may not touch, not even at a corner.\nThen A9 and B9 are stars, since this region still needs stars, and only these cells are left.\nNow a rule is broken at A8, B8, A9 and B9: Stars may not touch, not even at a corner.\nThat is not possible, so A6 must stay empty.",
      set: [[45,2]] },
    // 5
    { hint: "Suppose H8 is a star.\nThen G7, H7, G8, I7, G9, H9 and I9 are empty cells, since stars may not touch, not even at a corner.\nNow a rule is broken at H7, H8, I8, H9 and I9: This region already has 2 stars. No more stars go there.\nThat is not possible, so H8 must stay empty.",
      set: [[70,2]] },
    // 6
    { hint: "Suppose H7 is an empty cell.\nThen H9 and I9 are stars, since this region still needs stars, and only these cells are left.\nThen G8 and G9 are empty cells, since stars may not touch, not even at a corner.\nNow a rule is broken at H8, I8, H9 and I9: Stars may not touch, not even at a corner.\nThat is not possible, so H7 must be a star.",
      set: [[61,1]] },
    // 7
    { hint: "Stars may not touch, not even at a corner.",
      set: [[51,2],[52,2],[60,2]] },
    // 8
    { hint: "Stars may not touch, not even at a corner.",
      set: [[53,2],[62,2]] },
    // 9
    { hint: "Stars may not touch, not even at a corner.",
      set: [[69,2]] },
    // 10
    { hint: "Suppose D9 is a star.\nThen C8, D8, C9, E8 and E9 are empty cells, since stars may not touch, not even at a corner.\nNow a rule is broken at A8, B8, C8, D8, E8, F8, G8, H8 and I8: Row 8 already has 2 stars. No more stars go there.\nThat is not possible, so D9 must stay empty.",
      set: [[75,2]] },
    // 11
    { hint: "Suppose E9 is a star.\nThen D8, E8, F8 and F9 are empty cells, since stars may not touch, not even at a corner.\nNow a rule is broken at A8, B8, C8, D8, E8, F8, G8, H8 and I8: Row 8 already has 2 stars. No more stars go there.\nThat is not possible, so E9 must stay empty.",
      set: [[76,2]] },
    // 12
    { hint: "Suppose C9 is a star.\nThen C8, B9 and D8 are empty cells, since stars may not touch, not even at a corner.\nThen E8 and F8 are stars, since row 8 still needs stars, and only these cells are left.\nNow a rule is broken at D7, E7, F7, G7, C8, D8, E8, F8, G8, C9, D9, E9, F9 and G9: This region already has 2 stars. No more stars go there.\nThat is not possible, so C9 must stay empty.",
      set: [[74,2]] },
    // 13
    { hint: "Suppose F9 is a star.\nThen E8, F8 and G9 are empty cells, since stars may not touch, not even at a corner.\nThen C8 and D8 are stars, since row 8 still needs stars, and only these cells are left.\nNow a rule is broken at D7, E7, F7, G7, C8, D8, E8, F8, G8, C9, D9, E9, F9 and G9: This region already has 2 stars. No more stars go there.\nThat is not possible, so F9 must stay empty.",
      set: [[77,2]] },
    // 14
    { hint: "Suppose G9 is a star.\nThen F8 and H9 are empty cells, since stars may not touch, not even at a corner.\nThen I9 is a star, since this region still needs stars, and only these cells are left.\nThen A9 and B9 are empty cells, since row 9 already has 2 stars. No more stars go there.\nThen A7 and B7 are stars, since this region still needs stars, and only these cells are left.\nNow a rule is broken at A6, B6, A7 and B7: Stars may not touch, not even at a corner.\nThat is not possible, so G9 must stay empty.",
      set: [[78,2]] },
    // 15
    { hint: "Suppose C3 is a star.\nThen B2, C2, B3, D2, D3, B4, C4 and D4 are empty cells, since stars may not touch, not even at a corner.\nNow a rule is broken at B3, C3, B4, C4 and D4: This region already has 2 stars. No more stars go there.\nThat is not possible, so C3 must stay empty.",
      set: [[20,2]] },
    // 16
    { hint: "Suppose A3 is a star.\nThen A2, B2, B3, A4 and B4 are empty cells, since stars may not touch, not even at a corner.\nThen C4 and D4 are stars, since this region still needs stars, and only these cells are left.\nNow a rule is broken at C3, D3, C4 and D4: Stars may not touch, not even at a corner.\nThat is not possible, so A3 must stay empty.",
      set: [[18,2]] },
    // 17
    { hint: "Suppose A4 is a star.\nThen B3, B4, A5 and B5 are empty cells, since stars may not touch, not even at a corner.\nThen C4 and D4 are stars, since this region still needs stars, and only these cells are left.\nNow a rule is broken at C3, D3, C4 and D4: Stars may not touch, not even at a corner.\nThat is not possible, so A4 must stay empty.",
      set: [[27,2]] },
    // 18
    { hint: "Suppose C4 is a star.\nThen B3, B4, D3, D4, B5, C5 and D5 are empty cells, since stars may not touch, not even at a corner.\nNow a rule is broken at B3, C3, B4, C4 and D4: This region already has 2 stars. No more stars go there.\nThat is not possible, so C4 must stay empty.",
      set: [[29,2]] },
    // 19
    { hint: "Suppose D4 is an empty cell.\nThen B3 and B4 are stars, since this region still needs stars, and only these cells are left.\nThen A2, B2 and C2 are empty cells, since stars may not touch, not even at a corner.\nNow a rule is broken at A3, B3, A4 and B4: Stars may not touch, not even at a corner.\nThat is not possible, so D4 must be a star.",
      set: [[30,1]] },
    // 20
    { hint: "Stars may not touch, not even at a corner.",
      set: [[21,2]] },
    // 21
    { hint: "Stars may not touch, not even at a corner.",
      set: [[22,2],[31,2]] },
    // 22
    { hint: "Stars may not touch, not even at a corner.",
      set: [[38,2],[39,2]] },
    // 23
    { hint: "Stars may not touch, not even at a corner.",
      set: [[40,2]] },
    // 24
    { hint: "Suppose B6 is a star.\nThen A5, B5, C6, A7, B7 and C7 are empty cells, since stars may not touch, not even at a corner.\nThen A9 and B9 are stars, since this region still needs stars, and only these cells are left.\nNow a rule is broken at A8, B8, A9 and B9: Stars may not touch, not even at a corner.\nThat is not possible, so B6 must stay empty.",
      set: [[46,2]] },
    // 25
    { hint: "Suppose F5 is a star.\nThen F4, G4, G5, E6 and F6 are empty cells, since stars may not touch, not even at a corner.\nThen C6 and D6 are stars, since row 6 still needs stars, and only these cells are left.\nNow a rule is broken at B5, C5, D5, E5, F5, A6, B6, C6, D6, E6 and C7: This region already has 2 stars. No more stars go there.\nThat is not possible, so F5 must stay empty.",
      set: [[41,2]] },
    // 26
    { hint: "Suppose C7 is a star.\nThen A7, B7, D7, E7 and F7 are empty cells, since row 7 already has 2 stars. No more stars go there.\nThen A9 and B9 are stars, since this region still needs stars, and only these cells are left.\nThen C6, D6, C8 and D8 are empty cells, since stars may not touch, not even at a corner.\nNow a rule is broken at A8, B8, A9 and B9: Stars may not touch, not even at a corner.\nThat is not possible, so C7 must stay empty.",
      set: [[56,2]] },
    // 27
    { hint: "Suppose F7 is a star.\nThen A7, B7, D7 and E7 are empty cells, since row 7 already has 2 stars. No more stars go there.\nThen A9 and B9 are stars, since this region still needs stars, and only these cells are left.\nThen E6, F6, E8 and F8 are empty cells, since stars may not touch, not even at a corner.\nNow a rule is broken at A8, B8, A9 and B9: Stars may not touch, not even at a corner.\nThat is not possible, so F7 must stay empty.",
      set: [[59,2]] },
    // 28
    { hint: "Suppose E7 is a star.\nThen A7, B7 and D7 are empty cells, since row 7 already has 2 stars. No more stars go there.\nThen A9 and B9 are stars, since this region still needs stars, and only these cells are left.\nThen D6, E6, F6, D8, E8 and F8 are empty cells, since stars may not touch, not even at a corner.\nNow a rule is broken at A8, B8, A9 and B9: Stars may not touch, not even at a corner.\nThat is not possible, so E7 must stay empty.",
      set: [[58,2]] },
    // 29
    { hint: "Suppose D7 is a star.\nThen D1, D2, D6 and D8 are empty cells, since column 4 already has 2 stars. No more stars go there.\nThen A7 and B7 are empty cells, since row 7 already has 2 stars. No more stars go there.\nThen A9 and B9 are stars, since this region still needs stars, and only these cells are left.\nThen C6, E6, C8 and E8 are empty cells, since stars may not touch, not even at a corner.\nNow a rule is broken at A8, B8, A9 and B9: Stars may not touch, not even at a corner.\nThat is not possible, so D7 must stay empty.",
      set: [[57,2]] },
    // 30
    { hint: "Suppose A7 is an empty cell.\nThen B7 is a star, since row 7 still needs stars, and only these cells are left.\nThen C6 and C8 are empty cells, since stars may not touch, not even at a corner.\nThen C1 and C2 are stars, since column 3 still needs stars, and only these cells are left.\nThen A1, B1, D1, A2, B2, D2 and A5 are empty cells, since this region already has 2 stars. No more stars go there.\nNow a rule is broken at B1, C1, B2 and C2: Stars may not touch, not even at a corner.\nThat is not possible, so A7 must be a star.",
      set: [[54,1]] },
    // 31
    { hint: "Row 7 already has 2 stars. No more stars go there.",
      set: [[55,2]] },
    // 32
    { hint: "Suppose F2 is a star.\nThen E1, F1, E2, G1, G2, F3 and G3 are empty cells, since stars may not touch, not even at a corner.\nThen E6 and E8 are stars, since column 5 still needs stars, and only these cells are left.\nThen G4 and G5 are stars, since column 7 still needs stars, and only these cells are left.\nThen H3, F4, H4 and F6 are empty cells, since this region already has 2 stars. No more stars go there.\nNow a rule is broken at F4, G4, F5 and G5: Stars may not touch, not even at a corner.\nThat is not possible, so F2 must stay empty.",
      set: [[14,2]] },
    // 33
    { hint: "Suppose F4 is a star.\nThen B4, G4, H4 and I4 are empty cells, since row 4 already has 2 stars. No more stars go there.\nThen B3 is a star, since this region still needs stars, and only these cells are left.\nThen A2, B2, C2, F3, G3 and G5 are empty cells, since stars may not touch, not even at a corner.\nThen G1 and G2 are stars, since column 7 still needs stars, and only these cells are left.\nThen E1, F1, H1 and I1 are empty cells, since this region already has 2 stars. No more stars go there.\nNow a rule is broken at F1, G1, F2 and G2: Stars may not touch, not even at a corner.\nThat is not possible, so F4 must stay empty.",
      set: [[32,2]] },
    // 34
    { hint: "Suppose H5 is a star.\nThen H1, H2, H3, H4 and H9 are empty cells, since column 8 already has 2 stars. No more stars go there.\nThen I9 is a star, since this region still needs stars, and only these cells are left.\nThen G4, G5, I4 and I5 are empty cells, since stars may not touch, not even at a corner.\nThen B4 is a star, since row 4 still needs stars, and only these cells are left.\nThen B3 is an empty cell, since this region already has 2 stars. No more stars go there.\nThen A5 and B5 are empty cells, since stars may not touch, not even at a corner.\nNow a rule is broken at A5, B5, C5, D5, E5, F5, G5, H5 and I5: Row 5 already has 2 stars. No more stars go there.\nThat is not possible, so H5 must stay empty.",
      set: [[43,2]] },
    // 35
    { hint: "Suppose E2 is a star.\nThen D1, E1, D2, F1 and F3 are empty cells, since stars may not touch, not even at a corner.\nThen F6 and F8 are stars, since column 6 still needs stars, and only these cells are left.\nThen G3, H3, G4, H4 and G5 are empty cells, since this region already has 2 stars. No more stars go there.\nThen E6 and E8 are empty cells, since stars may not touch, not even at a corner.\nThen B3 and I3 are stars, since row 3 still needs stars, and only these cells are left.\nNow a rule is broken at E1, E2, E3, E4, E5, E6, E7, E8 and E9: Column 5 already has 2 stars. No more stars go there.\nThat is not possible, so E2 must stay empty.",
      set: [[13,2]] },
    // 36
    { hint: "Suppose H3 is a star.\nThen H1, H2, H4 and H9 are empty cells, since column 8 already has 2 stars. No more stars go there.\nThen I9 is a star, since this region still needs stars, and only these cells are left.\nThen G2, G3, I2, I3, G4 and I4 are empty cells, since stars may not touch, not even at a corner.\nThen B4 is a star, since row 4 still needs stars, and only these cells are left.\nThen G1 and G5 are stars, since column 7 still needs stars, and only these cells are left.\nThen B3, F3 and F6 are empty cells, since this region already has 2 stars. No more stars go there.\nNow a rule is broken at H2, I2, I3, I4, H5, I5, H6, I6 and I7: This region already has 2 stars. No more stars go there.\nThat is not possible, so H3 must stay empty.",
      set: [[25,2]] },
    // 37
    { hint: "Suppose H2 is a star.\nThen H1, H4 and H9 are empty cells, since column 8 already has 2 stars. No more stars go there.\nThen I9 is a star, since this region still needs stars, and only these cells are left.\nThen G1, G2, I1, I2, G3 and I3 are empty cells, since stars may not touch, not even at a corner.\nThen B3 and F3 are stars, since row 3 still needs stars, and only these cells are left.\nThen G4 and G5 are stars, since column 7 still needs stars, and only these cells are left.\nThen E1 and F1 are stars, since this region still needs stars, and only these cells are left.\nThen B4 is an empty cell, since this region already has 2 stars. No more stars go there.\nNow a rule is broken at E2, E3, F3, G3, H3, E4, F4, G4, H4, G5, F6 and G6: This region already has 2 stars. No more stars go there.\nThat is not possible, so H2 must stay empty.",
      set: [[16,2]] },
    // 38
    { hint: "Suppose E1 is an empty cell.\nThen E6 and E8 are stars, since column 5 still needs stars, and only these cells are left.\nThen D6, F6, D8 and F8 are empty cells, since stars may not touch, not even at a corner.\nThen C6 is a star, since row 6 still needs stars, and only these cells are left.\nThen F1 and F3 are stars, since column 6 still needs stars, and only these cells are left.\nThen C8 is a star, since row 8 still needs stars, and only these cells are left.\nThen B5 is an empty cell, since this region already has 2 stars. No more stars go there.\nThen G1, G2, G3, G4 and B9 are empty cells, since stars may not touch, not even at a corner.\nThen C1 and C2 are empty cells, since column 3 already has 2 stars. No more stars go there.\nNow a rule is broken at G1, G2, G3, G4, G5, G6, G7, G8 and G9: Column 7 already has 2 stars. No more stars go there.\nThat is not possible, so E1 must be a star.",
      set: [[4,1]] },
    // 39
    { hint: "Stars may not touch, not even at a corner.",
      set: [[3,2],[12,2]] },
    // 40
    { hint: "Stars may not touch, not even at a corner.",
      set: [[5,2]] },
    // 41
    { hint: "Suppose F3 is an empty cell.\nThen F6 and F8 are stars, since column 6 still needs stars, and only these cells are left.\nThen E6, G5 and E8 are empty cells, since stars may not touch, not even at a corner.\nNow a rule is broken at E1, E2, E3, E4, E5, E6, E7, E8 and E9: Column 5 already has 2 stars. No more stars go there.\nThat is not possible, so F3 must be a star.",
      set: [[23,1]] },
    // 42
    { hint: "Stars may not touch, not even at a corner.",
      set: [[15,2],[24,2]] },
    // 43
    { hint: "Stars may not touch, not even at a corner.",
      set: [[33,2]] },
    // 44
    { hint: "Column 7 still needs stars, and only these cells are left.",
      set: [[6,1],[42,1]] },
    // 45
    { hint: "Row 1 already has 2 stars. No more stars go there.",
      set: [[0,2],[1,2],[2,2],[7,2],[8,2]] },
    // 46
    { hint: "This region already has 2 stars. No more stars go there.",
      set: [[34,2],[50,2]] },
    // 47
    { hint: "Column 6 still needs stars, and only these cells are left.",
      set: [[68,1]] },
    // 48
    { hint: "Column 8 still needs stars, and only these cells are left.",
      set: [[79,1]] },
    // 49
    { hint: "This region already has 2 stars. No more stars go there.",
      set: [[80,2]] },
    // 50
    { hint: "Stars may not touch, not even at a corner.",
      set: [[67,2]] },
    // 51
    { hint: "Column 5 still needs stars, and only these cells are left.",
      set: [[49,1]] },
    // 52
    { hint: "Stars may not touch, not even at a corner.",
      set: [[48,2]] },
    // 53
    { hint: "Column 4 still needs stars, and only these cells are left.",
      set: [[66,1]] },
    // 54
    { hint: "Row 6 still needs stars, and only these cells are left.",
      set: [[47,1]] },
    // 55
    { hint: "Row 8 already has 2 stars. No more stars go there.",
      set: [[65,2]] },
    // 56
    { hint: "Column 3 still needs stars, and only these cells are left.",
      set: [[11,1]] },
    // 57
    { hint: "This region already has 2 stars. No more stars go there.",
      set: [[37,2]] },
    // 58
    { hint: "Stars may not touch, not even at a corner.",
      set: [[10,2]] },
    // 59
    { hint: "Stars may not touch, not even at a corner.",
      set: [[19,2]] },
    // 60
    { hint: "Column 2 still needs stars, and only these cells are left.",
      set: [[28,1],[73,1]] },
    // 61
    { hint: "Row 3 still needs stars, and only these cells are left.",
      set: [[26,1]] },
    // 62
    { hint: "Row 4 already has 2 stars. No more stars go there.",
      set: [[35,2]] },
    // 63
    { hint: "Row 9 already has 2 stars. No more stars go there.",
      set: [[72,2]] },
    // 64
    { hint: "Stars may not touch, not even at a corner.",
      set: [[17,2]] },
    // 65
    { hint: "Row 2 still needs stars, and only these cells are left.",
      set: [[9,1]] },
    // 66
    { hint: "Column 1 already has 2 stars. No more stars go there.",
      set: [[36,2]] },
    // 67
    { hint: "Row 5 still needs stars, and only these cells are left.",
      set: [[44,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
