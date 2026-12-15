// Gappy, board 02 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('gappy', 2, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoiZ2FwcHkiLCJkIjp7Im4iOjEwLCJjIjoiLTEsLTEsNSwtMSwtMSwtMSw1LC0xLDcsLTEsLTEsLTEsLTEsLTEsMiw4LC0xLC0xLC0xLC0xIn19',
  steps: [
    // 1
    { hint: "The gap of 5 in column 3 can not use these cells.",
      set: [[42,2],[52,2]] },
    // 2
    { hint: "The gap of 5 in column 7 can not use these cells.",
      set: [[46,2],[56,2]] },
    // 3
    { hint: "The gap of 7 in column 9 can not use these cells.",
      set: [[28,2],[38,2],[48,2],[58,2],[68,2],[78,2]] },
    // 4
    { hint: "The gap of 2 in row 5 can not use these cells.",
      set: [[45,2],[49,2]] },
    // 5
    { hint: "The gap of 8 in row 6 only fits with these cells shaded.",
      set: [[50,1],[59,1]] },
    // 6
    { hint: "Row 6 already has its two shaded cells.",
      set: [[51,2],[53,2],[54,2],[55,2],[57,2]] },
    // 7
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[40,2],[41,2]] },
    // 8
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[60,2],[61,2]] },
    // 9
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[69,2]] },
    // 10
    { hint: "The gap of 2 in row 5 only fits with these cells shaded.",
      set: [[44,1],[47,1]] },
    // 11
    { hint: "Row 5 already has its two shaded cells.",
      set: [[43,2]] },
    // 12
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[33,2],[34,2]] },
    // 13
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[35,2]] },
    // 14
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[36,2],[37,2]] },
    // 15
    { hint: "The gap of 5 in column 7 can not use these cells.",
      set: [[96,2]] },
    // 16
    { hint: "Suppose F2 is a shaded cell.\nThen E1, F1, E2, G1, G2, E3, F3 and G3 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken.\nThat is not possible, so F2 must be a white cell.",
      set: [[15,2]] },
    // 17
    { hint: "Suppose B3 is a shaded cell.\nThen A2, B2, A3, C2, C3, A4, B4 and C4 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at A4, B4, C4, D4, E4, F4, G4, H4, I4 and J4: Row 4 already has its two shaded cells.\nThat is not possible, so B3 must be a white cell.",
      set: [[21,2]] },
    // 18
    { hint: "Suppose F8 is a shaded cell.\nThen E7, F7, E8, G7, G8, E9, F9 and G9 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken.\nThat is not possible, so F8 must be a white cell.",
      set: [[75,2]] },
    // 19
    { hint: "Suppose H8 is a shaded cell.\nThen H1, H2, H3, H7, H9 and H10 are white cells, since column 8 already has its two shaded cells.\nThen G7, G8, G9 and I9 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken.\nThat is not possible, so H8 must be a white cell.",
      set: [[77,2]] },
    // 20
    { hint: "Suppose J9 is a shaded cell.\nThen J1, J2, J3, J4, J8 and J10 are white cells, since column 10 already has its two shaded cells.\nThen I9 and I10 are white cells, since shaded cells never touch, not even at a corner.\nThen I1 and I2 are shaded cells, since column 9 needs two shaded cells, and only these are left.\nNow a rule is broken at H1, I1, H2 and I2: Shaded cells never touch, not even at a corner.\nThat is not possible, so J9 must be a white cell.",
      set: [[89,2]] },
    // 21
    { hint: "Suppose J10 is a shaded cell.\nThen J1, J2, J3, J4 and J8 are white cells, since column 10 already has its two shaded cells.\nThen I9 and I10 are white cells, since shaded cells never touch, not even at a corner.\nThen I1 and I2 are shaded cells, since column 9 needs two shaded cells, and only these are left.\nNow a rule is broken at H1, I1, H2 and I2: Shaded cells never touch, not even at a corner.\nThat is not possible, so J10 must be a white cell.",
      set: [[99,2]] },
    // 22
    { hint: "Suppose J1 is a shaded cell.\nThen J2, J3, J4 and J8 are white cells, since column 10 already has its two shaded cells.\nThen I1 and I2 are white cells, since shaded cells never touch, not even at a corner.\nThen I9 and I10 are shaded cells, since column 9 needs two shaded cells, and only these are left.\nThen H9 is a white cell, since shaded cells never touch, not even at a corner.\nNow a rule is broken at H9, I9, H10 and I10: Shaded cells never touch, not even at a corner.\nThat is not possible, so J1 must be a white cell.",
      set: [[9,2]] },
    // 23
    { hint: "Suppose J2 is a shaded cell.\nThen J3, J4 and J8 are white cells, since column 10 already has its two shaded cells.\nThen I1 and I2 are white cells, since shaded cells never touch, not even at a corner.\nThen I9 and I10 are shaded cells, since column 9 needs two shaded cells, and only these are left.\nThen H9 is a white cell, since shaded cells never touch, not even at a corner.\nNow a rule is broken at H9, I9, H10 and I10: Shaded cells never touch, not even at a corner.\nThat is not possible, so J2 must be a white cell.",
      set: [[19,2]] },
    // 24
    { hint: "Suppose H10 is a shaded cell.\nThen H1, H2, H3, H7 and H9 are white cells, since column 8 already has its two shaded cells.\nThen G9, I9 and I10 are white cells, since shaded cells never touch, not even at a corner.\nThen I1 and I2 are shaded cells, since column 9 needs two shaded cells, and only these are left.\nNow a rule is broken at H1, I1, H2 and I2: Shaded cells never touch, not even at a corner.\nThat is not possible, so H10 must be a white cell.",
      set: [[97,2]] },
    // 25
    { hint: "Suppose H9 is a shaded cell.\nThen H1, H2, H3 and H7 are white cells, since column 8 already has its two shaded cells.\nThen G8, G9, I9 and I10 are white cells, since shaded cells never touch, not even at a corner.\nThen I1 and I2 are shaded cells, since column 9 needs two shaded cells, and only these are left.\nNow a rule is broken at H1, I1, H2 and I2: Shaded cells never touch, not even at a corner.\nThat is not possible, so H9 must be a white cell.",
      set: [[87,2]] },
    // 26
    { hint: "Suppose H1 is a shaded cell.\nThen H2, H3 and H7 are white cells, since column 8 already has its two shaded cells.\nThen G1, G2, I1 and I2 are white cells, since shaded cells never touch, not even at a corner.\nThen I9 and I10 are shaded cells, since column 9 needs two shaded cells, and only these are left.\nThen J8 is a white cell, since shaded cells never touch, not even at a corner.\nNow a rule is broken at H9, I9, H10 and I10: Shaded cells never touch, not even at a corner.\nThat is not possible, so H1 must be a white cell.",
      set: [[7,2]] },
    // 27
    { hint: "Suppose H2 is a shaded cell.\nThen H3 and H7 are white cells, since column 8 already has its two shaded cells.\nThen G1, G2, I1, I2 and G3 are white cells, since shaded cells never touch, not even at a corner.\nThen I9 and I10 are shaded cells, since column 9 needs two shaded cells, and only these are left.\nThen J8 is a white cell, since shaded cells never touch, not even at a corner.\nNow a rule is broken at H9, I9, H10 and I10: Shaded cells never touch, not even at a corner.\nThat is not possible, so H2 must be a white cell.",
      set: [[17,2]] },
    // 28
    { hint: "Suppose G2 is a shaded cell.\nThen F1, G1, F3, G3 and H3 are white cells, since shaded cells never touch, not even at a corner.\nThen H7 is a shaded cell, since column 8 needs two shaded cells, and only these are left.\nThen G7 and G8 are white cells, since shaded cells never touch, not even at a corner.\nThen G9 is a shaded cell, since column 7 needs two shaded cells, and only these are left.\nThen F9 and F10 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at F1, F2, F3, F4, F5, F6, F7, F8, F9 and F10: Column 6 already has its two shaded cells.\nThat is not possible, so G2 must be a white cell.",
      set: [[16,2]] },
    // 29
    { hint: "The gap of 5 in column 7 can not use these cells.",
      set: [[76,2]] },
    // 30
    { hint: "Suppose C9 is a shaded cell.\nThen B8, C8, B9, D8, D9, B10, C10 and D10 are white cells, since shaded cells never touch, not even at a corner.\nThen C3 is a shaded cell, since the gap of 5 in column 3 only fits with these cells shaded.\nThen C1, C2, C4 and C7 are white cells, since the gap of 5 in column 3 can not use these cells.\nThen B2, D2, D3 and B4 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at B1, B2, B3, B4, B5, B6, B7, B8, B9 and B10: Column 2 already has its two shaded cells.\nThat is not possible, so C9 must be a white cell.",
      set: [[82,2]] },
    // 31
    { hint: "The gap of 5 in column 3 can not use these cells.",
      set: [[22,2]] },
    // 32
    { hint: "Suppose C2 is a shaded cell.\nThen B1, C1, B2, D1, D2 and D3 are white cells, since shaded cells never touch, not even at a corner.\nThen C8 is a shaded cell, since the gap of 5 in column 3 only fits with these cells shaded.\nThen C4, C7 and C10 are white cells, since the gap of 5 in column 3 can not use these cells.\nThen B8, D7, D8, B9 and D9 are white cells, since shaded cells never touch, not even at a corner.\nThen B4 and B10 are shaded cells, since column 2 needs two shaded cells, and only these are left.\nNow a rule is broken at D1, D2, D3, D4, D5, D6, D7, D8, D9 and D10: Column 4 already has its two shaded cells.\nThat is not possible, so C2 must be a white cell.",
      set: [[12,2]] },
    // 33
    { hint: "The gap of 5 in column 3 can not use these cells.",
      set: [[72,2]] },
    // 34
    { hint: "Suppose D9 is a shaded cell.\nThen D8, E8, E9, C10, D10 and E10 are white cells, since shaded cells never touch, not even at a corner.\nThen C1 and C7 are shaded cells, since the gap of 5 in column 3 only fits with these cells shaded.\nThen C4 is a white cell, since the gap of 5 in column 3 can not use these cells.\nThen B1, B2, D1, D2, D7 and B8 are white cells, since shaded cells never touch, not even at a corner.\nThen D3 is a shaded cell, since column 4 needs two shaded cells, and only these are left.\nThen A8 and J8 are shaded cells, since row 8 needs two shaded cells, and only these are left.\nThen E2, E3, A9, B9 and I9 are white cells, since shaded cells never touch, not even at a corner.\nThen A1, A2, A3, A4 and A10 are white cells, since column 1 already has its two shaded cells.\nThen B4 and B10 are shaded cells, since column 2 needs two shaded cells, and only these are left.\nThen J3 and J4 are white cells, since column 10 already has its two shaded cells.\nNow a rule is broken at A2, B2, C2, D2, E2, F2, G2, H2, I2 and J2: Row 2 already has its two shaded cells.\nThat is not possible, so D9 must be a white cell.",
      set: [[83,2]] },
    // 35
    { hint: "Suppose B4 is a shaded cell.\nThen A3, A4 and C4 are white cells, since shaded cells never touch, not even at a corner.\nThen J4 is a shaded cell, since row 4 needs two shaded cells, and only these are left.\nThen J3 is a white cell, since shaded cells never touch, not even at a corner.\nThen J8 is a white cell, since column 10 already has its two shaded cells.\nThen C1 and C7 are shaded cells, since the gap of 5 in column 3 only fits with these cells shaded.\nThen C10 is a white cell, since the gap of 5 in column 3 can not use these cells.\nThen B1, B2, D1, D2, D7, B8 and D8 are white cells, since shaded cells never touch, not even at a corner.\nThen D3 and D10 are shaded cells, since column 4 needs two shaded cells, and only these are left.\nThen A8 and E8 are shaded cells, since row 8 needs two shaded cells, and only these are left.\nThen E2, E3, E7, F7, A9, B9, E9, F9 and E10 are white cells, since shaded cells never touch, not even at a corner.\nThen A1, A2 and A10 are white cells, since column 1 already has its two shaded cells.\nThen B10 is a shaded cell, since column 2 needs two shaded cells, and only these are left.\nThen E1 is a white cell, since column 5 already has its two shaded cells.\nNow a rule is broken at A2, B2, C2, D2, E2, F2, G2, H2, I2 and J2: Row 2 already has its two shaded cells.\nThat is not possible, so B4 must be a white cell.",
      set: [[31,2]] },
    // 36
    { hint: "Suppose A9 is a shaded cell.\nThen A1, A2, A3, A4, A8 and A10 are white cells, since column 1 already has its two shaded cells.\nThen C4 and J4 are shaded cells, since row 4 needs two shaded cells, and only these are left.\nThen D3, J3, B8, B9 and B10 are white cells, since shaded cells never touch, not even at a corner.\nThen B1 and B2 are shaded cells, since column 2 needs two shaded cells, and only these are left.\nThen J8 is a white cell, since column 10 already has its two shaded cells.\nThen D8 and E8 are shaded cells, since row 8 needs two shaded cells, and only these are left.\nNow a rule is broken at A1, B1, A2 and B2: Shaded cells never touch, not even at a corner.\nThat is not possible, so A9 must be a white cell.",
      set: [[80,2]] },
    // 37
    { hint: "Suppose A1 is a shaded cell.\nThen A2, A3, A4, A8 and A10 are white cells, since column 1 already has its two shaded cells.\nThen C4 and J4 are shaded cells, since row 4 needs two shaded cells, and only these are left.\nThen B1, B2, D3 and J3 are white cells, since shaded cells never touch, not even at a corner.\nThen J8 is a white cell, since column 10 already has its two shaded cells.\nThen C10 is a shaded cell, since the gap of 5 in column 3 only fits with these cells shaded.\nThen C1 and C7 are white cells, since the gap of 5 in column 3 can not use these cells.\nThen B9, B10 and D10 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at B1, B2, B3, B4, B5, B6, B7, B8, B9 and B10: Column 2 already has its two shaded cells.\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 38
    { hint: "Suppose A2 is a shaded cell.\nThen A3, A4, A8 and A10 are white cells, since column 1 already has its two shaded cells.\nThen C4 and J4 are shaded cells, since row 4 needs two shaded cells, and only these are left.\nThen B1, B2, D3 and J3 are white cells, since shaded cells never touch, not even at a corner.\nThen J8 is a white cell, since column 10 already has its two shaded cells.\nThen C10 is a shaded cell, since the gap of 5 in column 3 only fits with these cells shaded.\nThen C1 and C7 are white cells, since the gap of 5 in column 3 can not use these cells.\nThen B9, B10 and D10 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at B1, B2, B3, B4, B5, B6, B7, B8, B9 and B10: Column 2 already has its two shaded cells.\nThat is not possible, so A2 must be a white cell.",
      set: [[10,2]] },
    // 39
    { hint: "Suppose A8 is a shaded cell.\nThen A3, A4 and A10 are white cells, since column 1 already has its two shaded cells.\nThen C4 and J4 are shaded cells, since row 4 needs two shaded cells, and only these are left.\nThen D3, J3, B8 and B9 are white cells, since shaded cells never touch, not even at a corner.\nThen J8 is a white cell, since column 10 already has its two shaded cells.\nThen C10 is a shaded cell, since the gap of 5 in column 3 only fits with these cells shaded.\nThen C1 and C7 are white cells, since the gap of 5 in column 3 can not use these cells.\nThen B10 and D10 are white cells, since shaded cells never touch, not even at a corner.\nThen B1 and B2 are shaded cells, since column 2 needs two shaded cells, and only these are left.\nNow a rule is broken at A1, B1, A2 and B2: Shaded cells never touch, not even at a corner.\nThat is not possible, so A8 must be a white cell.",
      set: [[70,2]] },
    // 40
    { hint: "Suppose B9 is a shaded cell.\nThen B8, A10, B10 and C10 are white cells, since shaded cells never touch, not even at a corner.\nThen C1 and C7 are shaded cells, since the gap of 5 in column 3 only fits with these cells shaded.\nThen C4 is a white cell, since the gap of 5 in column 3 can not use these cells.\nThen A4 and J4 are shaded cells, since row 4 needs two shaded cells, and only these are left.\nThen B1, B2, D1, D2, A3, J3, D7 and D8 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at B1, B2, B3, B4, B5, B6, B7, B8, B9 and B10: Column 2 already has its two shaded cells.\nThat is not possible, so B9 must be a white cell.",
      set: [[81,2]] },
    // 41
    { hint: "Suppose F10 is a shaded cell.\nThen E9, F9, E10 and G9 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at A9, B9, C9, D9, E9, F9, G9, H9, I9 and J9: Row 9 already has its two shaded cells.\nThat is not possible, so F10 must be a white cell.",
      set: [[95,2]] },
    // 42
    { hint: "Suppose C10 is a white cell.\nThen C1 and C7 are shaded cells, since the gap of 5 in column 3 only fits with these cells shaded.\nThen C4 is a white cell, since the gap of 5 in column 3 can not use these cells.\nThen A4 and J4 are shaded cells, since row 4 needs two shaded cells, and only these are left.\nThen B1, B2, D1, D2, A3, J3, D7, B8 and D8 are white cells, since shaded cells never touch, not even at a corner.\nThen A10 is a white cell, since column 1 already has its two shaded cells.\nNow a rule is broken at B1, B2, B3, B4, B5, B6, B7, B8, B9 and B10: Column 2 already has its two shaded cells.\nThat is not possible, so C10 must be a shaded cell.",
      set: [[92,1]] },
    // 43
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[91,2]] },
    // 44
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[93,2]] },
    // 45
    { hint: "The gap of 5 in column 3 only fits with these cells shaded.",
      set: [[32,1]] },
    // 46
    { hint: "Column 3 already has its two shaded cells.",
      set: [[2,2],[62,2]] },
    // 47
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[23,2]] },
    // 48
    { hint: "Suppose B8 is a white cell.\nThen B1 and B2 are shaded cells, since column 2 needs two shaded cells, and only these are left.\nNow a rule is broken at A1, B1, A2 and B2: Shaded cells never touch, not even at a corner.\nThat is not possible, so B8 must be a shaded cell.",
      set: [[71,1]] },
    // 49
    { hint: "Suppose E7 is a shaded cell.\nThen E1, E2, E3, E8, E9 and E10 are white cells, since column 5 already has its two shaded cells.\nThen D7, F7 and D8 are white cells, since shaded cells never touch, not even at a corner.\nThen D1 and D2 are shaded cells, since column 4 needs two shaded cells, and only these are left.\nThen J8 is a shaded cell, since row 8 needs two shaded cells, and only these are left.\nNow a rule is broken at C1, D1, C2 and D2: Shaded cells never touch, not even at a corner.\nThat is not possible, so E7 must be a white cell.",
      set: [[64,2]] },
    // 50
    { hint: "Suppose E2 is a shaded cell.\nThen E1, E3, E8, E9 and E10 are white cells, since column 5 already has its two shaded cells.\nThen D1, D2, F1 and F3 are white cells, since shaded cells never touch, not even at a corner.\nThen D7 and D8 are shaded cells, since column 4 needs two shaded cells, and only these are left.\nThen F7 and F9 are shaded cells, since column 6 needs two shaded cells, and only these are left.\nThen G7 and H7 are white cells, since row 7 already has its two shaded cells.\nThen J8 is a white cell, since row 8 already has its two shaded cells.\nNow a rule is broken at C7, D7, C8 and D8: Shaded cells never touch, not even at a corner.\nThat is not possible, so E2 must be a white cell.",
      set: [[14,2]] },
    // 51
    { hint: "Suppose E1 is a shaded cell.\nThen E3, E8, E9 and E10 are white cells, since column 5 already has its two shaded cells.\nThen D1, D2 and F1 are white cells, since shaded cells never touch, not even at a corner.\nThen D7 and D8 are shaded cells, since column 4 needs two shaded cells, and only these are left.\nThen B2 and I2 are shaded cells, since row 2 needs two shaded cells, and only these are left.\nThen J8 is a white cell, since row 8 already has its two shaded cells.\nThen B1, I1, A3, H3 and J3 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at C7, D7, C8 and D8: Shaded cells never touch, not even at a corner.\nThat is not possible, so E1 must be a white cell.",
      set: [[4,2]] },
    // 52
    { hint: "Suppose G1 is a shaded cell.\nThen F1 is a white cell, since shaded cells never touch, not even at a corner.\nThen G7 is a shaded cell, since the gap of 5 in column 7 only fits with these cells shaded.\nThen G3 and G9 are white cells, since the gap of 5 in column 7 can not use these cells.\nThen F7 and H7 are white cells, since shaded cells never touch, not even at a corner.\nThen F3 and F9 are shaded cells, since column 6 needs two shaded cells, and only these are left.\nThen H3 is a shaded cell, since column 8 needs two shaded cells, and only these are left.\nThen A3, E3 and J3 are white cells, since row 3 already has its two shaded cells.\nThen D7 is a shaded cell, since row 7 needs two shaded cells, and only these are left.\nThen I2, D8, E8, E9 and E10 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at E1, E2, E3, E4, E5, E6, E7, E8, E9 and E10: Column 5 already has its two shaded cells.\nThat is not possible, so G1 must be a white cell.",
      set: [[6,2]] },
    // 53
    { hint: "The gap of 5 in column 7 only fits with these cells shaded.",
      set: [[26,1],[86,1]] },
    // 54
    { hint: "Column 7 already has its two shaded cells.",
      set: [[66,2]] },
    // 55
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[25,2]] },
    // 56
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[27,2]] },
    // 57
    { hint: "Column 8 needs two shaded cells, and only these are left.",
      set: [[67,1]] },
    // 58
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[85,2]] },
    // 59
    { hint: "Column 6 needs two shaded cells, and only these are left.",
      set: [[5,1],[65,1]] },
    // 60
    { hint: "Row 7 already has its two shaded cells.",
      set: [[63,2]] },
    // 61
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[74,2]] },
    // 62
    { hint: "Suppose D8 is a white cell.\nThen D1 and D2 are shaded cells, since column 4 needs two shaded cells, and only these are left.\nThen B1 and I1 are white cells, since row 1 already has its two shaded cells.\nThen J8 is a shaded cell, since row 8 needs two shaded cells, and only these are left.\nNow a rule is broken at C1, D1, C2 and D2: Shaded cells never touch, not even at a corner.\nThat is not possible, so D8 must be a shaded cell.",
      set: [[73,1]] },
    // 63
    { hint: "Row 8 already has its two shaded cells.",
      set: [[79,2]] },
    // 64
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[84,2]] },
    // 65
    { hint: "Row 9 needs two shaded cells, and only these are left.",
      set: [[88,1]] },
    // 66
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[98,2]] },
    // 67
    { hint: "The gap of 7 in column 9 only fits with these cells shaded.",
      set: [[8,1]] },
    // 68
    { hint: "Column 9 already has its two shaded cells.",
      set: [[18,2]] },
    // 69
    { hint: "Row 1 already has its two shaded cells.",
      set: [[1,2],[3,2]] },
    // 70
    { hint: "Column 2 needs two shaded cells, and only these are left.",
      set: [[11,1]] },
    // 71
    { hint: "Column 4 needs two shaded cells, and only these are left.",
      set: [[13,1]] },
    // 72
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[20,2]] },
    // 73
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[24,2]] },
    // 74
    { hint: "Column 5 needs two shaded cells, and only these are left.",
      set: [[94,1]] },
    // 75
    { hint: "Row 3 needs two shaded cells, and only these are left.",
      set: [[29,1]] },
    // 76
    { hint: "Column 10 already has its two shaded cells.",
      set: [[39,2]] },
    // 77
    { hint: "Row 4 needs two shaded cells, and only these are left.",
      set: [[30,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
