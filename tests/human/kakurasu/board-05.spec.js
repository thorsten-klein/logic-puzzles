// Kakurasu, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kakurasu', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoia2FrdXJhc3UiLCJkIjp7Im4iOjksInIiOiIxOCwyMCwyNSwzNCw5LDI2LDIzLDEsMTAiLCJjIjoiMzMsNiwwLDIyLDI2LDE0LDYsMjAsMjAifX0',
  steps: [
    // 1
    { hint: "Shading the marked cells would push row 8 past 1.",
      set: [[64,2],[65,2],[66,2],[67,2],[68,2],[69,2],[70,2],[71,2]] },
    // 2
    { hint: "Row 8 can only reach 1 with the marked cells shaded.",
      set: [[63,1]] },
    // 3
    { hint: "Shading the marked cells would push column 2 past 6.",
      set: [[55,2],[73,2]] },
    // 4
    { hint: "Shading the marked cells would push column 3 past 0.",
      set: [[2,2],[11,2],[20,2],[29,2],[38,2],[47,2],[56,2],[74,2]] },
    // 5
    { hint: "Row 4 can only reach 34 with the marked cells shaded.",
      set: [[35,1]] },
    // 6
    { hint: "Shading the marked cells would push column 7 past 6.",
      set: [[60,2],[78,2]] },
    // 7
    { hint: "Suppose H7 is an empty cell.\nThen D7, E7, F7 and I7 are shaded cells, since row 7 can only reach 23 with the marked cells shaded.\nThen F9 is an empty cell, since shading the marked cells would push column 6 past 14.\nNow a rule is broken at A7, B7, C7, D7, E7, F7, G7, H7 and I7: Shading the marked cells would push row 7 past 23.\nThat is not possible, so H7 must be a shaded cell.",
      set: [[61,1]] },
    // 8
    { hint: "Suppose D4 is an empty cell.\nThen E4, F4, G4 and H4 are shaded cells, since row 4 can only reach 34 with the marked cells shaded.\nThen G3, G5 and G6 are empty cells, since shading the marked cells would push column 7 past 6.\nNow a rule is broken at A4, B4, C4, D4, E4, F4, G4, H4 and I4: Shading the marked cells would push row 4 past 34.\nThat is not possible, so D4 must be a shaded cell.",
      set: [[30,1]] },
    // 9
    { hint: "Suppose H9 is a shaded cell.\nThen D9, E9, F9 and I9 are empty cells, since shading the marked cells would push row 9 past 10.\nThen D7 is a shaded cell, since column 4 can only reach 22 with the marked cells shaded.\nThen E3, E4, E5, E6 and E7 are shaded cells, since column 5 can only reach 26 with the marked cells shaded.\nThen H5 and H6 are empty cells, since shading the marked cells would push column 8 past 20.\nThen F5, G5 and I5 are empty cells, since shading the marked cells would push row 5 past 9.\nThen I6 is a shaded cell, since row 6 can only reach 26 with the marked cells shaded.\nThen I7 is an empty cell, since shading the marked cells would push row 7 past 23.\nNow a rule is broken at A9, B9, C9, D9, E9, F9, G9, H9 and I9: Shading the marked cells would push row 9 past 10.\nThat is not possible, so H9 must be an empty cell.",
      set: [[79,2]] },
    // 10
    { hint: "Suppose G5 is a shaded cell.\nThen D5, E5, F5, H5 and I5 are empty cells, since shading the marked cells would push row 5 past 9.\nThen E7 and E9 are shaded cells, since column 5 can only reach 26 with the marked cells shaded.\nThen G2, G3, G4 and G6 are empty cells, since shading the marked cells would push column 7 past 6.\nThen H4 and H6 are shaded cells, since column 8 can only reach 20 with the marked cells shaded.\nThen B4, E4 and F4 are shaded cells, since row 4 can only reach 34 with the marked cells shaded.\nThen B5 is a shaded cell, since row 5 can only reach 9 with the marked cells shaded.\nThen F9 and I9 are empty cells, since shading the marked cells would push row 9 past 10.\nNow a rule is broken at B1, B2, B3, B4, B5, B6, B7, B8 and B9: Shading the marked cells would push column 2 past 6.\nThat is not possible, so G5 must be an empty cell.",
      set: [[42,2]] },
    // 11
    { hint: "Suppose E7 is an empty cell.\nThen F7 and I7 are shaded cells, since row 7 can only reach 23 with the marked cells shaded.\nThen E5, E6 and E9 are shaded cells, since column 5 can only reach 26 with the marked cells shaded.\nThen F9 is an empty cell, since shading the marked cells would push column 6 past 14.\nThen F5, H5 and I5 are empty cells, since shading the marked cells would push row 5 past 9.\nThen A7 and D7 are empty cells, since shading the marked cells would push row 7 past 23.\nThen I9 is an empty cell, since shading the marked cells would push row 9 past 10.\nThen A6 and A9 are shaded cells, since column 1 can only reach 33 with the marked cells shaded.\nThen D9 is a shaded cell, since column 4 can only reach 22 with the marked cells shaded.\nThen H4 and H6 are shaded cells, since column 8 can only reach 20 with the marked cells shaded.\nThen I6 is a shaded cell, since column 9 can only reach 20 with the marked cells shaded.\nThen D5 is a shaded cell, since row 5 can only reach 9 with the marked cells shaded.\nThen D6, F6 and G6 are empty cells, since shading the marked cells would push row 6 past 26.\nThen D3 is a shaded cell, since column 4 can only reach 22 with the marked cells shaded.\nThen F4 is a shaded cell, since column 6 can only reach 14 with the marked cells shaded.\nThen A5 and B5 are empty cells, since shading the marked cells would push row 5 past 9.\nNow a rule is broken at A6, B6, C6, D6, E6, F6, G6, H6 and I6: Shading the marked cells would push row 6 past 26.\nThat is not possible, so E7 must be a shaded cell.",
      set: [[58,1]] },
    // 12
    { hint: "Suppose F9 is a shaded cell.\nThen E9 and I9 are empty cells, since shading the marked cells would push row 9 past 10.\nThen E3, E4, E5 and E6 are shaded cells, since column 5 can only reach 26 with the marked cells shaded.\nThen F6 and F7 are empty cells, since shading the marked cells would push column 6 past 14.\nThen F5, H5 and I5 are empty cells, since shading the marked cells would push row 5 past 9.\nThen I7 is a shaded cell, since row 7 can only reach 23 with the marked cells shaded.\nThen D9 is a shaded cell, since row 9 can only reach 10 with the marked cells shaded.\nThen E2 is an empty cell, since shading the marked cells would push column 5 past 26.\nThen H4 and H6 are shaded cells, since column 8 can only reach 20 with the marked cells shaded.\nThen I6 is a shaded cell, since column 9 can only reach 20 with the marked cells shaded.\nThen D5 is a shaded cell, since row 5 can only reach 9 with the marked cells shaded.\nThen G6 is an empty cell, since shading the marked cells would push row 6 past 26.\nThen D7 is an empty cell, since shading the marked cells would push row 7 past 23.\nThen A9 is an empty cell, since shading the marked cells would push row 9 past 10.\nThen A4, A5, A6 and A7 are shaded cells, since column 1 can only reach 33 with the marked cells shaded.\nThen D6 is an empty cell, since shading the marked cells would push column 4 past 22.\nThen E1 is a shaded cell, since column 5 can only reach 26 with the marked cells shaded.\nNow a rule is broken at A5, B5, C5, D5, E5, F5, G5, H5 and I5: Shading the marked cells would push row 5 past 9.\nThat is not possible, so F9 must be an empty cell.",
      set: [[77,2]] },
    // 13
    { hint: "Suppose A9 is an empty cell.\nThen I9 is a shaded cell, since row 9 can only reach 10 with the marked cells shaded.\nThen A4, A5, A6 and A7 are shaded cells, since column 1 can only reach 33 with the marked cells shaded.\nThen I5 is an empty cell, since shading the marked cells would push row 5 past 9.\nThen D9 and E9 are empty cells, since shading the marked cells would push row 9 past 10.\nThen D7 is a shaded cell, since column 4 can only reach 22 with the marked cells shaded.\nThen E3, E4, E5 and E6 are shaded cells, since column 5 can only reach 26 with the marked cells shaded.\nThen D5, F5 and H5 are empty cells, since shading the marked cells would push row 5 past 9.\nThen F7 and I7 are empty cells, since shading the marked cells would push row 7 past 23.\nNow a rule is broken at A9, B9, C9, D9, E9, F9, G9, H9 and I9: Shading the marked cells would push row 9 past 10.\nThat is not possible, so A9 must be a shaded cell.",
      set: [[72,1]] },
    // 14
    { hint: "Suppose D9 is an empty cell.\nThen I9 is a shaded cell, since row 9 can only reach 10 with the marked cells shaded.\nThen D7 is a shaded cell, since column 4 can only reach 22 with the marked cells shaded.\nThen I7 is an empty cell, since shading the marked cells would push row 7 past 23.\nThen E9 is an empty cell, since shading the marked cells would push row 9 past 10.\nThen E3, E4, E5 and E6 are shaded cells, since column 5 can only reach 26 with the marked cells shaded.\nThen F5, H5 and I5 are empty cells, since shading the marked cells would push row 5 past 9.\nThen F7 is a shaded cell, since row 7 can only reach 23 with the marked cells shaded.\nThen E2 is an empty cell, since shading the marked cells would push column 5 past 26.\nThen H4 and H6 are shaded cells, since column 8 can only reach 20 with the marked cells shaded.\nThen I6 is a shaded cell, since column 9 can only reach 20 with the marked cells shaded.\nThen D5 is a shaded cell, since row 5 can only reach 9 with the marked cells shaded.\nThen F6 and G6 are empty cells, since shading the marked cells would push row 6 past 26.\nThen A7 is an empty cell, since shading the marked cells would push row 7 past 23.\nThen A6 is a shaded cell, since column 1 can only reach 33 with the marked cells shaded.\nThen E1 is a shaded cell, since column 5 can only reach 26 with the marked cells shaded.\nThen F4 is a shaded cell, since column 6 can only reach 14 with the marked cells shaded.\nThen I2 and I3 are empty cells, since shading the marked cells would push column 9 past 20.\nThen G4 is an empty cell, since shading the marked cells would push row 4 past 34.\nThen A5 and B5 are empty cells, since shading the marked cells would push row 5 past 9.\nNow a rule is broken at A6, B6, C6, D6, E6, F6, G6, H6 and I6: Shading the marked cells would push row 6 past 26.\nThat is not possible, so D9 must be a shaded cell.",
      set: [[75,1]] },
    // 15
    { hint: "Shading the marked cells would push row 9 past 10.",
      set: [[80,2]] },
    // 16
    { hint: "Row 9 can only reach 10 with the marked cells shaded.",
      set: [[76,1]] },
    // 17
    { hint: "Suppose H5 is a shaded cell.\nThen B5, D5, E5, F5 and I5 are empty cells, since shading the marked cells would push row 5 past 9.\nThen I6 and I7 are shaded cells, since column 9 can only reach 20 with the marked cells shaded.\nThen A5 is a shaded cell, since row 5 can only reach 9 with the marked cells shaded.\nThen D7 and F7 are empty cells, since shading the marked cells would push row 7 past 23.\nThen D6 is a shaded cell, since column 4 can only reach 22 with the marked cells shaded.\nThen F3, F4 and F6 are shaded cells, since column 6 can only reach 14 with the marked cells shaded.\nThen H6 is an empty cell, since shading the marked cells would push row 6 past 26.\nThen A7 is a shaded cell, since row 7 can only reach 23 with the marked cells shaded.\nThen A6 is an empty cell, since shading the marked cells would push column 1 past 33.\nThen F2 is an empty cell, since shading the marked cells would push column 6 past 14.\nThen H3 and H4 are shaded cells, since column 8 can only reach 20 with the marked cells shaded.\nThen F1 is a shaded cell, since column 6 can only reach 14 with the marked cells shaded.\nThen H2 is an empty cell, since shading the marked cells would push column 8 past 20.\nThen I2 is a shaded cell, since row 2 can only reach 20 with the marked cells shaded.\nThen H1 is a shaded cell, since column 8 can only reach 20 with the marked cells shaded.\nThen I3 is an empty cell, since shading the marked cells would push column 9 past 20.\nThen E1, G1 and I1 are empty cells, since shading the marked cells would push row 1 past 18.\nThen E6 is a shaded cell, since column 5 can only reach 26 with the marked cells shaded.\nNow a rule is broken at I1, I2, I3, I4, I5, I6, I7, I8 and I9: Shading the marked cells would push column 9 past 20.\nThat is not possible, so H5 must be an empty cell.",
      set: [[43,2]] },
    // 18
    { hint: "Column 8 can only reach 20 with the marked cells shaded.",
      set: [[34,1],[52,1]] },
    // 19
    { hint: "Suppose I6 is an empty cell.\nThen I3, I5 and I7 are shaded cells, since column 9 can only reach 20 with the marked cells shaded.\nThen A5, B5, D5, E5 and F5 are empty cells, since shading the marked cells would push row 5 past 9.\nThen D7 and F7 are empty cells, since shading the marked cells would push row 7 past 23.\nThen D6 is a shaded cell, since column 4 can only reach 22 with the marked cells shaded.\nThen F3, F4 and F6 are shaded cells, since column 6 can only reach 14 with the marked cells shaded.\nThen I2 is an empty cell, since shading the marked cells would push column 9 past 20.\nThen A7 is a shaded cell, since row 7 can only reach 23 with the marked cells shaded.\nThen F2 is an empty cell, since shading the marked cells would push column 6 past 14.\nThen I1 is a shaded cell, since column 9 can only reach 20 with the marked cells shaded.\nThen H2 is a shaded cell, since row 2 can only reach 20 with the marked cells shaded.\nThen F1 is a shaded cell, since column 6 can only reach 14 with the marked cells shaded.\nThen H3 is an empty cell, since shading the marked cells would push column 8 past 20.\nThen D1, E1, G1 and H1 are empty cells, since shading the marked cells would push row 1 past 18.\nThen D3 is a shaded cell, since column 4 can only reach 22 with the marked cells shaded.\nThen E6 is a shaded cell, since column 5 can only reach 26 with the marked cells shaded.\nNow a rule is broken at H1, H2, H3, H4, H5, H6, H7, H8 and H9: Shading the marked cells would push column 8 past 20.\nThat is not possible, so I6 must be a shaded cell.",
      set: [[53,1]] },
    // 20
    { hint: "Suppose G6 is a shaded cell.\nThen D6, E6 and F6 are empty cells, since shading the marked cells would push row 6 past 26.\nThen G1, G2, G3 and G4 are empty cells, since shading the marked cells would push column 7 past 6.\nThen B4, E4 and F4 are shaded cells, since row 4 can only reach 34 with the marked cells shaded.\nThen B6 is a shaded cell, since row 6 can only reach 26 with the marked cells shaded.\nNow a rule is broken at B1, B2, B3, B4, B5, B6, B7, B8 and B9: Shading the marked cells would push column 2 past 6.\nThat is not possible, so G6 must be an empty cell.",
      set: [[51,2]] },
    // 21
    { hint: "Suppose G2 is an empty cell.\nThen G3 and G4 are shaded cells, since column 7 can only reach 6 with the marked cells shaded.\nNow a rule is broken at G1, G2, G3, G4, G5, G6, G7, G8 and G9: Shading the marked cells would push column 7 past 6.\nThat is not possible, so G2 must be a shaded cell.",
      set: [[15,1]] },
    // 22
    { hint: "Suppose F7 is a shaded cell.\nThen I7 is an empty cell, since shading the marked cells would push row 7 past 23.\nThen I2, I3 and I5 are shaded cells, since column 9 can only reach 20 with the marked cells shaded.\nThen E2, F2 and H2 are empty cells, since shading the marked cells would push row 2 past 20.\nThen A5, B5, D5, E5 and F5 are empty cells, since shading the marked cells would push row 5 past 9.\nThen D7 is a shaded cell, since row 7 can only reach 23 with the marked cells shaded.\nThen D3 and D6 are empty cells, since shading the marked cells would push column 4 past 22.\nThen E6 is a shaded cell, since column 5 can only reach 26 with the marked cells shaded.\nThen H3 is a shaded cell, since column 8 can only reach 20 with the marked cells shaded.\nThen I1 is an empty cell, since shading the marked cells would push column 9 past 20.\nThen D2 is a shaded cell, since row 2 can only reach 20 with the marked cells shaded.\nNow a rule is broken at A6, B6, C6, D6, E6, F6, G6, H6 and I6: Shading the marked cells would push row 6 past 26.\nThat is not possible, so F7 must be an empty cell.",
      set: [[59,2]] },
    // 23
    { hint: "Row 7 can only reach 23 with the marked cells shaded.",
      set: [[62,1]] },
    // 24
    { hint: "Shading the marked cells would push row 7 past 23.",
      set: [[57,2]] },
    // 25
    { hint: "Row 7 can only reach 23 with the marked cells shaded.",
      set: [[54,1]] },
    // 26
    { hint: "Shading the marked cells would push column 9 past 20.",
      set: [[44,2]] },
    // 27
    { hint: "Suppose F3 is an empty cell.\nThen F5 and F6 are shaded cells, since column 6 can only reach 14 with the marked cells shaded.\nThen D5 and E5 are empty cells, since shading the marked cells would push row 5 past 9.\nThen D6 and E6 are empty cells, since shading the marked cells would push row 6 past 26.\nNow a rule is broken at D1, D2, D3, D4, D5, D6, D7, D8 and D9: Shading the marked cells would push column 4 past 22.\nThat is not possible, so F3 must be a shaded cell.",
      set: [[23,1]] },
    // 28
    { hint: "Suppose F4 is an empty cell.\nThen E4 and G4 are shaded cells, since row 4 can only reach 34 with the marked cells shaded.\nThen F5 and F6 are shaded cells, since column 6 can only reach 14 with the marked cells shaded.\nThen G1 and G3 are empty cells, since shading the marked cells would push column 7 past 6.\nThen B4 is an empty cell, since shading the marked cells would push row 4 past 34.\nThen D5 and E5 are empty cells, since shading the marked cells would push row 5 past 9.\nThen D6 and E6 are empty cells, since shading the marked cells would push row 6 past 26.\nNow a rule is broken at D1, D2, D3, D4, D5, D6, D7, D8 and D9: Shading the marked cells would push column 4 past 22.\nThat is not possible, so F4 must be a shaded cell.",
      set: [[32,1]] },
    // 29
    { hint: "Suppose A4 is a shaded cell.\nThen G4 is an empty cell, since shading the marked cells would push row 4 past 34.\nThen A6 is an empty cell, since shading the marked cells would push column 1 past 33.\nThen G1 and G3 are shaded cells, since column 7 can only reach 6 with the marked cells shaded.\nThen B4 and E4 are shaded cells, since row 4 can only reach 34 with the marked cells shaded.\nThen B3, B5 and B6 are empty cells, since shading the marked cells would push column 2 past 6.\nNow a rule is broken at A4, B4, C4, D4, E4, F4, G4, H4 and I4: Shading the marked cells would push row 4 past 34.\nThat is not possible, so A4 must be an empty cell.",
      set: [[27,2]] },
    // 30
    { hint: "Suppose F2 is a shaded cell.\nThen H2 and I2 are empty cells, since shading the marked cells would push row 2 past 20.\nThen F6 is an empty cell, since shading the marked cells would push column 6 past 14.\nThen H3 is a shaded cell, since column 8 can only reach 20 with the marked cells shaded.\nThen I3 is a shaded cell, since column 9 can only reach 20 with the marked cells shaded.\nThen D3, E3 and G3 are empty cells, since shading the marked cells would push row 3 past 25.\nThen D6 and E6 are shaded cells, since row 6 can only reach 26 with the marked cells shaded.\nThen D5 is an empty cell, since shading the marked cells would push column 4 past 22.\nThen E5 is an empty cell, since shading the marked cells would push column 5 past 26.\nThen F5 is a shaded cell, since column 6 can only reach 14 with the marked cells shaded.\nThen G4 is a shaded cell, since column 7 can only reach 6 with the marked cells shaded.\nThen H1 is an empty cell, since shading the marked cells would push column 8 past 20.\nThen I1 is an empty cell, since shading the marked cells would push column 9 past 20.\nThen B3 is a shaded cell, since row 3 can only reach 25 with the marked cells shaded.\nThen B4 and E4 are empty cells, since shading the marked cells would push row 4 past 34.\nThen A5 and B5 are shaded cells, since row 5 can only reach 9 with the marked cells shaded.\nThen A6 and B6 are empty cells, since shading the marked cells would push row 6 past 26.\nThen A3 is a shaded cell, since column 1 can only reach 33 with the marked cells shaded.\nNow a rule is broken at B1, B2, B3, B4, B5, B6, B7, B8 and B9: Shading the marked cells would push column 2 past 6.\nThat is not possible, so F2 must be an empty cell.",
      set: [[14,2]] },
    // 31
    { hint: "Column 6 can only reach 14 with the marked cells shaded.",
      set: [[50,1]] },
    // 32
    { hint: "Shading the marked cells would push row 6 past 26.",
      set: [[48,2],[49,2]] },
    // 33
    { hint: "Row 6 can only reach 26 with the marked cells shaded.",
      set: [[45,1],[46,1]] },
    // 34
    { hint: "Shading the marked cells would push column 1 past 33.",
      set: [[36,2]] },
    // 35
    { hint: "Shading the marked cells would push column 2 past 6.",
      set: [[1,2],[10,2],[19,2],[28,2],[37,2]] },
    // 36
    { hint: "Row 4 can only reach 34 with the marked cells shaded.",
      set: [[33,1]] },
    // 37
    { hint: "Shading the marked cells would push row 4 past 34.",
      set: [[31,2]] },
    // 38
    { hint: "Column 4 can only reach 22 with the marked cells shaded.",
      set: [[21,1],[39,1]] },
    // 39
    { hint: "Shading the marked cells would push row 5 past 9.",
      set: [[41,2]] },
    // 40
    { hint: "Row 5 can only reach 9 with the marked cells shaded.",
      set: [[40,1]] },
    // 41
    { hint: "Shading the marked cells would push column 4 past 22.",
      set: [[12,2]] },
    // 42
    { hint: "Column 4 can only reach 22 with the marked cells shaded.",
      set: [[3,1]] },
    // 43
    { hint: "Column 5 can only reach 26 with the marked cells shaded.",
      set: [[13,1],[22,1]] },
    // 44
    { hint: "Shading the marked cells would push row 2 past 20.",
      set: [[17,2]] },
    // 45
    { hint: "Row 2 can only reach 20 with the marked cells shaded.",
      set: [[16,1]] },
    // 46
    { hint: "Shading the marked cells would push row 2 past 20.",
      set: [[9,2]] },
    // 47
    { hint: "Column 1 can only reach 33 with the marked cells shaded.",
      set: [[18,1]] },
    // 48
    { hint: "Shading the marked cells would push column 1 past 33.",
      set: [[0,2]] },
    // 49
    { hint: "Shading the marked cells would push column 5 past 26.",
      set: [[4,2]] },
    // 50
    { hint: "Column 6 can only reach 14 with the marked cells shaded.",
      set: [[5,1]] },
    // 51
    { hint: "Shading the marked cells would push row 1 past 18.",
      set: [[8,2]] },
    // 52
    { hint: "Row 1 can only reach 18 with the marked cells shaded.",
      set: [[7,1]] },
    // 53
    { hint: "Shading the marked cells would push row 1 past 18.",
      set: [[6,2]] },
    // 54
    { hint: "Shading the marked cells would push column 7 past 6.",
      set: [[24,2]] },
    // 55
    { hint: "Row 3 can only reach 25 with the marked cells shaded.",
      set: [[26,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
