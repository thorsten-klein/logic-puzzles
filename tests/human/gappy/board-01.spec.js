// Gappy, board 01 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('gappy', 1, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoiZ2FwcHkiLCJkIjp7Im4iOjksImMiOiIxLC0xLDMsMywtMSwtMSwtMSwtMSwxLC0xLC0xLC0xLC0xLC0xLC0xLC0xLC0xLDEifX0',
  steps: [
    // 1
    { hint: "Suppose D1 is a shaded cell.\nThen C1, C2, D2, E1 and E2 are white cells, since shaded cells never touch, not even at a corner.\nThen C6 is a white cell, since the gap of 3 in column 3 can not use these cells.\nThen D5 is a shaded cell, since the gap of 3 in column 4 only fits with these cells shaded.\nThen D3, D4, D6, D7, D8 and D9 are white cells, since the gap of 3 in column 4 can not use these cells.\nThen C4, C5, E4, E5 and E6 are white cells, since shaded cells never touch, not even at a corner.\nThen C3 and C7 are shaded cells, since the gap of 3 in column 3 only fits with these cells shaded.\nThen C8 and C9 are white cells, since the gap of 3 in column 3 can not use these cells.\nThen B2, B3, B4, B6, B7 and B8 are white cells, since shaded cells never touch, not even at a corner.\nThen A9 and B9 are white cells, since the gap of 1 in row 9 can not use these cells.\nThen B1 and B5 are shaded cells, since column 2 needs two shaded cells, and only these are left.\nThen A1, F1, G1, H1 and I1 are white cells, since row 1 already has its two shaded cells.\nThen A5, F5, G5, H5 and I5 are white cells, since row 5 already has its two shaded cells.\nThen A2, A4 and A6 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken.\nThat is not possible, so D1 must be a white cell.",
      set: [[3,2]] },
    // 2
    { hint: "Suppose C2 is a shaded cell.\nThen B1, C1, B2, D2, B3, C3 and D3 are white cells, since shaded cells never touch, not even at a corner.\nThen C6 is a shaded cell, since the gap of 3 in column 3 only fits with these cells shaded.\nThen C4, C5, C7, C8 and C9 are white cells, since the gap of 3 in column 3 can not use these cells.\nThen B5, B6, D5, D6, B7 and D7 are white cells, since shaded cells never touch, not even at a corner.\nThen D4 and D8 are shaded cells, since the gap of 3 in column 4 only fits with these cells shaded.\nThen D9 is a white cell, since the gap of 3 in column 4 can not use these cells.\nThen E3, E4, E5, E7, E8 and E9 are white cells, since shaded cells never touch, not even at a corner.\nThen A9 and B9 are white cells, since the gap of 1 in row 9 can not use these cells.\nThen B4 and B8 are shaded cells, since column 2 needs two shaded cells, and only these are left.\nThen A4, F4, G4, H4 and I4 are white cells, since row 4 already has its two shaded cells.\nThen A8, F8, G8, H8 and I8 are white cells, since row 8 already has its two shaded cells.\nThen A3, A5 and A7 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken.\nThat is not possible, so C2 must be a white cell.",
      set: [[11,2]] },
    // 3
    { hint: "The gap of 3 in column 3 can not use these cells.",
      set: [[47,2]] },
    // 4
    { hint: "Suppose D4 is a shaded cell.\nThen C3, D3, C4, E3, E4, C5, D5 and E5 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken.\nThat is not possible, so D4 must be a white cell.",
      set: [[30,2]] },
    // 5
    { hint: "The gap of 3 in column 4 can not use these cells.",
      set: [[66,2]] },
    // 6
    { hint: "Suppose E6 is a shaded cell.\nThen D5, E5, D6, F5, F6, D7, E7 and F7 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken.\nThat is not possible, so E6 must be a white cell.",
      set: [[49,2]] },
    // 7
    { hint: "Suppose B4 is a shaded cell.\nThen A3, B3, A4, C3, C4, A5, B5 and C5 are white cells, since shaded cells never touch, not even at a corner.\nThen A1 and A2 are white cells, since the gap of 1 in column 1 can not use these cells.\nNow a rule is broken.\nThat is not possible, so B4 must be a white cell.",
      set: [[28,2]] },
    // 8
    { hint: "Suppose B8 is a shaded cell.\nThen A7, B7, A8, C7, C8, A9, B9 and C9 are white cells, since shaded cells never touch, not even at a corner.\nThen C1 and C5 are shaded cells, since the gap of 3 in column 3 only fits with these cells shaded.\nThen C3 and C4 are white cells, since the gap of 3 in column 3 can not use these cells.\nThen B1, B2, D2, B5, D5, B6 and D6 are white cells, since shaded cells never touch, not even at a corner.\nThen B3 is a shaded cell, since column 2 needs two shaded cells, and only these are left.\nThen A2, A3 and A4 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken.\nThat is not possible, so B8 must be a white cell.",
      set: [[64,2]] },
    // 9
    { hint: "Suppose H9 is a shaded cell.\nThen G8, H8, G9, I8 and I9 are white cells, since shaded cells never touch, not even at a corner.\nThen F9 is a shaded cell, since the gap of 1 in row 9 only fits with these cells shaded.\nThen A9, B9, C9, D9 and E9 are white cells, since the gap of 1 in row 9 can not use these cells.\nThen E8 and F8 are white cells, since shaded cells never touch, not even at a corner.\nThen A8 and C8 are shaded cells, since row 8 needs two shaded cells, and only these are left.\nThen A7, B7, C7 and D7 are white cells, since shaded cells never touch, not even at a corner.\nThen A6 is a shaded cell, since the gap of 1 in column 1 only fits with these cells shaded.\nThen A1, A2, A3, A4 and A5 are white cells, since the gap of 1 in column 1 can not use these cells.\nThen B5 and B6 are white cells, since shaded cells never touch, not even at a corner.\nThen C4 is a shaded cell, since the gap of 3 in column 3 only fits with these cells shaded.\nThen C1, C3 and C5 are white cells, since the gap of 3 in column 3 can not use these cells.\nThen B3, D3 and D5 are white cells, since shaded cells never touch, not even at a corner.\nThen B1 and B2 are shaded cells, since column 2 needs two shaded cells, and only these are left.\nThen D2 and D6 are shaded cells, since column 4 needs two shaded cells, and only these are left.\nThen E2, F2, G2, H2 and I2 are white cells, since row 2 already has its two shaded cells.\nThen F6, G6, H6 and I6 are white cells, since row 6 already has its two shaded cells.\nNow a rule is broken at A1, B1, A2 and B2: Shaded cells never touch, not even at a corner.\nThat is not possible, so H9 must be a white cell.",
      set: [[79,2]] },
    // 10
    { hint: "Suppose F9 is a shaded cell.\nThen E8, F8, E9, G8 and G9 are white cells, since shaded cells never touch, not even at a corner.\nThen D9 is a shaded cell, since the gap of 1 in row 9 only fits with these cells shaded.\nThen A9, B9, C9 and I9 are white cells, since the gap of 1 in row 9 can not use these cells.\nThen C8 is a white cell, since shaded cells never touch, not even at a corner.\nThen C4 is a white cell, since the gap of 3 in column 3 can not use these cells.\nThen D5 is a shaded cell, since the gap of 3 in column 4 only fits with these cells shaded.\nThen D2, D3, D6 and D7 are white cells, since the gap of 3 in column 4 can not use these cells.\nThen C5, E4 and E5 are white cells, since shaded cells never touch, not even at a corner.\nThen C3 and C7 are shaded cells, since the gap of 3 in column 3 only fits with these cells shaded.\nThen C1 is a white cell, since the gap of 3 in column 3 can not use these cells.\nThen B2, B3, B6 and B7 are white cells, since shaded cells never touch, not even at a corner.\nThen B1 and B5 are shaded cells, since column 2 needs two shaded cells, and only these are left.\nThen A5, F5, G5, H5 and I5 are white cells, since row 5 already has its two shaded cells.\nThen A1, A2, A4 and A6 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken.\nThat is not possible, so F9 must be a white cell.",
      set: [[77,2]] },
    // 11
    { hint: "Suppose E2 is a shaded cell.\nThen E1, D2, F1, F2, D3, E3 and F3 are white cells, since shaded cells never touch, not even at a corner.\nThen D5 and D9 are shaded cells, since the gap of 3 in column 4 only fits with these cells shaded.\nThen D6 and D7 are white cells, since the gap of 3 in column 4 can not use these cells.\nThen C4, C5, E4, E5, C8, C9, E8 and E9 are white cells, since shaded cells never touch, not even at a corner.\nThen E7 is a shaded cell, since column 5 needs two shaded cells, and only these are left.\nThen F6, F7 and F8 are white cells, since shaded cells never touch, not even at a corner.\nThen F4 and F5 are shaded cells, since column 6 needs two shaded cells, and only these are left.\nThen A5, B5, G5, H5 and I5 are white cells, since row 5 already has its two shaded cells.\nThen G3 and G4 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at E4, F4, E5 and F5: Shaded cells never touch, not even at a corner.\nThat is not possible, so E2 must be a white cell.",
      set: [[13,2]] },
    // 12
    { hint: "Suppose C1 is a shaded cell.\nThen B1, B2 and D2 are white cells, since shaded cells never touch, not even at a corner.\nThen C5 is a shaded cell, since the gap of 3 in column 3 only fits with these cells shaded.\nThen C3, C4, C7, C8 and C9 are white cells, since the gap of 3 in column 3 can not use these cells.\nThen B5, D5, B6 and D6 are white cells, since shaded cells never touch, not even at a corner.\nThen D3 and D7 are shaded cells, since the gap of 3 in column 4 only fits with these cells shaded.\nThen D9 is a white cell, since the gap of 3 in column 4 can not use these cells.\nThen E3, E4, E7 and E8 are white cells, since shaded cells never touch, not even at a corner.\nThen G9 is a shaded cell, since the gap of 1 in row 9 only fits with these cells shaded.\nThen A9 and B9 are white cells, since the gap of 1 in row 9 can not use these cells.\nThen B3 and B7 are shaded cells, since column 2 needs two shaded cells, and only these are left.\nThen A3, F3, G3, H3 and I3 are white cells, since row 3 already has its two shaded cells.\nThen A7, F7, G7, H7 and I7 are white cells, since row 7 already has its two shaded cells.\nThen A2, A4, A6, A8, F8, G8 and H8 are white cells, since shaded cells never touch, not even at a corner.\nThen A1 and A5 are shaded cells, since column 1 needs two shaded cells, and only these are left.\nThen E1, F1, G1, H1 and I1 are white cells, since row 1 already has its two shaded cells.\nThen E5, F5, G5, H5 and I5 are white cells, since row 5 already has its two shaded cells.\nNow a rule is broken at A8, B8, C8, D8, E8, F8, G8, H8 and I8: Row 8 already has its two shaded cells.\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 13
    { hint: "Suppose B6 is a shaded cell.\nThen A5, B5, A6, C5, A7, B7 and C7 are white cells, since shaded cells never touch, not even at a corner.\nThen A8 and A9 are white cells, since the gap of 1 in column 1 can not use these cells.\nThen C4 and C8 are shaded cells, since the gap of 3 in column 3 only fits with these cells shaded.\nThen C3 and C9 are white cells, since the gap of 3 in column 3 can not use these cells.\nThen B3, D3, D5, D7, B9 and D9 are white cells, since shaded cells never touch, not even at a corner.\nThen D2 and D6 are shaded cells, since column 4 needs two shaded cells, and only these are left.\nThen F6, G6, H6 and I6 are white cells, since row 6 already has its two shaded cells.\nThen E1, E3, E5 and E7 are white cells, since shaded cells never touch, not even at a corner.\nThen I8 is a white cell, since the gap of 1 in column 9 can not use these cells.\nThen G9 is a shaded cell, since the gap of 1 in row 9 only fits with these cells shaded.\nThen F8, G8 and H8 are white cells, since shaded cells never touch, not even at a corner.\nThen E8 is a shaded cell, since row 8 needs two shaded cells, and only these are left.\nThen F7 and E9 are white cells, since shaded cells never touch, not even at a corner.\nThen E4 is a shaded cell, since column 5 needs two shaded cells, and only these are left.\nThen A4, F4, G4, H4 and I4 are white cells, since row 4 already has its two shaded cells.\nThen I9 is a shaded cell, since row 9 needs two shaded cells, and only these are left.\nThen F3 and F5 are white cells, since shaded cells never touch, not even at a corner.\nThen F1 and F2 are shaded cells, since column 6 needs two shaded cells, and only these are left.\nThen A2, B2, G2, H2 and I2 are white cells, since row 2 already has its two shaded cells.\nNow a rule is broken at E1, F1, E2 and F2: Shaded cells never touch, not even at a corner.\nThat is not possible, so B6 must be a white cell.",
      set: [[46,2]] },
    // 14
    { hint: "Suppose A2 is a shaded cell.\nThen A1, B1, B2, A3 and B3 are white cells, since shaded cells never touch, not even at a corner.\nThen A4 is a shaded cell, since the gap of 1 in column 1 only fits with these cells shaded.\nThen A5, A6, A7, A8 and A9 are white cells, since the gap of 1 in column 1 can not use these cells.\nThen B5 is a white cell, since shaded cells never touch, not even at a corner.\nThen B7 and B9 are shaded cells, since column 2 needs two shaded cells, and only these are left.\nThen C7, C8 and C9 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken.\nThat is not possible, so A2 must be a white cell.",
      set: [[9,2]] },
    // 15
    { hint: "Suppose C4 is a shaded cell.\nThen B3, C3, D3, B5, C5 and D5 are white cells, since shaded cells never touch, not even at a corner.\nThen C8 is a shaded cell, since the gap of 3 in column 3 only fits with these cells shaded.\nThen C7 and C9 are white cells, since the gap of 3 in column 3 can not use these cells.\nThen B7, D7, B9 and D9 are white cells, since shaded cells never touch, not even at a corner.\nThen B1 and B2 are shaded cells, since column 2 needs two shaded cells, and only these are left.\nThen D2 and D6 are shaded cells, since column 4 needs two shaded cells, and only these are left.\nThen F2, G2, H2 and I2 are white cells, since row 2 already has its two shaded cells.\nNow a rule is broken at A1, B1, A2 and B2: Shaded cells never touch, not even at a corner.\nThat is not possible, so C4 must be a white cell.",
      set: [[29,2]] },
    // 16
    { hint: "The gap of 3 in column 3 can not use these cells.",
      set: [[65,2]] },
    // 17
    { hint: "Suppose D6 is a shaded cell.\nThen C5, D5, E5, C7, D7 and E7 are white cells, since shaded cells never touch, not even at a corner.\nThen C3 and C9 are shaded cells, since column 3 needs two shaded cells, and only these are left.\nThen B2, B3, D2, D3, B9 and D9 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at D1, D2, D3, D4, D5, D6, D7, D8 and D9: Column 4 already has its two shaded cells.\nThat is not possible, so D6 must be a white cell.",
      set: [[48,2]] },
    // 18
    { hint: "The gap of 3 in column 4 can not use these cells.",
      set: [[12,2]] },
    // 19
    { hint: "Suppose H1 is a shaded cell.\nThen G1, G2, H2, I1 and I2 are white cells, since shaded cells never touch, not even at a corner.\nThen B2 and F2 are shaded cells, since row 2 needs two shaded cells, and only these are left.\nThen A1, B1, E1, F1, A3, B3, C3, E3, F3 and G3 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at A1, B1, C1, D1, E1, F1, G1, H1 and I1: Row 1 already has its two shaded cells.\nThat is not possible, so H1 must be a white cell.",
      set: [[7,2]] },
    // 20
    { hint: "Suppose G9 is a shaded cell.\nThen F8, G8 and H8 are white cells, since shaded cells never touch, not even at a corner.\nThen A9, B9, C9 and D9 are white cells, since the gap of 1 in row 9 can not use these cells.\nThen C3 and C7 are shaded cells, since the gap of 3 in column 3 only fits with these cells shaded.\nThen C5 is a white cell, since the gap of 3 in column 3 can not use these cells.\nThen B2, B3, D3, B7 and D7 are white cells, since shaded cells never touch, not even at a corner.\nThen B1 and B5 are shaded cells, since column 2 needs two shaded cells, and only these are left.\nNow a rule is broken at D1, D2, D3, D4, D5, D6, D7, D8 and D9: Column 4 already has its two shaded cells.\nThat is not possible, so G9 must be a white cell.",
      set: [[78,2]] },
    // 21
    { hint: "The gap of 1 in row 9 can not use these cells.",
      set: [[80,2]] },
    // 22
    { hint: "Suppose I7 is a shaded cell.\nThen H6, I6, H7, H8 and I8 are white cells, since shaded cells never touch, not even at a corner.\nThen I5 is a shaded cell, since the gap of 1 in column 9 only fits with these cells shaded.\nThen I1, I2, I3 and I4 are white cells, since the gap of 1 in column 9 can not use these cells.\nThen H4 and H5 are white cells, since shaded cells never touch, not even at a corner.\nThen H2 and H3 are shaded cells, since column 8 needs two shaded cells, and only these are left.\nThen G1 and G2 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at G2, H2, G3 and H3: Shaded cells never touch, not even at a corner.\nThat is not possible, so I7 must be a white cell.",
      set: [[62,2]] },
    // 23
    { hint: "Suppose I5 is a shaded cell.\nThen H4, I4, H5, H6 and I6 are white cells, since shaded cells never touch, not even at a corner.\nThen I3 is a shaded cell, since the gap of 1 in column 9 only fits with these cells shaded.\nThen I1, I2 and I8 are white cells, since the gap of 1 in column 9 can not use these cells.\nThen H2 and H3 are white cells, since shaded cells never touch, not even at a corner.\nThen H7 and H8 are shaded cells, since column 8 needs two shaded cells, and only these are left.\nThen G6 and G7 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at G7, H7, G8 and H8: Shaded cells never touch, not even at a corner.\nThat is not possible, so I5 must be a white cell.",
      set: [[44,2]] },
    // 24
    { hint: "Suppose H3 is a shaded cell.\nThen G2, H2, G3, I2, I3, G4, H4 and I4 are white cells, since shaded cells never touch, not even at a corner.\nThen B2 and F2 are shaded cells, since row 2 needs two shaded cells, and only these are left.\nThen A1, B1, E1, F1, G1, A3, B3, C3, E3 and F3 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at A1, B1, C1, D1, E1, F1, G1, H1 and I1: Row 1 already has its two shaded cells.\nThat is not possible, so H3 must be a white cell.",
      set: [[25,2]] },
    // 25
    { hint: "Suppose E4 is a shaded cell.\nThen D3, E3, F3, F4, D5, E5 and F5 are white cells, since shaded cells never touch, not even at a corner.\nThen D7 and D9 are shaded cells, since column 4 needs two shaded cells, and only these are left.\nThen C7, E7, E8, C9 and E9 are white cells, since shaded cells never touch, not even at a corner.\nThen C3 and C5 are shaded cells, since column 3 needs two shaded cells, and only these are left.\nThen E1 is a shaded cell, since column 5 needs two shaded cells, and only these are left.\nThen F1, F2, B2, B3 and B5 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken.\nThat is not possible, so E4 must be a white cell.",
      set: [[31,2]] },
    // 26
    { hint: "Suppose B2 is a shaded cell.\nThen A1, B1, A3, B3 and C3 are white cells, since shaded cells never touch, not even at a corner.\nThen C5 and C9 are shaded cells, since the gap of 3 in column 3 only fits with these cells shaded.\nThen C7 is a white cell, since the gap of 3 in column 3 can not use these cells.\nThen B5, D5, B9 and D9 are white cells, since shaded cells never touch, not even at a corner.\nThen B7 is a shaded cell, since column 2 needs two shaded cells, and only these are left.\nThen D3 and D7 are shaded cells, since column 4 needs two shaded cells, and only these are left.\nThen A7, E7, F7, G7 and H7 are white cells, since row 7 already has its two shaded cells.\nThen E3, A6, A8 and E8 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken.\nThat is not possible, so B2 must be a white cell.",
      set: [[10,2]] },
    // 27
    { hint: "Suppose G1 is a shaded cell.\nThen F1, F2, G2 and H2 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at A2, B2, C2, D2, E2, F2, G2, H2 and I2: Row 2 already has its two shaded cells.\nThat is not possible, so G1 must be a white cell.",
      set: [[6,2]] },
    // 28
    { hint: "Suppose F1 is a shaded cell.\nThen E1, F2 and G2 are white cells, since shaded cells never touch, not even at a corner.\nThen H2 and I2 are shaded cells, since row 2 needs two shaded cells, and only these are left.\nNow a rule is broken at H1, I1, H2 and I2: Shaded cells never touch, not even at a corner.\nThat is not possible, so F1 must be a white cell.",
      set: [[5,2]] },
    // 29
    { hint: "Suppose I1 is a shaded cell.\nThen H2 and I2 are white cells, since shaded cells never touch, not even at a corner.\nThen F2 and G2 are shaded cells, since row 2 needs two shaded cells, and only these are left.\nThen E1 is a white cell, since shaded cells never touch, not even at a corner.\nNow a rule is broken at F1, G1, F2 and G2: Shaded cells never touch, not even at a corner.\nThat is not possible, so I1 must be a white cell.",
      set: [[8,2]] },
    // 30
    { hint: "The gap of 1 in column 9 can not use these cells.",
      set: [[26,2]] },
    // 31
    { hint: "Suppose E1 is a white cell.\nThen A1 and B1 are shaded cells, since row 1 needs two shaded cells, and only these are left.\nNow a rule is broken at A1, B1, A2 and B2: Shaded cells never touch, not even at a corner.\nThat is not possible, so E1 must be a shaded cell.",
      set: [[4,1]] },
    // 32
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[14,2]] },
    // 33
    { hint: "Suppose G2 is a white cell.\nThen H2 and I2 are shaded cells, since row 2 needs two shaded cells, and only these are left.\nNow a rule is broken at H1, I1, H2 and I2: Shaded cells never touch, not even at a corner.\nThat is not possible, so G2 must be a shaded cell.",
      set: [[15,1]] },
    // 34
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[16,2]] },
    // 35
    { hint: "Row 2 needs two shaded cells, and only these are left.",
      set: [[17,1]] },
    // 36
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[23,2],[24,2]] },
    // 37
    { hint: "The gap of 1 in column 9 only fits with these cells shaded.",
      set: [[35,1]] },
    // 38
    { hint: "Column 9 already has its two shaded cells.",
      set: [[53,2],[71,2]] },
    // 39
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[34,2]] },
    // 40
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[43,2]] },
    // 41
    { hint: "Suppose H6 is a white cell.\nThen H7 and H8 are shaded cells, since column 8 needs two shaded cells, and only these are left.\nThen G6 and G7 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at G7, H7, G8 and H8: Shaded cells never touch, not even at a corner.\nThat is not possible, so H6 must be a shaded cell.",
      set: [[52,1]] },
    // 42
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[42,2],[51,2]] },
    // 43
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[60,2],[61,2]] },
    // 44
    { hint: "Column 8 needs two shaded cells, and only these are left.",
      set: [[70,1]] },
    // 45
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[69,2]] },
    // 46
    { hint: "Column 7 needs two shaded cells, and only these are left.",
      set: [[33,1]] },
    // 47
    { hint: "Row 4 already has its two shaded cells.",
      set: [[27,2],[32,2]] },
    // 48
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[41,2]] },
    // 49
    { hint: "Suppose F7 is a shaded cell.\nThen F6, E7, E8 and F8 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at F1, F2, F3, F4, F5, F6, F7, F8 and F9: Column 6 already has its two shaded cells.\nThat is not possible, so F7 must be a white cell.",
      set: [[59,2]] },
    // 50
    { hint: "Column 6 needs two shaded cells, and only these are left.",
      set: [[50,1],[68,1]] },
    // 51
    { hint: "Row 6 already has its two shaded cells.",
      set: [[45,2]] },
    // 52
    { hint: "Row 8 already has its two shaded cells.",
      set: [[63,2],[67,2]] },
    // 53
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[40,2]] },
    // 54
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[58,2]] },
    // 55
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[76,2]] },
    // 56
    { hint: "Column 5 needs two shaded cells, and only these are left.",
      set: [[22,1]] },
    // 57
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[21,2]] },
    // 58
    { hint: "The gap of 3 in column 4 only fits with these cells shaded.",
      set: [[39,1],[75,1]] },
    // 59
    { hint: "Column 4 already has its two shaded cells.",
      set: [[57,2]] },
    // 60
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[38,2]] },
    // 61
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[74,2]] },
    // 62
    { hint: "Column 3 needs two shaded cells, and only these are left.",
      set: [[20,1],[56,1]] },
    // 63
    { hint: "Row 3 already has its two shaded cells.",
      set: [[18,2],[19,2]] },
    // 64
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[55,2]] },
    // 65
    { hint: "Row 7 needs two shaded cells, and only these are left.",
      set: [[54,1]] },
    // 66
    { hint: "The gap of 1 in column 1 can not use these cells.",
      set: [[0,2]] },
    // 67
    { hint: "Row 1 needs two shaded cells, and only these are left.",
      set: [[1,1]] },
    // 68
    { hint: "The gap of 1 in row 9 only fits with these cells shaded.",
      set: [[73,1]] },
    // 69
    { hint: "Column 2 already has its two shaded cells.",
      set: [[37,2]] },
    // 70
    { hint: "Row 5 needs two shaded cells, and only these are left.",
      set: [[36,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
