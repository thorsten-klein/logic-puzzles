// Gappy, board 05 (size 11), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('gappy', 5, {
  size: 11,
  id: 'eyJ2IjoxLCJnIjoiZ2FwcHkiLCJkIjp7Im4iOjExLCJjIjoiMywzLC0xLC0xLDMsLTEsMSwtMSwtMSwyLDEsLTEsLTEsNiwxLC0xLC0xLC0xLDEsMSwtMSwtMSJ9fQ',
  steps: [
    // 1
    { hint: "The gap of 6 in row 3 can not use these cells.",
      set: [[26,2],[27,2],[28,2]] },
    // 2
    { hint: "The gap of 1 in column 7 can not use these cells.",
      set: [[6,2]] },
    // 3
    { hint: "Suppose K4 is a shaded cell.\nThen J3, K3, J4, J5 and K5 are white cells, since shaded cells never touch, not even at a corner.\nThen J1 and J2 are white cells, since the gap of 2 in column 10 can not use these cells.\nThen K1, K7, K8, K9, K10 and K11 are white cells, since the gap of 1 in column 11 can not use these cells.\nThen C3 and D3 are white cells, since the gap of 6 in row 3 can not use these cells.\nThen I4 is a shaded cell, since the gap of 1 in row 4 only fits with these cells shaded.\nThen A4, B4, C4, D4, E4, F4, G4 and H4 are white cells, since the gap of 1 in row 4 can not use these cells.\nThen H3, I3, H5 and I5 are white cells, since shaded cells never touch, not even at a corner.\nThen A3 and B3 are shaded cells, since row 3 needs two shaded cells, and only these are left.\nNow a rule is broken at A2, B2, A3 and B3: Shaded cells never touch, not even at a corner.\nThat is not possible, so K4 must be a white cell.",
      set: [[43,2]] },
    // 4
    { hint: "The gap of 1 in column 11 can not use these cells.",
      set: [[21,2]] },
    // 5
    { hint: "Suppose A4 is a shaded cell.\nThen A3, B3, B4, A5 and B5 are white cells, since shaded cells never touch, not even at a corner.\nThen A8 is a shaded cell, since the gap of 3 in column 1 only fits with these cells shaded.\nThen A1, A2, A6, A7, A9, A10 and A11 are white cells, since the gap of 3 in column 1 can not use these cells.\nThen B7, B8 and B9 are white cells, since shaded cells never touch, not even at a corner.\nThen B6 is a shaded cell, since the gap of 3 in column 2 only fits with these cells shaded.\nThen B1 and B11 are white cells, since the gap of 3 in column 2 can not use these cells.\nThen C5, C6 and C7 are white cells, since shaded cells never touch, not even at a corner.\nThen H3 and I3 are white cells, since the gap of 6 in row 3 can not use these cells.\nThen C4 is a shaded cell, since the gap of 1 in row 4 only fits with these cells shaded.\nThen D4, E4, F4, G4, H4, I4 and J4 are white cells, since the gap of 1 in row 4 can not use these cells.\nThen C3, D3 and D5 are white cells, since shaded cells never touch, not even at a corner.\nThen J3 and K3 are shaded cells, since row 3 needs two shaded cells, and only these are left.\nThen I2 and J2 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at J2, K2, J3 and K3: Shaded cells never touch, not even at a corner.\nThat is not possible, so A4 must be a white cell.",
      set: [[33,2]] },
    // 6
    { hint: "The gap of 3 in column 1 can not use these cells.",
      set: [[77,2]] },
    // 7
    { hint: "Suppose B6 is a shaded cell.\nThen A5, B5, A6, C5, C6, A7, B7 and C7 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken.\nThat is not possible, so B6 must be a white cell.",
      set: [[56,2]] },
    // 8
    { hint: "The gap of 3 in column 2 can not use these cells.",
      set: [[12,2],[100,2]] },
    // 9
    { hint: "Suppose C4 is a shaded cell.\nThen B3, C3, B4, D3, D4, B5, C5 and D5 are white cells, since shaded cells never touch, not even at a corner.\nThen B7 and B11 are shaded cells, since the gap of 3 in column 2 only fits with these cells shaded.\nThen B1, B8 and B9 are white cells, since the gap of 3 in column 2 can not use these cells.\nThen A6, A7, C6, C7, C8, A10, A11, C10 and C11 are white cells, since shaded cells never touch, not even at a corner.\nThen A5 is a shaded cell, since the gap of 3 in column 1 only fits with these cells shaded.\nThen A2 and A3 are white cells, since the gap of 3 in column 1 can not use these cells.\nNow a rule is broken.\nThat is not possible, so C4 must be a white cell.",
      set: [[35,2]] },
    // 10
    { hint: "Suppose B4 is a shaded cell.\nThen A3, B3, C3, A5, B5 and C5 are white cells, since shaded cells never touch, not even at a corner.\nThen A1 and A9 are white cells, since the gap of 3 in column 1 can not use these cells.\nThen B8 is a shaded cell, since the gap of 3 in column 2 only fits with these cells shaded.\nThen B1, B7, B9 and B11 are white cells, since the gap of 3 in column 2 can not use these cells.\nThen A7, C7, C8 and C9 are white cells, since shaded cells never touch, not even at a corner.\nThen A6 is a shaded cell, since the gap of 3 in column 1 only fits with these cells shaded.\nThen A11 is a white cell, since the gap of 3 in column 1 can not use these cells.\nThen D3 and K3 are shaded cells, since the gap of 6 in row 3 only fits with these cells shaded.\nThen H3, I3 and J3 are white cells, since the gap of 6 in row 3 can not use these cells.\nThen C2, D2, E2, J2, D4, E4 and J4 are white cells, since shaded cells never touch, not even at a corner.\nThen E8 is a white cell, since the gap of 3 in column 5 can not use these cells.\nThen J1 is a white cell, since the gap of 2 in column 10 can not use these cells.\nThen K6, K7, K8, K9, K10 and K11 are white cells, since the gap of 1 in column 11 can not use these cells.\nNow a rule is broken.\nThat is not possible, so B4 must be a white cell.",
      set: [[34,2]] },
    // 11
    { hint: "The gap of 3 in column 2 can not use these cells.",
      set: [[78,2]] },
    // 12
    { hint: "Suppose C6 is a shaded cell.\nThen B5, C5, D5, D6, B7, C7 and D7 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken.\nThat is not possible, so C6 must be a white cell.",
      set: [[57,2]] },
    // 13
    { hint: "Suppose A6 is a shaded cell.\nThen A5, B5, A7 and B7 are white cells, since shaded cells never touch, not even at a corner.\nThen A1, A3, A9 and A11 are white cells, since the gap of 3 in column 1 can not use these cells.\nNow a rule is broken.\nThat is not possible, so A6 must be a white cell.",
      set: [[55,2]] },
    // 14
    { hint: "The gap of 3 in column 1 can not use these cells.",
      set: [[11,2],[99,2]] },
    // 15
    { hint: "Suppose G5 is a shaded cell.\nThen F4, G4, F5, H4, H5, F6, G6 and H6 are white cells, since shaded cells never touch, not even at a corner.\nThen G7 is a shaded cell, since the gap of 1 in column 7 only fits with these cells shaded.\nThen G2, G8, G9, G10 and G11 are white cells, since the gap of 1 in column 7 can not use these cells.\nThen F7, H7, F8 and H8 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken.\nThat is not possible, so G5 must be a white cell.",
      set: [[50,2]] },
    // 16
    { hint: "Suppose J4 is a shaded cell.\nThen I3, J3, I4, K3, I5, J5 and K5 are white cells, since shaded cells never touch, not even at a corner.\nThen J2, J6, J8, J9, J10 and J11 are white cells, since the gap of 2 in column 10 can not use these cells.\nThen K1 is a white cell, since the gap of 1 in column 11 can not use these cells.\nThen A3 and H3 are shaded cells, since the gap of 6 in row 3 only fits with these cells shaded.\nThen B3, C3 and D3 are white cells, since the gap of 6 in row 3 can not use these cells.\nThen G2, H2, I2, G4 and H4 are white cells, since shaded cells never touch, not even at a corner.\nThen A7 is a shaded cell, since the gap of 3 in column 1 only fits with these cells shaded.\nThen A1, A5, A9 and A11 are white cells, since the gap of 3 in column 1 can not use these cells.\nThen B7 is a white cell, since shaded cells never touch, not even at a corner.\nThen B5 is a shaded cell, since the gap of 3 in column 2 only fits with these cells shaded.\nThen B11 is a white cell, since the gap of 3 in column 2 can not use these cells.\nThen C5 is a white cell, since shaded cells never touch, not even at a corner.\nNow a rule is broken.\nThat is not possible, so J4 must be a white cell.",
      set: [[42,2]] },
    // 17
    { hint: "The gap of 2 in column 10 can not use these cells.",
      set: [[9,2]] },
    // 18
    { hint: "Suppose K6 is a shaded cell.\nThen J5, K5, J6, J7 and K7 are white cells, since shaded cells never touch, not even at a corner.\nThen J8 and J11 are shaded cells, since the gap of 2 in column 10 only fits with these cells shaded.\nThen J2, J3, J9 and J10 are white cells, since the gap of 2 in column 10 can not use these cells.\nThen I7, I8, K8, I9, K9, I10, I11, K10 and K11 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken.\nThat is not possible, so K6 must be a white cell.",
      set: [[65,2]] },
    // 19
    { hint: "Suppose F5 is a shaded cell.\nThen E4, F4, E5, G4, E6, F6 and G6 are white cells, since shaded cells never touch, not even at a corner.\nThen E7 and E11 are shaded cells, since the gap of 3 in column 5 only fits with these cells shaded.\nThen E1, E2, E8, E9 and E10 are white cells, since the gap of 3 in column 5 can not use these cells.\nThen D6, D7, F7, D8, F8, D10, D11, F10 and F11 are white cells, since shaded cells never touch, not even at a corner.\nThen G2 is a white cell, since the gap of 1 in column 7 can not use these cells.\nNow a rule is broken.\nThat is not possible, so F5 must be a white cell.",
      set: [[49,2]] },
    // 20
    { hint: "Suppose G9 is a shaded cell.\nThen F8, G8, F9, H8, H9, F10, G10 and H10 are white cells, since shaded cells never touch, not even at a corner.\nThen G2, G4 and G6 are white cells, since the gap of 1 in column 7 can not use these cells.\nThen F4 is a shaded cell, since the gap of 1 in row 4 only fits with these cells shaded.\nThen E4 and I4 are white cells, since the gap of 1 in row 4 can not use these cells.\nThen E5 is a white cell, since shaded cells never touch, not even at a corner.\nThen E1, E8 and E9 are white cells, since the gap of 3 in column 5 can not use these cells.\nThen I8 and K8 are shaded cells, since the gap of 1 in row 8 only fits with these cells shaded.\nThen C8, D8 and J8 are white cells, since the gap of 1 in row 8 can not use these cells.\nThen H7, I7, J7, K7, I9, J9 and K9 are white cells, since shaded cells never touch, not even at a corner.\nThen J10 and J11 are white cells, since the gap of 2 in column 10 can not use these cells.\nThen K10 is a shaded cell, since the gap of 1 in column 11 only fits with these cells shaded.\nThen K1, K3, K5 and K11 are white cells, since the gap of 1 in column 11 can not use these cells.\nThen D3 is a white cell, since the gap of 6 in row 3 can not use these cells.\nNow a rule is broken.\nThat is not possible, so G9 must be a white cell.",
      set: [[94,2]] },
    // 21
    { hint: "The gap of 1 in column 7 can not use these cells.",
      set: [[72,2],[116,2]] },
    // 22
    { hint: "Suppose K8 is a shaded cell.\nThen J7, K7, J8, J9 and K9 are white cells, since shaded cells never touch, not even at a corner.\nThen J10 and J11 are white cells, since the gap of 2 in column 10 can not use these cells.\nThen K10 is a shaded cell, since the gap of 1 in column 11 only fits with these cells shaded.\nThen K1, K3, K5 and K11 are white cells, since the gap of 1 in column 11 can not use these cells.\nThen D3 is a white cell, since the gap of 6 in row 3 can not use these cells.\nThen I8 is a shaded cell, since the gap of 1 in row 8 only fits with these cells shaded.\nThen C8, D8, E8, F8, G8 and H8 are white cells, since the gap of 1 in row 8 can not use these cells.\nThen H7, I7, H9 and I9 are white cells, since shaded cells never touch, not even at a corner.\nThen E4 is a white cell, since the gap of 3 in column 5 can not use these cells.\nThen G4 is a shaded cell, since the gap of 1 in column 7 only fits with these cells shaded.\nThen G10 is a white cell, since the gap of 1 in column 7 can not use these cells.\nThen F4, H3, H4 and H5 are white cells, since shaded cells never touch, not even at a corner.\nThen A3 is a white cell, since the gap of 6 in row 3 can not use these cells.\nThen I4 is a shaded cell, since the gap of 1 in row 4 only fits with these cells shaded.\nThen D4 is a white cell, since the gap of 1 in row 4 can not use these cells.\nThen I1, I2, I3, I5, I6, I10 and I11 are white cells, since column 9 already has its two shaded cells.\nThen J3 and J5 are white cells, since shaded cells never touch, not even at a corner.\nThen J2 and J6 are shaded cells, since column 10 needs two shaded cells, and only these are left.\nThen B3 and C3 are shaded cells, since row 3 needs two shaded cells, and only these are left.\nNow a rule is broken at B2, C2, B3 and C3: Shaded cells never touch, not even at a corner.\nThat is not possible, so K8 must be a white cell.",
      set: [[87,2]] },
    // 23
    { hint: "The gap of 1 in column 11 can not use these cells.",
      set: [[109,2]] },
    // 24
    { hint: "Suppose J2 is a shaded cell.\nThen I1, I2, K1, I3, J3 and K3 are white cells, since shaded cells never touch, not even at a corner.\nThen J5 is a shaded cell, since the gap of 2 in column 10 only fits with these cells shaded.\nThen J6, J7, J8, J9, J10 and J11 are white cells, since the gap of 2 in column 10 can not use these cells.\nThen I4, I5, K5 and I6 are white cells, since shaded cells never touch, not even at a corner.\nThen K9 is a shaded cell, since the gap of 1 in column 11 only fits with these cells shaded.\nThen A3 and H3 are shaded cells, since the gap of 6 in row 3 only fits with these cells shaded.\nThen B3, C3 and D3 are white cells, since the gap of 6 in row 3 can not use these cells.\nThen G2, H2, G4 and H4 are white cells, since shaded cells never touch, not even at a corner.\nThen A7 is a shaded cell, since the gap of 3 in column 1 only fits with these cells shaded.\nThen A1, A5, A9 and A11 are white cells, since the gap of 3 in column 1 can not use these cells.\nThen B7 is a white cell, since shaded cells never touch, not even at a corner.\nThen B5 is a shaded cell, since the gap of 3 in column 2 only fits with these cells shaded.\nThen B11 is a white cell, since the gap of 3 in column 2 can not use these cells.\nThen C5, D5, E5 and H5 are white cells, since row 5 already has its two shaded cells.\nThen E1 and E9 are white cells, since the gap of 3 in column 5 can not use these cells.\nThen G8 is a shaded cell, since the gap of 1 in column 7 only fits with these cells shaded.\nThen F7, F8, H7, H8, F9 and H9 are white cells, since shaded cells never touch, not even at a corner.\nThen D4 and F4 are shaded cells, since the gap of 1 in row 4 only fits with these cells shaded.\nThen E4 is a white cell, since the gap of 1 in row 4 can not use these cells.\nThen E8 is a white cell, since the gap of 3 in column 5 can not use these cells.\nThen I8 is a shaded cell, since the gap of 1 in row 8 only fits with these cells shaded.\nThen C8 and D8 are white cells, since the gap of 1 in row 8 can not use these cells.\nThen I7 and I9 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken.\nThat is not possible, so J2 must be a white cell.",
      set: [[20,2]] },
    // 25
    { hint: "Suppose K7 is a shaded cell.\nThen J6, J7 and J8 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken.\nThat is not possible, so K7 must be a white cell.",
      set: [[76,2]] },
    // 26
    { hint: "Suppose I7 is a shaded cell.\nThen H6, I6, H7, J6, J7, H8, I8 and J8 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken.\nThat is not possible, so I7 must be a white cell.",
      set: [[74,2]] },
    // 27
    { hint: "Suppose D2 is a shaded cell.\nThen C1, D1, C2, E1, E2, C3 and D3 are white cells, since shaded cells never touch, not even at a corner.\nThen J3 and K3 are white cells, since the gap of 6 in row 3 can not use these cells.\nThen K9 and K11 are shaded cells, since the gap of 1 in column 11 only fits with these cells shaded.\nThen K1 and K5 are white cells, since the gap of 1 in column 11 can not use these cells.\nThen J8, J9, J10 and J11 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken.\nThat is not possible, so D2 must be a white cell.",
      set: [[14,2]] },
    // 28
    { hint: "Suppose D4 is a shaded cell.\nThen C3, D3, E4, C5, D5 and E5 are white cells, since shaded cells never touch, not even at a corner.\nThen E1, E8 and E9 are white cells, since the gap of 3 in column 5 can not use these cells.\nThen J3 and K3 are white cells, since the gap of 6 in row 3 can not use these cells.\nThen K9 and K11 are shaded cells, since the gap of 1 in column 11 only fits with these cells shaded.\nThen K1 and K5 are white cells, since the gap of 1 in column 11 can not use these cells.\nThen J8, J9, J10 and J11 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken.\nThat is not possible, so D4 must be a white cell.",
      set: [[36,2]] },
    // 29
    { hint: "Suppose H3 is a shaded cell.\nThen G2, H2, I2, I3, G4, H4 and I4 are white cells, since shaded cells never touch, not even at a corner.\nThen E4 and F4 are shaded cells, since row 4 needs two shaded cells, and only these are left.\nThen D3 is a white cell, since shaded cells never touch, not even at a corner.\nNow a rule is broken at E3, F3, E4 and F4: Shaded cells never touch, not even at a corner.\nThat is not possible, so H3 must be a white cell.",
      set: [[29,2]] },
    // 30
    { hint: "The gap of 6 in row 3 can not use these cells.",
      set: [[22,2]] },
    // 31
    { hint: "Suppose C2 is a shaded cell.\nThen B1, C1, D1, B3, C3 and D3 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken.\nThat is not possible, so C2 must be a white cell.",
      set: [[13,2]] },
    // 32
    { hint: "Suppose F1 is a shaded cell.\nThen E1, E2, F2 and G2 are white cells, since shaded cells never touch, not even at a corner.\nThen H2 and I2 are shaded cells, since row 2 needs two shaded cells, and only these are left.\nThen H1 is a white cell, since shaded cells never touch, not even at a corner.\nNow a rule is broken at H1, I1, H2 and I2: Shaded cells never touch, not even at a corner.\nThat is not possible, so F1 must be a white cell.",
      set: [[5,2]] },
    // 33
    { hint: "Suppose H1 is a shaded cell.\nThen G2, H2, I1 and I2 are white cells, since shaded cells never touch, not even at a corner.\nThen E2 and F2 are shaded cells, since row 2 needs two shaded cells, and only these are left.\nThen D1 and E1 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at E1, F1, E2 and F2: Shaded cells never touch, not even at a corner.\nThat is not possible, so H1 must be a white cell.",
      set: [[7,2]] },
    // 34
    { hint: "Suppose H5 is a shaded cell.\nThen G4, H4, I4, I5, G6, H6 and I6 are white cells, since shaded cells never touch, not even at a corner.\nThen E4 and F4 are shaded cells, since row 4 needs two shaded cells, and only these are left.\nThen D3 is a white cell, since shaded cells never touch, not even at a corner.\nNow a rule is broken at E3, F3, E4 and F4: Shaded cells never touch, not even at a corner.\nThat is not possible, so H5 must be a white cell.",
      set: [[51,2]] },
    // 35
    { hint: "Suppose B3 is a shaded cell.\nThen C3 is a white cell, since shaded cells never touch, not even at a corner.\nThen B7 is a shaded cell, since the gap of 3 in column 2 only fits with these cells shaded.\nThen B1, B5, B9 and B11 are white cells, since the gap of 3 in column 2 can not use these cells.\nThen A7, C7 and C8 are white cells, since shaded cells never touch, not even at a corner.\nThen A5 is a shaded cell, since the gap of 3 in column 1 only fits with these cells shaded.\nThen A11 is a white cell, since the gap of 3 in column 1 can not use these cells.\nThen I3 is a shaded cell, since the gap of 6 in row 3 only fits with these cells shaded.\nThen D3, J3 and K3 are white cells, since the gap of 6 in row 3 can not use these cells.\nThen H2, I2, H4 and I4 are white cells, since shaded cells never touch, not even at a corner.\nThen K9 and K11 are shaded cells, since the gap of 1 in column 11 only fits with these cells shaded.\nThen K1 and K5 are white cells, since the gap of 1 in column 11 can not use these cells.\nThen J8, J9, J10 and J11 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken.\nThat is not possible, so B3 must be a white cell.",
      set: [[23,2]] },
    // 36
    { hint: "The gap of 6 in row 3 can not use these cells.",
      set: [[30,2]] },
    // 37
    { hint: "Suppose I5 is a shaded cell.\nThen H4, I4, J5, H6, I6 and J6 are white cells, since shaded cells never touch, not even at a corner.\nThen J3 and J9 are white cells, since the gap of 2 in column 10 can not use these cells.\nThen D3 and K3 are shaded cells, since the gap of 6 in row 3 only fits with these cells shaded.\nThen C3 is a white cell, since the gap of 6 in row 3 can not use these cells.\nThen E2 and E4 are white cells, since shaded cells never touch, not even at a corner.\nThen F4 and G4 are shaded cells, since row 4 needs two shaded cells, and only these are left.\nNow a rule is broken at F3, G3, F4 and G4: Shaded cells never touch, not even at a corner.\nThat is not possible, so I5 must be a white cell.",
      set: [[52,2]] },
    // 38
    { hint: "Suppose F4 is a shaded cell.\nThen E4, G4 and E5 are white cells, since shaded cells never touch, not even at a corner.\nThen E1, E8 and E9 are white cells, since the gap of 3 in column 5 can not use these cells.\nThen G8 is a shaded cell, since the gap of 1 in column 7 only fits with these cells shaded.\nThen G2 is a white cell, since the gap of 1 in column 7 can not use these cells.\nThen F7, F8, H7, H8, F9 and H9 are white cells, since shaded cells never touch, not even at a corner.\nThen H4 is a shaded cell, since the gap of 1 in row 4 only fits with these cells shaded.\nThen I4 is a white cell, since the gap of 1 in row 4 can not use these cells.\nThen I8 is a shaded cell, since the gap of 1 in row 8 only fits with these cells shaded.\nThen C8, D8 and J8 are white cells, since the gap of 1 in row 8 can not use these cells.\nThen J7, I9 and J9 are white cells, since shaded cells never touch, not even at a corner.\nThen J3 and J6 are shaded cells, since the gap of 2 in column 10 only fits with these cells shaded.\nThen J5, J10 and J11 are white cells, since the gap of 2 in column 10 can not use these cells.\nThen I2, K3, I6 and K5 are white cells, since shaded cells never touch, not even at a corner.\nThen K9 and K11 are shaded cells, since the gap of 1 in column 11 only fits with these cells shaded.\nThen K1 is a white cell, since the gap of 1 in column 11 can not use these cells.\nThen C3 is a shaded cell, since the gap of 6 in row 3 only fits with these cells shaded.\nThen D3 is a white cell, since the gap of 6 in row 3 can not use these cells.\nNow a rule is broken.\nThat is not possible, so F4 must be a white cell.",
      set: [[38,2]] },
    // 39
    { hint: "The gap of 1 in row 4 only fits with these cells shaded.",
      set: [[39,1]] },
    // 40
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[40,2]] },
    // 41
    { hint: "The gap of 1 in column 7 can not use these cells.",
      set: [[83,2],[105,2]] },
    // 42
    { hint: "The gap of 1 in row 8 can not use these cells.",
      set: [[85,2]] },
    // 43
    { hint: "Suppose E2 is a shaded cell.\nThen D1, E1, F2 and D3 are white cells, since shaded cells never touch, not even at a corner.\nThen E6 is a shaded cell, since the gap of 3 in column 5 only fits with these cells shaded.\nThen E4, E5, E7, E8, E9, E10 and E11 are white cells, since the gap of 3 in column 5 can not use these cells.\nThen I4 is a shaded cell, since row 4 needs two shaded cells, and only these are left.\nThen J3, J5, D5, D6, F6, D7 and F7 are white cells, since shaded cells never touch, not even at a corner.\nThen C3 and K3 are shaded cells, since row 3 needs two shaded cells, and only these are left.\nThen K9 and K11 are white cells, since the gap of 1 in column 11 can not use these cells.\nNow a rule is broken.\nThat is not possible, so E2 must be a white cell.",
      set: [[15,2]] },
    // 44
    { hint: "Suppose I1 is a shaded cell.\nThen H2 and I2 are white cells, since shaded cells never touch, not even at a corner.\nThen F2 and G2 are shaded cells, since row 2 needs two shaded cells, and only these are left.\nThen E1 is a white cell, since shaded cells never touch, not even at a corner.\nNow a rule is broken at F1, G1, F2 and G2: Shaded cells never touch, not even at a corner.\nThat is not possible, so I1 must be a white cell.",
      set: [[8,2]] },
    // 45
    { hint: "Suppose F6 is a shaded cell.\nThen E5, E6, G6, E7 and F7 are white cells, since shaded cells never touch, not even at a corner.\nThen G2 is a shaded cell, since column 7 needs two shaded cells, and only these are left.\nThen F2 and H2 are white cells, since shaded cells never touch, not even at a corner.\nThen I2 is a shaded cell, since row 2 needs two shaded cells, and only these are left.\nThen J3 is a white cell, since shaded cells never touch, not even at a corner.\nThen E4 and E8 are shaded cells, since the gap of 3 in column 5 only fits with these cells shaded.\nThen E1, E9, E10 and E11 are white cells, since the gap of 3 in column 5 can not use these cells.\nThen I4 is a white cell, since row 4 already has its two shaded cells.\nThen D3, D5, D7, D8, F8, D9 and F9 are white cells, since shaded cells never touch, not even at a corner.\nThen C3 and K3 are shaded cells, since row 3 needs two shaded cells, and only these are left.\nThen K9 and K11 are white cells, since the gap of 1 in column 11 can not use these cells.\nNow a rule is broken.\nThat is not possible, so F6 must be a white cell.",
      set: [[60,2]] },
    // 46
    { hint: "Suppose J5 is a shaded cell.\nThen I4, K5, I6 and J6 are white cells, since shaded cells never touch, not even at a corner.\nThen E4 is a shaded cell, since row 4 needs two shaded cells, and only these are left.\nThen D3, D5 and E5 are white cells, since shaded cells never touch, not even at a corner.\nThen E8 is a shaded cell, since the gap of 3 in column 5 only fits with these cells shaded.\nThen E1, E6, E7, E9, E10 and E11 are white cells, since the gap of 3 in column 5 can not use these cells.\nThen D7, D8, F7, F8, D9 and F9 are white cells, since shaded cells never touch, not even at a corner.\nThen J8 is a shaded cell, since the gap of 2 in column 10 only fits with these cells shaded.\nThen J3, J7, J9, J10 and J11 are white cells, since the gap of 2 in column 10 can not use these cells.\nThen C3 and K3 are shaded cells, since row 3 needs two shaded cells, and only these are left.\nThen C8 and H8 are white cells, since row 8 already has its two shaded cells.\nThen I9 and K9 are white cells, since shaded cells never touch, not even at a corner.\nThen K1 is a shaded cell, since the gap of 1 in column 11 only fits with these cells shaded.\nThen K11 is a white cell, since the gap of 1 in column 11 can not use these cells.\nNow a rule is broken.\nThat is not possible, so J5 must be a white cell.",
      set: [[53,2]] },
    // 47
    { hint: "Suppose I10 is a shaded cell.\nThen H9, I9, H10, J9, J10, H11, I11 and J11 are white cells, since shaded cells never touch, not even at a corner.\nThen J3 and J6 are shaded cells, since the gap of 2 in column 10 only fits with these cells shaded.\nThen J7 and J8 are white cells, since the gap of 2 in column 10 can not use these cells.\nThen I2, K3, I4, I6 and K5 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at I1, I2, I3, I4, I5, I6, I7, I8, I9, I10 and I11: Column 9 already has its two shaded cells.\nThat is not possible, so I10 must be a white cell.",
      set: [[107,2]] },
    // 48
    { hint: "Suppose F7 is a shaded cell.\nThen E6, E7, G6, E8 and F8 are white cells, since shaded cells never touch, not even at a corner.\nThen G2 is a shaded cell, since column 7 needs two shaded cells, and only these are left.\nThen F2 and H2 are white cells, since shaded cells never touch, not even at a corner.\nThen I2 is a shaded cell, since row 2 needs two shaded cells, and only these are left.\nThen J3 is a white cell, since shaded cells never touch, not even at a corner.\nThen E5 is a shaded cell, since the gap of 3 in column 5 only fits with these cells shaded.\nThen E4, E10 and E11 are white cells, since the gap of 3 in column 5 can not use these cells.\nThen I4 is a shaded cell, since row 4 needs two shaded cells, and only these are left.\nThen D5 and D6 are white cells, since shaded cells never touch, not even at a corner.\nThen I6, I9 and I11 are white cells, since column 9 already has its two shaded cells.\nThen H6 and J6 are shaded cells, since row 6 needs two shaded cells, and only these are left.\nThen K5, H7 and J7 are white cells, since shaded cells never touch, not even at a corner.\nThen J9 is a shaded cell, since the gap of 2 in column 10 only fits with these cells shaded.\nThen J8, J10 and J11 are white cells, since the gap of 2 in column 10 can not use these cells.\nThen K9 is a white cell, since shaded cells never touch, not even at a corner.\nThen K1 and K3 are shaded cells, since the gap of 1 in column 11 only fits with these cells shaded.\nThen K11 is a white cell, since the gap of 1 in column 11 can not use these cells.\nThen D3 is a shaded cell, since the gap of 6 in row 3 only fits with these cells shaded.\nThen C3 is a white cell, since the gap of 6 in row 3 can not use these cells.\nNow a rule is broken.\nThat is not possible, so F7 must be a white cell.",
      set: [[71,2]] },
    // 49
    { hint: "Suppose F9 is a shaded cell.\nThen E8, F8, E9, E10 and F10 are white cells, since shaded cells never touch, not even at a corner.\nThen E4 and E6 are white cells, since the gap of 3 in column 5 can not use these cells.\nThen I4 is a shaded cell, since row 4 needs two shaded cells, and only these are left.\nThen J3 is a white cell, since shaded cells never touch, not even at a corner.\nThen D3 and K3 are shaded cells, since the gap of 6 in row 3 only fits with these cells shaded.\nThen C3 is a white cell, since the gap of 6 in row 3 can not use these cells.\nThen K9 and K11 are white cells, since the gap of 1 in column 11 can not use these cells.\nThen H8 and J8 are shaded cells, since the gap of 1 in row 8 only fits with these cells shaded.\nThen C8 and D8 are white cells, since the gap of 1 in row 8 can not use these cells.\nThen H7, J7, H9, I9 and J9 are white cells, since shaded cells never touch, not even at a corner.\nThen J11 is a shaded cell, since the gap of 2 in column 10 only fits with these cells shaded.\nThen J6 and J10 are white cells, since the gap of 2 in column 10 can not use these cells.\nThen I11 is a white cell, since shaded cells never touch, not even at a corner.\nThen D9 is a shaded cell, since the gap of 1 in row 9 only fits with these cells shaded.\nThen A9, B9 and C9 are white cells, since the gap of 1 in row 9 can not use these cells.\nThen D1, D5, D6, D7, D10 and D11 are white cells, since column 4 already has its two shaded cells.\nThen C10 and H10 are shaded cells, since row 10 needs two shaded cells, and only these are left.\nNow a rule is broken at C9, D9, C10 and D10: Shaded cells never touch, not even at a corner.\nThat is not possible, so F9 must be a white cell.",
      set: [[93,2]] },
    // 50
    { hint: "Suppose E11 is a shaded cell.\nThen D10, E10, D11, F10 and F11 are white cells, since shaded cells never touch, not even at a corner.\nThen F2 and F8 are shaded cells, since column 6 needs two shaded cells, and only these are left.\nThen E1, G2, E7, E8 and E9 are white cells, since shaded cells never touch, not even at a corner.\nThen G6 is a shaded cell, since column 7 needs two shaded cells, and only these are left.\nThen H6 and H7 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken.\nThat is not possible, so E11 must be a white cell.",
      set: [[114,2]] },
    // 51
    { hint: "The gap of 3 in column 5 can not use these cells.",
      set: [[70,2]] },
    // 52
    { hint: "Suppose D5 is a shaded cell.\nThen C5, E4, E5, D6 and E6 are white cells, since shaded cells never touch, not even at a corner.\nThen I4 is a shaded cell, since row 4 needs two shaded cells, and only these are left.\nThen J3 is a white cell, since shaded cells never touch, not even at a corner.\nNow a rule is broken.\nThat is not possible, so D5 must be a white cell.",
      set: [[47,2]] },
    // 53
    { hint: "Suppose D6 is a shaded cell.\nThen C5, E5, E6, C7 and D7 are white cells, since shaded cells never touch, not even at a corner.\nThen E4 and E8 are shaded cells, since the gap of 3 in column 5 only fits with these cells shaded.\nThen E1, E9 and E10 are white cells, since the gap of 3 in column 5 can not use these cells.\nThen I4 is a white cell, since row 4 already has its two shaded cells.\nThen D3, D8, F8 and D9 are white cells, since shaded cells never touch, not even at a corner.\nThen C3 and J3 are shaded cells, since the gap of 6 in row 3 only fits with these cells shaded.\nThen K3 is a white cell, since the gap of 6 in row 3 can not use these cells.\nThen I2 is a white cell, since shaded cells never touch, not even at a corner.\nThen J6 is a shaded cell, since the gap of 2 in column 10 only fits with these cells shaded.\nThen J7, J8, J9, J10 and J11 are white cells, since the gap of 2 in column 10 can not use these cells.\nThen G6, H6 and I6 are white cells, since row 6 already has its two shaded cells.\nThen K5 is a white cell, since shaded cells never touch, not even at a corner.\nThen G2 is a shaded cell, since column 7 needs two shaded cells, and only these are left.\nThen I9 and I11 are shaded cells, since column 9 needs two shaded cells, and only these are left.\nThen A5 and B5 are shaded cells, since row 5 needs two shaded cells, and only these are left.\nThen F2 and H2 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at A4, B4, A5 and B5: Shaded cells never touch, not even at a corner.\nThat is not possible, so D6 must be a white cell.",
      set: [[58,2]] },
    // 54
    { hint: "Suppose H7 is a shaded cell.\nThen G6, H6, I6 and H8 are white cells, since shaded cells never touch, not even at a corner.\nThen G2 is a shaded cell, since column 7 needs two shaded cells, and only these are left.\nThen E6 and J6 are shaded cells, since row 6 needs two shaded cells, and only these are left.\nThen F2, H2, E5, K5, D7 and J7 are white cells, since shaded cells never touch, not even at a corner.\nThen I2 is a shaded cell, since row 2 needs two shaded cells, and only these are left.\nThen J3 is a white cell, since shaded cells never touch, not even at a corner.\nThen E10 is a shaded cell, since the gap of 3 in column 5 only fits with these cells shaded.\nThen E1, E4, E8 and E9 are white cells, since the gap of 3 in column 5 can not use these cells.\nThen I4 is a shaded cell, since row 4 needs two shaded cells, and only these are left.\nThen D9, D10, F10, D11 and F11 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at F1, F2, F3, F4, F5, F6, F7, F8, F9, F10 and F11: Column 6 already has its two shaded cells.\nThat is not possible, so H7 must be a white cell.",
      set: [[73,2]] },
    // 55
    { hint: "Suppose I9 is a shaded cell.\nThen H8, H9, J8, J9, H10 and J10 are white cells, since shaded cells never touch, not even at a corner.\nThen J3 and J6 are shaded cells, since the gap of 2 in column 10 only fits with these cells shaded.\nThen J7 and J11 are white cells, since the gap of 2 in column 10 can not use these cells.\nThen I2, K3, I4, I6 and K5 are white cells, since shaded cells never touch, not even at a corner.\nThen I11 is a shaded cell, since column 9 needs two shaded cells, and only these are left.\nThen E4 is a shaded cell, since row 4 needs two shaded cells, and only these are left.\nThen D3, E5 and H11 are white cells, since shaded cells never touch, not even at a corner.\nThen H2 and H6 are shaded cells, since column 8 needs two shaded cells, and only these are left.\nThen C3 is a shaded cell, since row 3 needs two shaded cells, and only these are left.\nThen E6 and G6 are white cells, since row 6 already has its two shaded cells.\nThen G2 is a white cell, since shaded cells never touch, not even at a corner.\nNow a rule is broken at G1, G2, G3, G4, G5, G6, G7, G8, G9, G10 and G11: Column 7 already has its two shaded cells.\nThat is not possible, so I9 must be a white cell.",
      set: [[96,2]] },
    // 56
    { hint: "The gap of 1 in row 9 can not use these cells.",
      set: [[98,2]] },
    // 57
    { hint: "The gap of 1 in column 11 only fits with these cells shaded.",
      set: [[32,1]] },
    // 58
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[31,2]] },
    // 59
    { hint: "The gap of 1 in column 11 can not use these cells.",
      set: [[120,2]] },
    // 60
    { hint: "The gap of 6 in row 3 only fits with these cells shaded.",
      set: [[25,1]] },
    // 61
    { hint: "Row 3 already has its two shaded cells.",
      set: [[24,2]] },
    // 62
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[37,2]] },
    // 63
    { hint: "Row 4 needs two shaded cells, and only these are left.",
      set: [[41,1]] },
    // 64
    { hint: "The gap of 3 in column 5 can not use these cells.",
      set: [[81,2]] },
    // 65
    { hint: "The gap of 1 in row 8 can not use these cells.",
      set: [[79,2]] },
    // 66
    { hint: "Suppose D10 is a shaded cell.\nThen D1, D7, D8, D9 and D11 are white cells, since column 4 already has its two shaded cells.\nThen C9, C10, E9, E10 and C11 are white cells, since shaded cells never touch, not even at a corner.\nThen E1 and E5 are shaded cells, since the gap of 3 in column 5 only fits with these cells shaded.\nThen E6 is a white cell, since the gap of 3 in column 5 can not use these cells.\nThen F2 is a white cell, since shaded cells never touch, not even at a corner.\nThen H8 is a shaded cell, since the gap of 1 in row 8 only fits with these cells shaded.\nThen H9 is a white cell, since shaded cells never touch, not even at a corner.\nNow a rule is broken.\nThat is not possible, so D10 must be a white cell.",
      set: [[102,2]] },
    // 67
    { hint: "Suppose D8 is a shaded cell.\nThen D1, D7, D9 and D11 are white cells, since column 4 already has its two shaded cells.\nThen C7, C9 and E9 are white cells, since shaded cells never touch, not even at a corner.\nThen F8 is a shaded cell, since the gap of 1 in row 8 only fits with these cells shaded.\nThen H8 and J8 are white cells, since the gap of 1 in row 8 can not use these cells.\nThen J11 is a white cell, since the gap of 2 in column 10 can not use these cells.\nThen H9 and J9 are shaded cells, since the gap of 1 in row 9 only fits with these cells shaded.\nThen A9 and B9 are white cells, since the gap of 1 in row 9 can not use these cells.\nThen H10 and J10 are white cells, since shaded cells never touch, not even at a corner.\nThen J6 is a shaded cell, since the gap of 2 in column 10 only fits with these cells shaded.\nThen J7 is a white cell, since the gap of 2 in column 10 can not use these cells.\nThen A7 and B7 are shaded cells, since row 7 needs two shaded cells, and only these are left.\nThen I6 and K5 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at A6, B6, A7 and B7: Shaded cells never touch, not even at a corner.\nThat is not possible, so D8 must be a white cell.",
      set: [[80,2]] },
    // 68
    { hint: "The gap of 1 in row 8 only fits with these cells shaded.",
      set: [[84,1]] },
    // 69
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[95,2]] },
    // 70
    { hint: "The gap of 1 in row 9 can not use these cells.",
      set: [[97,2]] },
    // 71
    { hint: "The gap of 2 in column 10 can not use these cells.",
      set: [[64,2]] },
    // 72
    { hint: "Suppose I11 is a shaded cell.\nThen I2 and I6 are white cells, since column 9 already has its two shaded cells.\nThen H10, H11, J10 and J11 are white cells, since shaded cells never touch, not even at a corner.\nThen J7 and J8 are shaded cells, since column 10 needs two shaded cells, and only these are left.\nThen F8 is a white cell, since row 8 already has its two shaded cells.\nNow a rule is broken at I7, J7, I8 and J8: Shaded cells never touch, not even at a corner.\nThat is not possible, so I11 must be a white cell.",
      set: [[118,2]] },
    // 73
    { hint: "Suppose G2 is a shaded cell.\nThen G6 is a white cell, since column 7 already has its two shaded cells.\nThen F2 and H2 are white cells, since shaded cells never touch, not even at a corner.\nThen I2 is a shaded cell, since row 2 needs two shaded cells, and only these are left.\nThen I6 is a white cell, since column 9 already has its two shaded cells.\nThen E6 and H6 are shaded cells, since row 6 needs two shaded cells, and only these are left.\nThen E5 and D7 are white cells, since shaded cells never touch, not even at a corner.\nThen H10 and H11 are white cells, since column 8 already has its two shaded cells.\nThen E10 is a shaded cell, since the gap of 3 in column 5 only fits with these cells shaded.\nThen E1 and E9 are white cells, since the gap of 3 in column 5 can not use these cells.\nThen D9, F10, D11 and F11 are white cells, since shaded cells never touch, not even at a corner.\nThen D1 is a shaded cell, since column 4 needs two shaded cells, and only these are left.\nNow a rule is broken at F1, F2, F3, F4, F5, F6, F7, F8, F9, F10 and F11: Column 6 already has its two shaded cells.\nThat is not possible, so G2 must be a white cell.",
      set: [[17,2]] },
    // 74
    { hint: "Column 7 needs two shaded cells, and only these are left.",
      set: [[61,1]] },
    // 75
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[62,2]] },
    // 76
    { hint: "Suppose F2 is a white cell.\nThen H2 and I2 are shaded cells, since row 2 needs two shaded cells, and only these are left.\nNow a rule is broken at H1, I1, H2 and I2: Shaded cells never touch, not even at a corner.\nThat is not possible, so F2 must be a shaded cell.",
      set: [[16,1]] },
    // 77
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[4,2]] },
    // 78
    { hint: "Suppose F10 is a shaded cell.\nThen F8 and F11 are white cells, since column 6 already has its two shaded cells.\nThen J8 is a shaded cell, since row 8 needs two shaded cells, and only these are left.\nThen J7, E9 and E10 are white cells, since shaded cells never touch, not even at a corner.\nThen E5 and E6 are shaded cells, since column 5 needs two shaded cells, and only these are left.\nThen I6 is a white cell, since row 6 already has its two shaded cells.\nNow a rule is broken at D5, E5, D6 and E6: Shaded cells never touch, not even at a corner.\nThat is not possible, so F10 must be a white cell.",
      set: [[104,2]] },
    // 79
    { hint: "Suppose D9 is a shaded cell.\nThen D1, D7 and D11 are white cells, since column 4 already has its two shaded cells.\nThen C9, E9, C10 and E10 are white cells, since shaded cells never touch, not even at a corner.\nThen E5 and E6 are shaded cells, since column 5 needs two shaded cells, and only these are left.\nThen I6 is a white cell, since row 6 already has its two shaded cells.\nThen H10 and J10 are shaded cells, since row 10 needs two shaded cells, and only these are left.\nNow a rule is broken at D5, E5, D6 and E6: Shaded cells never touch, not even at a corner.\nThat is not possible, so D9 must be a white cell.",
      set: [[91,2]] },
    // 80
    { hint: "The gap of 1 in row 9 only fits with these cells shaded.",
      set: [[90,1]] },
    // 81
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[89,2]] },
    // 82
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[101,2]] },
    // 83
    { hint: "Suppose J7 is a white cell.\nThen J8 and J11 are shaded cells, since the gap of 2 in column 10 only fits with these cells shaded.\nThen J10 is a white cell, since the gap of 2 in column 10 can not use these cells.\nThen F8 is a white cell, since row 8 already has its two shaded cells.\nThen E10 and H10 are shaded cells, since row 10 needs two shaded cells, and only these are left.\nThen E9, D11, F11 and H11 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at F1, F2, F3, F4, F5, F6, F7, F8, F9, F10 and F11: Column 6 already has its two shaded cells.\nThat is not possible, so J7 must be a shaded cell.",
      set: [[75,1]] },
    // 84
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[63,2]] },
    // 85
    { hint: "Column 9 needs two shaded cells, and only these are left.",
      set: [[19,1]] },
    // 86
    { hint: "Row 2 already has its two shaded cells.",
      set: [[18,2]] },
    // 87
    { hint: "Row 6 needs two shaded cells, and only these are left.",
      set: [[59,1]] },
    // 88
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[48,2]] },
    // 89
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[69,2]] },
    // 90
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[86,2]] },
    // 91
    { hint: "Row 8 needs two shaded cells, and only these are left.",
      set: [[82,1]] },
    // 92
    { hint: "Column 6 already has its two shaded cells.",
      set: [[115,2]] },
    // 93
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[92,2]] },
    // 94
    { hint: "Column 5 needs two shaded cells, and only these are left.",
      set: [[103,1]] },
    // 95
    { hint: "Row 9 needs two shaded cells, and only these are left.",
      set: [[88,1]] },
    // 96
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[113,2]] },
    // 97
    { hint: "Column 4 needs two shaded cells, and only these are left.",
      set: [[3,1]] },
    // 98
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[2,2]] },
    // 99
    { hint: "The gap of 3 in column 1 only fits with these cells shaded.",
      set: [[44,1]] },
    // 100
    { hint: "Column 1 already has its two shaded cells.",
      set: [[0,2],[66,2],[110,2]] },
    // 101
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[45,2]] },
    // 102
    { hint: "The gap of 3 in column 2 only fits with these cells shaded.",
      set: [[67,1],[111,1]] },
    // 103
    { hint: "Column 2 already has its two shaded cells.",
      set: [[1,2]] },
    // 104
    { hint: "Row 1 needs two shaded cells, and only these are left.",
      set: [[10,1]] },
    // 105
    { hint: "Column 11 already has its two shaded cells.",
      set: [[54,2]] },
    // 106
    { hint: "Row 5 needs two shaded cells, and only these are left.",
      set: [[46,1]] },
    // 107
    { hint: "Column 3 already has its two shaded cells.",
      set: [[68,2],[112,2]] },
    // 108
    { hint: "The gap of 2 in column 10 only fits with these cells shaded.",
      set: [[108,1]] },
    // 109
    { hint: "Column 10 already has its two shaded cells.",
      set: [[119,2]] },
    // 110
    { hint: "Row 10 already has its two shaded cells.",
      set: [[106,2]] },
    // 111
    { hint: "Column 8 needs two shaded cells, and only these are left.",
      set: [[117,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
