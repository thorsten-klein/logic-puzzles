// Gappy, board 03 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('gappy', 3, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoiZ2FwcHkiLCJkIjp7Im4iOjEwLCJjIjoiLTEsMSwtMSwtMSwyLC0xLC0xLC0xLDIsMywtMSwtMSwzLC0xLC0xLDIsLTEsLTEsLTEsLTEifX0',
  steps: [
    // 1
    { hint: "Suppose J2 is a shaded cell.\nThen I1, J1, I2, I3 and J3 are white cells, since shaded cells never touch, not even at a corner.\nThen J6 is a shaded cell, since the gap of 3 in column 10 only fits with these cells shaded.\nThen J4, J5, J7, J8, J9 and J10 are white cells, since the gap of 3 in column 10 can not use these cells.\nThen I5, I6 and I7 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken.\nThat is not possible, so J2 must be a white cell.",
      set: [[19,2]] },
    // 2
    { hint: "Suppose J9 is a shaded cell.\nThen I8, J8, I9, I10 and J10 are white cells, since shaded cells never touch, not even at a corner.\nThen J5 is a shaded cell, since the gap of 3 in column 10 only fits with these cells shaded.\nThen J1, J3, J4, J6 and J7 are white cells, since the gap of 3 in column 10 can not use these cells.\nThen I4, I5 and I6 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken.\nThat is not possible, so J9 must be a white cell.",
      set: [[89,2]] },
    // 3
    { hint: "Suppose J3 is a shaded cell.\nThen I2, I3, I4 and J4 are white cells, since shaded cells never touch, not even at a corner.\nThen I1 is a white cell, since the gap of 2 in column 9 can not use these cells.\nThen J7 is a shaded cell, since the gap of 3 in column 10 only fits with these cells shaded.\nThen J1, J5, J6, J8 and J10 are white cells, since the gap of 3 in column 10 can not use these cells.\nThen I6, I7 and I8 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken.\nThat is not possible, so J3 must be a white cell.",
      set: [[29,2]] },
    // 4
    { hint: "The gap of 3 in column 10 can not use these cells.",
      set: [[69,2]] },
    // 5
    { hint: "Suppose J8 is a shaded cell.\nThen I7, I8 and I9 are white cells, since shaded cells never touch, not even at a corner.\nThen I10 is a white cell, since the gap of 2 in column 9 can not use these cells.\nThen J4 is a shaded cell, since the gap of 3 in column 10 only fits with these cells shaded.\nThen J1, J5, J6 and J10 are white cells, since the gap of 3 in column 10 can not use these cells.\nThen I3, I4 and I5 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken.\nThat is not possible, so J8 must be a white cell.",
      set: [[79,2]] },
    // 6
    { hint: "The gap of 3 in column 10 can not use these cells.",
      set: [[39,2]] },
    // 7
    { hint: "Suppose I2 is a shaded cell.\nThen H1, I1, H2, J1, H3 and I3 are white cells, since shaded cells never touch, not even at a corner.\nThen I5 is a shaded cell, since the gap of 2 in column 9 only fits with these cells shaded.\nThen I4, I6, I7, I8, I9 and I10 are white cells, since the gap of 2 in column 9 can not use these cells.\nThen H4, H5, J5, H6 and J6 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at J1, J2, J3, J4, J5, J6, J7, J8, J9 and J10: Column 10 already has its two shaded cells.\nThat is not possible, so I2 must be a white cell.",
      set: [[18,2]] },
    // 8
    { hint: "Suppose I9 is a shaded cell.\nThen H8, I8, H9, H10, I10 and J10 are white cells, since shaded cells never touch, not even at a corner.\nThen I6 is a shaded cell, since the gap of 2 in column 9 only fits with these cells shaded.\nThen I1, I3, I4, I5 and I7 are white cells, since the gap of 2 in column 9 can not use these cells.\nThen H5, H6, J5, J6 and H7 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at J1, J2, J3, J4, J5, J6, J7, J8, J9 and J10: Column 10 already has its two shaded cells.\nThat is not possible, so I9 must be a white cell.",
      set: [[88,2]] },
    // 9
    { hint: "Suppose I3 is a shaded cell.\nThen H2, H3, H4 and I4 are white cells, since shaded cells never touch, not even at a corner.\nThen I6 is a shaded cell, since the gap of 2 in column 9 only fits with these cells shaded.\nThen I1, I5, I7, I8 and I10 are white cells, since the gap of 2 in column 9 can not use these cells.\nThen H5, H6, J5, J6 and H7 are white cells, since shaded cells never touch, not even at a corner.\nThen J1 and J10 are shaded cells, since column 10 needs two shaded cells, and only these are left.\nNow a rule is broken.\nThat is not possible, so I3 must be a white cell.",
      set: [[28,2]] },
    // 10
    { hint: "The gap of 2 in column 9 can not use these cells.",
      set: [[58,2]] },
    // 11
    { hint: "Suppose I5 is a shaded cell.\nThen H4, I4, H5, J5, H6 and J6 are white cells, since shaded cells never touch, not even at a corner.\nThen J1 and J10 are shaded cells, since column 10 needs two shaded cells, and only these are left.\nThen I1 and I10 are white cells, since shaded cells never touch, not even at a corner.\nThen I8 is a shaded cell, since the gap of 2 in column 9 only fits with these cells shaded.\nThen I7 is a white cell, since the gap of 2 in column 9 can not use these cells.\nThen H7, H8 and H9 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken.\nThat is not possible, so I5 must be a white cell.",
      set: [[48,2]] },
    // 12
    { hint: "The gap of 2 in column 9 can not use these cells.",
      set: [[78,2]] },
    // 13
    { hint: "Suppose H7 is a shaded cell.\nThen G6, H6, G7, I7, G8 and H8 are white cells, since shaded cells never touch, not even at a corner.\nThen I1 and I4 are shaded cells, since the gap of 2 in column 9 only fits with these cells shaded.\nThen I10 is a white cell, since the gap of 2 in column 9 can not use these cells.\nThen H1, H2, J1, H3, H4, H5 and J5 are white cells, since shaded cells never touch, not even at a corner.\nThen J6 and J10 are shaded cells, since column 10 needs two shaded cells, and only these are left.\nThen D3 is a white cell, since the gap of 3 in row 3 can not use these cells.\nNow a rule is broken.\nThat is not possible, so H7 must be a white cell.",
      set: [[67,2]] },
    // 14
    { hint: "Suppose F5 is a shaded cell.\nThen E4, F4, E5, G4, G5, E6, F6 and G6 are white cells, since shaded cells never touch, not even at a corner.\nThen E7 and E10 are shaded cells, since the gap of 2 in column 5 only fits with these cells shaded.\nThen E1, E2, E3, E8 and E9 are white cells, since the gap of 2 in column 5 can not use these cells.\nThen D6, D7, F7, D8, F8, D9, D10, F9 and F10 are white cells, since shaded cells never touch, not even at a corner.\nThen A3 is a white cell, since the gap of 3 in row 3 can not use these cells.\nNow a rule is broken.\nThat is not possible, so F5 must be a white cell.",
      set: [[45,2]] },
    // 15
    { hint: "Suppose H6 is a shaded cell.\nThen G5, H5, G6, G7 and I7 are white cells, since shaded cells never touch, not even at a corner.\nThen I1 and I4 are shaded cells, since the gap of 2 in column 9 only fits with these cells shaded.\nThen I10 is a white cell, since the gap of 2 in column 9 can not use these cells.\nThen H1, H2, J1, H3, H4 and J5 are white cells, since shaded cells never touch, not even at a corner.\nThen J6 and J10 are shaded cells, since column 10 needs two shaded cells, and only these are left.\nThen A6, B6, C6, D6, E6 and F6 are white cells, since row 6 already has its two shaded cells.\nThen E3 and E9 are white cells, since the gap of 2 in column 5 can not use these cells.\nThen A3 and D3 are white cells, since the gap of 3 in row 3 can not use these cells.\nNow a rule is broken.\nThat is not possible, so H6 must be a white cell.",
      set: [[57,2]] },
    // 16
    { hint: "Suppose H9 is a shaded cell.\nThen G8, H8, G9, G10, H10 and I10 are white cells, since shaded cells never touch, not even at a corner.\nThen I4 is a shaded cell, since the gap of 2 in column 9 only fits with these cells shaded.\nThen H3, H4, H5 and J5 are white cells, since shaded cells never touch, not even at a corner.\nThen J6 and J10 are shaded cells, since the gap of 3 in column 10 only fits with these cells shaded.\nThen J1 is a white cell, since the gap of 3 in column 10 can not use these cells.\nThen I7 is a white cell, since shaded cells never touch, not even at a corner.\nThen I1 is a shaded cell, since column 9 needs two shaded cells, and only these are left.\nThen H1 and H2 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at H1, H2, H3, H4, H5, H6, H7, H8, H9 and H10: Column 8 already has its two shaded cells.\nThat is not possible, so H9 must be a white cell.",
      set: [[87,2]] },
    // 17
    { hint: "Suppose E4 is a shaded cell.\nThen D3, E3, D4, F3, F4, D5 and E5 are white cells, since shaded cells never touch, not even at a corner.\nThen E2, E6, E8, E9 and E10 are white cells, since the gap of 2 in column 5 can not use these cells.\nThen C3 and G3 are shaded cells, since the gap of 3 in row 3 only fits with these cells shaded.\nThen A3, B3 and H3 are white cells, since the gap of 3 in row 3 can not use these cells.\nThen B2, C2, D2, F2, G2, H2, B4, C4, G4 and H4 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at A2, B2, C2, D2, E2, F2, G2, H2, I2 and J2: Row 2 already has its two shaded cells.\nThat is not possible, so E4 must be a white cell.",
      set: [[34,2]] },
    // 18
    { hint: "The gap of 2 in column 5 can not use these cells.",
      set: [[4,2]] },
    // 19
    { hint: "Suppose F6 is a shaded cell.\nThen E5, E6, G5, G6, E7, F7 and G7 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken.\nThat is not possible, so F6 must be a white cell.",
      set: [[55,2]] },
    // 20
    { hint: "The gap of 2 in row 6 can not use these cells.",
      set: [[52,2]] },
    // 21
    { hint: "Suppose D6 is a shaded cell.\nThen C5, D5, E5, E6, C7, D7 and E7 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken.\nThat is not possible, so D6 must be a white cell.",
      set: [[53,2]] },
    // 22
    { hint: "The gap of 2 in row 6 can not use these cells.",
      set: [[50,2]] },
    // 23
    { hint: "Suppose B10 is a shaded cell.\nThen A9, B9, A10, C9 and C10 are white cells, since shaded cells never touch, not even at a corner.\nThen B8 is a shaded cell, since the gap of 1 in column 2 only fits with these cells shaded.\nThen B1, B2, B3, B4, B5, B6 and B7 are white cells, since the gap of 1 in column 2 can not use these cells.\nThen A7, A8, C7 and C8 are white cells, since shaded cells never touch, not even at a corner.\nThen F3 is a white cell, since the gap of 3 in row 3 can not use these cells.\nThen G6 and J6 are shaded cells, since the gap of 2 in row 6 only fits with these cells shaded.\nThen E6 is a white cell, since the gap of 2 in row 6 can not use these cells.\nThen G5, H5, J5, F7, G7 and I7 are white cells, since shaded cells never touch, not even at a corner.\nThen D7 and E7 are shaded cells, since row 7 needs two shaded cells, and only these are left.\nNow a rule is broken at D6, E6, D7 and E7: Shaded cells never touch, not even at a corner.\nThat is not possible, so B10 must be a white cell.",
      set: [[91,2]] },
    // 24
    { hint: "Suppose H4 is a shaded cell.\nThen G3, H3, G4, I4, G5 and H5 are white cells, since shaded cells never touch, not even at a corner.\nThen I7 and I10 are shaded cells, since the gap of 2 in column 9 only fits with these cells shaded.\nThen I1 is a white cell, since the gap of 2 in column 9 can not use these cells.\nThen J6, H8, H10 and J10 are white cells, since shaded cells never touch, not even at a corner.\nThen J1 and J5 are shaded cells, since column 10 needs two shaded cells, and only these are left.\nThen C3 and D3 are white cells, since the gap of 3 in row 3 can not use these cells.\nThen B6 and E6 are shaded cells, since the gap of 2 in row 6 only fits with these cells shaded.\nThen G6 is a white cell, since the gap of 2 in row 6 can not use these cells.\nThen A5, B5, C5, D5, E5, A7, B7, C7, D7, E7 and F7 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at A5, B5, C5, D5, E5, F5, G5, H5, I5 and J5: Row 5 already has its two shaded cells.\nThat is not possible, so H4 must be a white cell.",
      set: [[37,2]] },
    // 25
    { hint: "Suppose E7 is a shaded cell.\nThen E6, D7, F7, D8, E8 and F8 are white cells, since shaded cells never touch, not even at a corner.\nThen E10 is a shaded cell, since the gap of 2 in column 5 only fits with these cells shaded.\nThen E2, E3, E5 and E9 are white cells, since the gap of 2 in column 5 can not use these cells.\nThen D9, D10, F9 and F10 are white cells, since shaded cells never touch, not even at a corner.\nThen A3 is a white cell, since the gap of 3 in row 3 can not use these cells.\nThen G6 and J6 are shaded cells, since the gap of 2 in row 6 only fits with these cells shaded.\nThen B6 is a white cell, since the gap of 2 in row 6 can not use these cells.\nThen G5, H5, J5, G7 and I7 are white cells, since shaded cells never touch, not even at a corner.\nThen B8 is a white cell, since the gap of 1 in column 2 can not use these cells.\nThen I1 and I4 are shaded cells, since the gap of 2 in column 9 only fits with these cells shaded.\nThen I10 is a white cell, since the gap of 2 in column 9 can not use these cells.\nThen H1, H2, J1 and H3 are white cells, since shaded cells never touch, not even at a corner.\nThen H8 and H10 are shaded cells, since column 8 needs two shaded cells, and only these are left.\nThen J10 is a shaded cell, since column 10 needs two shaded cells, and only these are left.\nNow a rule is broken at A10, B10, C10, D10, E10, F10, G10, H10, I10 and J10: Row 10 already has its two shaded cells.\nThat is not possible, so E7 must be a white cell.",
      set: [[64,2]] },
    // 26
    { hint: "The gap of 2 in column 5 can not use these cells.",
      set: [[94,2]] },
    // 27
    { hint: "Suppose D5 is a shaded cell.\nThen C4, D4, C5, E5 and E6 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken.\nThat is not possible, so D5 must be a white cell.",
      set: [[43,2]] },
    // 28
    { hint: "Suppose G4 is a shaded cell.\nThen F3, G3, F4, H3, G5 and H5 are white cells, since shaded cells never touch, not even at a corner.\nThen A3 and E3 are shaded cells, since the gap of 3 in row 3 only fits with these cells shaded.\nThen B3, C3 and D3 are white cells, since the gap of 3 in row 3 can not use these cells.\nThen A2, B2, D2, E2, F2, A4, B4 and D4 are white cells, since shaded cells never touch, not even at a corner.\nThen B1 is a white cell, since the gap of 1 in column 2 can not use these cells.\nThen E6 is a shaded cell, since the gap of 2 in column 5 only fits with these cells shaded.\nThen E5, E8 and E9 are white cells, since the gap of 2 in column 5 can not use these cells.\nThen D7 and F7 are white cells, since shaded cells never touch, not even at a corner.\nThen B6 is a shaded cell, since the gap of 2 in row 6 only fits with these cells shaded.\nThen G6 and J6 are white cells, since the gap of 2 in row 6 can not use these cells.\nThen A5, B5, C5, A7, B7 and C7 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at A5, B5, C5, D5, E5, F5, G5, H5, I5 and J5: Row 5 already has its two shaded cells.\nThat is not possible, so G4 must be a white cell.",
      set: [[36,2]] },
    // 29
    { hint: "Suppose B5 is a shaded cell.\nThen A4, B4, A5, C4, C5 and B6 are white cells, since shaded cells never touch, not even at a corner.\nThen B1, B2, B8 and B9 are white cells, since the gap of 1 in column 2 can not use these cells.\nThen G6 and J6 are shaded cells, since the gap of 2 in row 6 only fits with these cells shaded.\nThen E6 is a white cell, since the gap of 2 in row 6 can not use these cells.\nThen G5, H5, J5, F7, G7 and I7 are white cells, since shaded cells never touch, not even at a corner.\nThen E5 is a shaded cell, since row 5 needs two shaded cells, and only these are left.\nThen D4 and F4 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at A4, B4, C4, D4, E4, F4, G4, H4, I4 and J4: Row 4 already has its two shaded cells.\nThat is not possible, so B5 must be a white cell.",
      set: [[41,2]] },
    // 30
    { hint: "Suppose B8 is a shaded cell.\nThen A7, B7, A8, C7, C8, A9, B9 and C9 are white cells, since shaded cells never touch, not even at a corner.\nThen B6 is a shaded cell, since the gap of 1 in column 2 only fits with these cells shaded.\nThen B1, B2, B3 and B4 are white cells, since the gap of 1 in column 2 can not use these cells.\nThen A5 and C5 are white cells, since shaded cells never touch, not even at a corner.\nThen F3 is a white cell, since the gap of 3 in row 3 can not use these cells.\nThen E6 is a shaded cell, since the gap of 2 in row 6 only fits with these cells shaded.\nThen G6 and J6 are white cells, since the gap of 2 in row 6 can not use these cells.\nThen E5, D7 and F7 are white cells, since shaded cells never touch, not even at a corner.\nThen G7 and I7 are shaded cells, since row 7 needs two shaded cells, and only these are left.\nThen F8, G8 and H8 are white cells, since shaded cells never touch, not even at a corner.\nThen E2 and E8 are white cells, since the gap of 2 in column 5 can not use these cells.\nThen D8 is a shaded cell, since row 8 needs two shaded cells, and only these are left.\nThen D9 and E9 are white cells, since shaded cells never touch, not even at a corner.\nThen E3 is a shaded cell, since column 5 needs two shaded cells, and only these are left.\nThen F9 and G9 are shaded cells, since row 9 needs two shaded cells, and only these are left.\nThen D2, D3, F2, D4 and F4 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at F8, G8, F9 and G9: Shaded cells never touch, not even at a corner.\nThat is not possible, so B8 must be a white cell.",
      set: [[71,2]] },
    // 31
    { hint: "Suppose H2 is a shaded cell.\nThen G1, H1, G2, I1, G3 and H3 are white cells, since shaded cells never touch, not even at a corner.\nThen I7 is a shaded cell, since the gap of 2 in column 9 only fits with these cells shaded.\nThen J6 and H8 are white cells, since shaded cells never touch, not even at a corner.\nThen J1 and J5 are shaded cells, since the gap of 3 in column 10 only fits with these cells shaded.\nThen J10 is a white cell, since the gap of 3 in column 10 can not use these cells.\nThen I4 is a white cell, since shaded cells never touch, not even at a corner.\nThen I10 is a shaded cell, since column 9 needs two shaded cells, and only these are left.\nThen H10 is a white cell, since shaded cells never touch, not even at a corner.\nThen H5 is a shaded cell, since column 8 needs two shaded cells, and only these are left.\nThen A5, C5, E5 and G5 are white cells, since row 5 already has its two shaded cells.\nThen G6 is a white cell, since shaded cells never touch, not even at a corner.\nThen B6 and E6 are shaded cells, since row 6 needs two shaded cells, and only these are left.\nThen A7, B7, C7, D7 and F7 are white cells, since shaded cells never touch, not even at a corner.\nThen G7 is a shaded cell, since row 7 needs two shaded cells, and only these are left.\nThen F8 and G8 are white cells, since shaded cells never touch, not even at a corner.\nThen B4 is a shaded cell, since the gap of 1 in column 2 only fits with these cells shaded.\nThen B1, B2, B3 and B9 are white cells, since the gap of 1 in column 2 can not use these cells.\nThen A3, A4, C3 and C4 are white cells, since shaded cells never touch, not even at a corner.\nThen E2 and E8 are white cells, since the gap of 2 in column 5 can not use these cells.\nNow a rule is broken.\nThat is not possible, so H2 must be a white cell.",
      set: [[17,2]] },
    // 32
    { hint: "Suppose F3 is a shaded cell.\nThen E2, F2, E3, G2, G3 and F4 are white cells, since shaded cells never touch, not even at a corner.\nThen B3 is a shaded cell, since the gap of 3 in row 3 only fits with these cells shaded.\nThen A3, C3, D3 and H3 are white cells, since the gap of 3 in row 3 can not use these cells.\nThen A2, B2, C2, A4, B4 and C4 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at A2, B2, C2, D2, E2, F2, G2, H2, I2 and J2: Row 2 already has its two shaded cells.\nThat is not possible, so F3 must be a white cell.",
      set: [[25,2]] },
    // 33
    { hint: "The gap of 3 in row 3 can not use these cells.",
      set: [[21,2]] },
    // 34
    { hint: "The gap of 1 in column 2 can not use these cells.",
      set: [[1,2]] },
    // 35
    { hint: "Suppose D2 is a shaded cell.\nThen C1, D1, C2, E2, C3, D3 and E3 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken.\nThat is not possible, so D2 must be a white cell.",
      set: [[13,2]] },
    // 36
    { hint: "Suppose D4 is a shaded cell.\nThen C3, D3, C4, E3, C5 and E5 are white cells, since shaded cells never touch, not even at a corner.\nThen E6 and E9 are shaded cells, since the gap of 2 in column 5 only fits with these cells shaded.\nThen E2 and E8 are white cells, since the gap of 2 in column 5 can not use these cells.\nThen D7, F7, D8, D9, F8, F9, D10 and F10 are white cells, since shaded cells never touch, not even at a corner.\nThen D1 is a shaded cell, since column 4 needs two shaded cells, and only these are left.\nThen C1 and C2 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken.\nThat is not possible, so D4 must be a white cell.",
      set: [[33,2]] },
    // 37
    { hint: "Suppose G5 is a shaded cell.\nThen F4, H5 and G6 are white cells, since shaded cells never touch, not even at a corner.\nThen B6 and E6 are shaded cells, since the gap of 2 in row 6 only fits with these cells shaded.\nThen J6 is a white cell, since the gap of 2 in row 6 can not use these cells.\nThen A5, C5, E5, A7, B7, C7, D7 and F7 are white cells, since shaded cells never touch, not even at a corner.\nThen J5 is a shaded cell, since row 5 needs two shaded cells, and only these are left.\nThen G7 and I7 are shaded cells, since row 7 needs two shaded cells, and only these are left.\nThen I4, F8, G8 and H8 are white cells, since shaded cells never touch, not even at a corner.\nThen G1, G2, G3, G9 and G10 are white cells, since column 7 already has its two shaded cells.\nThen B4 is a shaded cell, since the gap of 1 in column 2 only fits with these cells shaded.\nThen B2 and B9 are white cells, since the gap of 1 in column 2 can not use these cells.\nThen A3, A4, C3 and C4 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at A4, B4, C4, D4, E4, F4, G4, H4, I4 and J4: Row 4 already has its two shaded cells.\nThat is not possible, so G5 must be a white cell.",
      set: [[46,2]] },
    // 38
    { hint: "Suppose F7 is a shaded cell.\nThen E6, G6, G7, E8, F8 and G8 are white cells, since shaded cells never touch, not even at a corner.\nThen B6 and J6 are shaded cells, since row 6 needs two shaded cells, and only these are left.\nThen A5, C5, J5, A7, B7, C7 and I7 are white cells, since shaded cells never touch, not even at a corner.\nThen E5 and H5 are shaded cells, since row 5 needs two shaded cells, and only these are left.\nThen D7 is a shaded cell, since row 7 needs two shaded cells, and only these are left.\nThen F4, I4, C8 and D8 are white cells, since shaded cells never touch, not even at a corner.\nThen I1 and I10 are shaded cells, since column 9 needs two shaded cells, and only these are left.\nThen A8 and H8 are shaded cells, since row 8 needs two shaded cells, and only these are left.\nThen H1, J1, A9, B9, G9, H10 and J10 are white cells, since shaded cells never touch, not even at a corner.\nThen H3 is a white cell, since column 8 already has its two shaded cells.\nNow a rule is broken at J1, J2, J3, J4, J5, J6, J7, J8, J9 and J10: Column 10 already has its two shaded cells.\nThat is not possible, so F7 must be a white cell.",
      set: [[65,2]] },
    // 39
    { hint: "Suppose E3 is a shaded cell.\nThen E2, D3, F2 and F4 are white cells, since shaded cells never touch, not even at a corner.\nThen E6 is a shaded cell, since the gap of 2 in column 5 only fits with these cells shaded.\nThen E5, E8 and E9 are white cells, since the gap of 2 in column 5 can not use these cells.\nThen D7 is a white cell, since shaded cells never touch, not even at a corner.\nThen A3 is a shaded cell, since the gap of 3 in row 3 only fits with these cells shaded.\nThen C3, G3 and H3 are white cells, since the gap of 3 in row 3 can not use these cells.\nThen A2, B2, A4 and B4 are white cells, since shaded cells never touch, not even at a corner.\nThen C2 and G2 are shaded cells, since row 2 needs two shaded cells, and only these are left.\nThen C4 and I4 are shaded cells, since row 4 needs two shaded cells, and only these are left.\nThen C1, D1, F1, G1, H1, C5, H5 and J5 are white cells, since shaded cells never touch, not even at a corner.\nThen C7, C8, C9 and C10 are white cells, since column 3 already has its two shaded cells.\nThen H8 and H10 are shaded cells, since column 8 needs two shaded cells, and only these are left.\nNow a rule is broken at A5, B5, C5, D5, E5, F5, G5, H5, I5 and J5: Row 5 already has its two shaded cells.\nThat is not possible, so E3 must be a white cell.",
      set: [[24,2]] },
    // 40
    { hint: "The gap of 3 in row 3 can not use these cells.",
      set: [[20,2]] },
    // 41
    { hint: "Suppose C4 is a shaded cell.\nThen C3, B4, D3 and C5 are white cells, since shaded cells never touch, not even at a corner.\nThen G3 and H3 are shaded cells, since row 3 needs two shaded cells, and only these are left.\nThen F2 and G2 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at G2, H2, G3 and H3: Shaded cells never touch, not even at a corner.\nThat is not possible, so C4 must be a white cell.",
      set: [[32,2]] },
    // 42
    { hint: "Suppose C2 is a shaded cell.\nThen C1, B2, D1, C3 and D3 are white cells, since shaded cells never touch, not even at a corner.\nThen G3 and H3 are shaded cells, since row 3 needs two shaded cells, and only these are left.\nThen F2 and G2 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at G2, H2, G3 and H3: Shaded cells never touch, not even at a corner.\nThat is not possible, so C2 must be a white cell.",
      set: [[12,2]] },
    // 43
    { hint: "Suppose F1 is a shaded cell.\nThen E2, F2, G1 and G2 are white cells, since shaded cells never touch, not even at a corner.\nThen A2 and B2 are shaded cells, since row 2 needs two shaded cells, and only these are left.\nNow a rule is broken at A1, B1, A2 and B2: Shaded cells never touch, not even at a corner.\nThat is not possible, so F1 must be a white cell.",
      set: [[5,2]] },
    // 44
    { hint: "Suppose G2 is a shaded cell.\nThen G1, F2, H1, G3 and H3 are white cells, since shaded cells never touch, not even at a corner.\nThen C3 and D3 are shaded cells, since row 3 needs two shaded cells, and only these are left.\nThen B2 is a white cell, since shaded cells never touch, not even at a corner.\nNow a rule is broken at C2, D2, C3 and D3: Shaded cells never touch, not even at a corner.\nThat is not possible, so G2 must be a white cell.",
      set: [[16,2]] },
    // 45
    { hint: "Suppose A1 is a shaded cell.\nThen A2 and B2 are white cells, since shaded cells never touch, not even at a corner.\nThen E2 and F2 are shaded cells, since row 2 needs two shaded cells, and only these are left.\nThen D1 is a white cell, since shaded cells never touch, not even at a corner.\nNow a rule is broken at E1, F1, E2 and F2: Shaded cells never touch, not even at a corner.\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 46
    { hint: "Suppose A5 is a shaded cell.\nThen A4, B4 and B6 are white cells, since shaded cells never touch, not even at a corner.\nThen F4 and I4 are shaded cells, since row 4 needs two shaded cells, and only these are left.\nThen G3, H3, E5, H5 and J5 are white cells, since shaded cells never touch, not even at a corner.\nThen C3 and D3 are shaded cells, since row 3 needs two shaded cells, and only these are left.\nThen C5 is a shaded cell, since row 5 needs two shaded cells, and only these are left.\nThen B2 is a white cell, since shaded cells never touch, not even at a corner.\nNow a rule is broken at C2, D2, C3 and D3: Shaded cells never touch, not even at a corner.\nThat is not possible, so A5 must be a white cell.",
      set: [[40,2]] },
    // 47
    { hint: "Suppose F9 is a shaded cell.\nThen E8, F8, E9, G8, G9, F10 and G10 are white cells, since shaded cells never touch, not even at a corner.\nThen E2 and E5 are shaded cells, since the gap of 2 in column 5 only fits with these cells shaded.\nThen E6 is a white cell, since the gap of 2 in column 5 can not use these cells.\nThen D1, F2, D3 and F4 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at F1, F2, F3, F4, F5, F6, F7, F8, F9 and F10: Column 6 already has its two shaded cells.\nThat is not possible, so F9 must be a white cell.",
      set: [[85,2]] },
    // 48
    { hint: "Suppose E8 is a shaded cell.\nThen D7, D8, F8, D9 and E9 are white cells, since shaded cells never touch, not even at a corner.\nThen E5 is a shaded cell, since the gap of 2 in column 5 only fits with these cells shaded.\nThen E2 and E6 are white cells, since the gap of 2 in column 5 can not use these cells.\nThen F4 is a white cell, since shaded cells never touch, not even at a corner.\nThen F2 and F10 are shaded cells, since column 6 needs two shaded cells, and only these are left.\nThen G1, G3, G9 and G10 are white cells, since shaded cells never touch, not even at a corner.\nThen D3 and H3 are shaded cells, since the gap of 3 in row 3 only fits with these cells shaded.\nThen C3 is a white cell, since the gap of 3 in row 3 can not use these cells.\nThen I4 is a white cell, since shaded cells never touch, not even at a corner.\nThen A4 and B4 are shaded cells, since row 4 needs two shaded cells, and only these are left.\nNow a rule is broken at A3, B3, A4 and B4: Shaded cells never touch, not even at a corner.\nThat is not possible, so E8 must be a white cell.",
      set: [[74,2]] },
    // 49
    { hint: "Suppose D10 is a shaded cell.\nThen C9, D9, C10 and E9 are white cells, since shaded cells never touch, not even at a corner.\nThen E2 and E5 are shaded cells, since the gap of 2 in column 5 only fits with these cells shaded.\nThen E6 is a white cell, since the gap of 2 in column 5 can not use these cells.\nThen D1, F2, D3 and F4 are white cells, since shaded cells never touch, not even at a corner.\nThen F8 and F10 are shaded cells, since column 6 needs two shaded cells, and only these are left.\nThen A10, G10, H10, I10 and J10 are white cells, since row 10 already has its two shaded cells.\nThen G7, G8 and G9 are white cells, since shaded cells never touch, not even at a corner.\nThen A9 and B9 are shaded cells, since row 9 needs two shaded cells, and only these are left.\nNow a rule is broken at A8, B8, A9 and B9: Shaded cells never touch, not even at a corner.\nThat is not possible, so D10 must be a white cell.",
      set: [[93,2]] },
    // 50
    { hint: "Suppose D8 is a shaded cell.\nThen C7, D7, C8, C9, D9 and E9 are white cells, since shaded cells never touch, not even at a corner.\nThen E2 and E5 are shaded cells, since the gap of 2 in column 5 only fits with these cells shaded.\nThen E6 is a white cell, since the gap of 2 in column 5 can not use these cells.\nThen D1, F2, D3 and F4 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at D1, D2, D3, D4, D5, D6, D7, D8, D9 and D10: Column 4 already has its two shaded cells.\nThat is not possible, so D8 must be a white cell.",
      set: [[73,2]] },
    // 51
    { hint: "Suppose B2 is a shaded cell.\nThen A2, C1 and C3 are white cells, since shaded cells never touch, not even at a corner.\nThen B4 is a shaded cell, since the gap of 1 in column 2 only fits with these cells shaded.\nThen B6, B7 and B9 are white cells, since the gap of 1 in column 2 can not use these cells.\nThen A4 and C5 are white cells, since shaded cells never touch, not even at a corner.\nThen D3 and H3 are shaded cells, since the gap of 3 in row 3 only fits with these cells shaded.\nThen G3 is a white cell, since the gap of 3 in row 3 can not use these cells.\nThen E2 and I4 are white cells, since shaded cells never touch, not even at a corner.\nThen F2 is a shaded cell, since row 2 needs two shaded cells, and only these are left.\nThen F4 is a shaded cell, since row 4 needs two shaded cells, and only these are left.\nThen G1 and E5 are white cells, since shaded cells never touch, not even at a corner.\nThen E6 and E9 are shaded cells, since column 5 needs two shaded cells, and only these are left.\nThen F8 and F10 are white cells, since column 6 already has its two shaded cells.\nThen H5 and J5 are shaded cells, since row 5 needs two shaded cells, and only these are left.\nThen G6, J6, D7 and D9 are white cells, since shaded cells never touch, not even at a corner.\nThen D1 is a shaded cell, since column 4 needs two shaded cells, and only these are left.\nThen H1, H8 and H10 are white cells, since column 8 already has its two shaded cells.\nNow a rule is broken at A6, B6, C6, D6, E6, F6, G6, H6, I6 and J6: Row 6 already has its two shaded cells.\nThat is not possible, so B2 must be a white cell.",
      set: [[11,2]] },
    // 52
    { hint: "Suppose A2 is a white cell.\nThen E2 and F2 are shaded cells, since row 2 needs two shaded cells, and only these are left.\nThen D1 is a white cell, since shaded cells never touch, not even at a corner.\nNow a rule is broken at E1, F1, E2 and F2: Shaded cells never touch, not even at a corner.\nThat is not possible, so A2 must be a shaded cell.",
      set: [[10,1]] },
    // 53
    { hint: "Suppose C9 is a shaded cell.\nThen C8, B9, D9 and C10 are white cells, since shaded cells never touch, not even at a corner.\nThen B4 and B6 are shaded cells, since the gap of 1 in column 2 only fits with these cells shaded.\nThen B7 is a white cell, since the gap of 1 in column 2 can not use these cells.\nThen A4, C3, C5, A7 and C7 are white cells, since shaded cells never touch, not even at a corner.\nThen C1 is a shaded cell, since column 3 needs two shaded cells, and only these are left.\nThen D1 is a white cell, since shaded cells never touch, not even at a corner.\nThen D3 and D7 are shaded cells, since column 4 needs two shaded cells, and only these are left.\nThen E2 and E6 are white cells, since shaded cells never touch, not even at a corner.\nThen E5 and E9 are shaded cells, since column 5 needs two shaded cells, and only these are left.\nThen F2 is a shaded cell, since row 2 needs two shaded cells, and only these are left.\nThen A9 and G9 are white cells, since row 9 already has its two shaded cells.\nThen G1, G3, F4, F8 and F10 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at F1, F2, F3, F4, F5, F6, F7, F8, F9 and F10: Column 6 already has its two shaded cells.\nThat is not possible, so C9 must be a white cell.",
      set: [[82,2]] },
    // 54
    { hint: "Suppose A7 is a shaded cell.\nThen A4, A8, A9 and A10 are white cells, since column 1 already has its two shaded cells.\nThen B6 and B7 are white cells, since shaded cells never touch, not even at a corner.\nThen B4 and B9 are shaded cells, since column 2 needs two shaded cells, and only these are left.\nThen C3, C5, C8 and C10 are white cells, since shaded cells never touch, not even at a corner.\nThen C1 and C7 are shaded cells, since column 3 needs two shaded cells, and only these are left.\nThen D7, G7 and I7 are white cells, since row 7 already has its two shaded cells.\nThen D1 is a white cell, since shaded cells never touch, not even at a corner.\nThen D3 and D9 are shaded cells, since column 4 needs two shaded cells, and only these are left.\nThen E9 and G9 are white cells, since row 9 already has its two shaded cells.\nThen E2 is a white cell, since shaded cells never touch, not even at a corner.\nThen E5 and E6 are shaded cells, since column 5 needs two shaded cells, and only these are left.\nThen F2 is a shaded cell, since row 2 needs two shaded cells, and only these are left.\nThen G1, G3 and F4 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at D5, E5, D6 and E6: Shaded cells never touch, not even at a corner.\nThat is not possible, so A7 must be a white cell.",
      set: [[60,2]] },
    // 55
    { hint: "Suppose C7 is a shaded cell.\nThen B6, B7, D7 and C8 are white cells, since shaded cells never touch, not even at a corner.\nThen B4 and B9 are shaded cells, since column 2 needs two shaded cells, and only these are left.\nThen A4, C3, C5, A8, A9, A10 and C10 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at A1, A2, A3, A4, A5, A6, A7, A8, A9 and A10: Column 1 already has its two shaded cells.\nThat is not possible, so C7 must be a white cell.",
      set: [[62,2]] },
    // 56
    { hint: "Suppose H1 is a shaded cell.\nThen G1 and I1 are white cells, since shaded cells never touch, not even at a corner.\nThen I7 is a shaded cell, since the gap of 2 in column 9 only fits with these cells shaded.\nThen J6 and H8 are white cells, since shaded cells never touch, not even at a corner.\nThen J1 and J5 are shaded cells, since the gap of 3 in column 10 only fits with these cells shaded.\nThen J10 is a white cell, since the gap of 3 in column 10 can not use these cells.\nThen C1 and D1 are white cells, since row 1 already has its two shaded cells.\nThen I4 is a white cell, since shaded cells never touch, not even at a corner.\nThen I10 is a shaded cell, since column 9 needs two shaded cells, and only these are left.\nThen H10 is a white cell, since shaded cells never touch, not even at a corner.\nThen B6 and E6 are shaded cells, since the gap of 2 in row 6 only fits with these cells shaded.\nThen G6 is a white cell, since the gap of 2 in row 6 can not use these cells.\nThen C5, E5, B7 and D7 are white cells, since shaded cells never touch, not even at a corner.\nThen D3 and D9 are shaded cells, since column 4 needs two shaded cells, and only these are left.\nThen H5 is a shaded cell, since row 5 needs two shaded cells, and only these are left.\nThen G7 is a shaded cell, since row 7 needs two shaded cells, and only these are left.\nThen C3, E2, F8, G8, C8, E9 and C10 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at C1, C2, C3, C4, C5, C6, C7, C8, C9 and C10: Column 3 already has its two shaded cells.\nThat is not possible, so H1 must be a white cell.",
      set: [[7,2]] },
    // 57
    { hint: "Suppose G1 is a shaded cell.\nThen F2 is a white cell, since shaded cells never touch, not even at a corner.\nThen E2 is a shaded cell, since row 2 needs two shaded cells, and only these are left.\nThen D1 and D3 are white cells, since shaded cells never touch, not even at a corner.\nThen D7 and D9 are shaded cells, since column 4 needs two shaded cells, and only these are left.\nThen E6, C8, E9 and C10 are white cells, since shaded cells never touch, not even at a corner.\nThen E5 is a shaded cell, since column 5 needs two shaded cells, and only these are left.\nThen F4 is a white cell, since shaded cells never touch, not even at a corner.\nThen F8 and F10 are shaded cells, since column 6 needs two shaded cells, and only these are left.\nThen G7, G8, G9 and G10 are white cells, since shaded cells never touch, not even at a corner.\nThen C3 and G3 are shaded cells, since the gap of 3 in row 3 only fits with these cells shaded.\nThen H3 is a white cell, since the gap of 3 in row 3 can not use these cells.\nThen G6 is a white cell, since column 7 already has its two shaded cells.\nThen B6 and J6 are shaded cells, since row 6 needs two shaded cells, and only these are left.\nThen B4, C5, J5, B7 and I7 are white cells, since shaded cells never touch, not even at a corner.\nThen B9 is a shaded cell, since column 2 needs two shaded cells, and only these are left.\nThen C1 is a shaded cell, since column 3 needs two shaded cells, and only these are left.\nThen I1 and J1 are white cells, since row 1 already has its two shaded cells.\nThen A4 and I4 are shaded cells, since row 4 needs two shaded cells, and only these are left.\nThen H5 is a shaded cell, since row 5 needs two shaded cells, and only these are left.\nNow a rule is broken at A7, B7, C7, D7, E7, F7, G7, H7, I7 and J7: Row 7 already has its two shaded cells.\nThat is not possible, so G1 must be a white cell.",
      set: [[6,2]] },
    // 58
    { hint: "Suppose I1 is a shaded cell.\nThen J1 is a white cell, since shaded cells never touch, not even at a corner.\nThen I4 is a shaded cell, since the gap of 2 in column 9 only fits with these cells shaded.\nThen I7 and I10 are white cells, since the gap of 2 in column 9 can not use these cells.\nThen H3, H5 and J5 are white cells, since shaded cells never touch, not even at a corner.\nThen H8 and H10 are shaded cells, since column 8 needs two shaded cells, and only these are left.\nThen J6 and J10 are shaded cells, since column 10 needs two shaded cells, and only these are left.\nThen C5 and E5 are shaded cells, since row 5 needs two shaded cells, and only these are left.\nThen A10, C10, F10 and G10 are white cells, since row 10 already has its two shaded cells.\nThen B4, F4, B6, E6, G7, G8 and G9 are white cells, since shaded cells never touch, not even at a corner.\nThen B7 and B9 are shaded cells, since column 2 needs two shaded cells, and only these are left.\nThen F2 and F8 are shaded cells, since column 6 needs two shaded cells, and only these are left.\nThen G3 and G6 are shaded cells, since column 7 needs two shaded cells, and only these are left.\nThen E2 is a white cell, since row 2 already has its two shaded cells.\nThen A4 is a shaded cell, since row 4 needs two shaded cells, and only these are left.\nThen D7 is a shaded cell, since row 7 needs two shaded cells, and only these are left.\nThen A8 and C8 are white cells, since row 8 already has its two shaded cells.\nNow a rule is broken at F2, G2, F3 and G3: Shaded cells never touch, not even at a corner.\nThat is not possible, so I1 must be a white cell.",
      set: [[8,2]] },
    // 59
    { hint: "The gap of 2 in column 9 only fits with these cells shaded.",
      set: [[68,1]] },
    // 60
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[59,2]] },
    // 61
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[77,2]] },
    // 62
    { hint: "The gap of 3 in column 10 only fits with these cells shaded.",
      set: [[9,1],[49,1]] },
    // 63
    { hint: "Column 10 already has its two shaded cells.",
      set: [[99,2]] },
    // 64
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[38,2]] },
    // 65
    { hint: "Column 9 needs two shaded cells, and only these are left.",
      set: [[98,1]] },
    // 66
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[97,2]] },
    // 67
    { hint: "Column 8 needs two shaded cells, and only these are left.",
      set: [[27,1],[47,1]] },
    // 68
    { hint: "Row 5 already has its two shaded cells.",
      set: [[42,2],[44,2]] },
    // 69
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[26,2]] },
    // 70
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[56,2]] },
    // 71
    { hint: "Row 6 needs two shaded cells, and only these are left.",
      set: [[51,1],[54,1]] },
    // 72
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[61,2]] },
    // 73
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[63,2]] },
    // 74
    { hint: "Row 7 needs two shaded cells, and only these are left.",
      set: [[66,1]] },
    // 75
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[75,2],[76,2]] },
    // 76
    { hint: "Row 8 needs two shaded cells, and only these are left.",
      set: [[70,1],[72,1]] },
    // 77
    { hint: "Column 1 already has its two shaded cells.",
      set: [[30,2],[80,2],[90,2]] },
    // 78
    { hint: "Row 4 needs two shaded cells, and only these are left.",
      set: [[31,1],[35,1]] },
    // 79
    { hint: "Column 2 already has its two shaded cells.",
      set: [[81,2]] },
    // 80
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[22,2]] },
    // 81
    { hint: "Row 3 needs two shaded cells, and only these are left.",
      set: [[23,1]] },
    // 82
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[14,2]] },
    // 83
    { hint: "Column 5 needs two shaded cells, and only these are left.",
      set: [[84,1]] },
    // 84
    { hint: "Row 2 needs two shaded cells, and only these are left.",
      set: [[15,1]] },
    // 85
    { hint: "Column 6 already has its two shaded cells.",
      set: [[95,2]] },
    // 86
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[83,2]] },
    // 87
    { hint: "Column 4 needs two shaded cells, and only these are left.",
      set: [[3,1]] },
    // 88
    { hint: "Row 1 already has its two shaded cells.",
      set: [[2,2]] },
    // 89
    { hint: "Column 3 needs two shaded cells, and only these are left.",
      set: [[92,1]] },
    // 90
    { hint: "Row 9 needs two shaded cells, and only these are left.",
      set: [[86,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
