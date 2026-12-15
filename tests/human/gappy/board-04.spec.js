// Gappy, board 04 (size 11), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('gappy', 4, {
  size: 11,
  id: 'eyJ2IjoxLCJnIjoiZ2FwcHkiLCJkIjp7Im4iOjExLCJjIjoiLTEsOCwtMSwtMSwtMSwtMSwtMSwtMSwxLC0xLC0xLDYsNCwtMSw3LC0xLDYsLTEsLTEsLTEsLTEsLTEifX0',
  steps: [
    // 1
    { hint: "The gap of 8 in column 2 can not use these cells.",
      set: [[23,2],[34,2],[45,2],[56,2],[67,2],[78,2],[89,2]] },
    // 2
    { hint: "The gap of 6 in row 1 can not use these cells.",
      set: [[4,2],[5,2],[6,2]] },
    // 3
    { hint: "The gap of 7 in row 4 can not use these cells.",
      set: [[36,2],[37,2],[38,2],[39,2],[40,2],[42,2]] },
    // 4
    { hint: "The gap of 6 in row 6 can not use these cells.",
      set: [[59,2],[60,2],[61,2],[63,2]] },
    // 5
    { hint: "Suppose A11 is a shaded cell.\nThen A10, B10 and B11 are white cells, since shaded cells never touch, not even at a corner.\nThen B1 and B2 are shaded cells, since column 2 needs two shaded cells, and only these are left.\nNow a rule is broken at A1, B1, A2 and B2: Shaded cells never touch, not even at a corner.\nThat is not possible, so A11 must be a white cell.",
      set: [[110,2]] },
    // 6
    { hint: "Suppose A10 is a shaded cell.\nThen A9, B10 and B11 are white cells, since shaded cells never touch, not even at a corner.\nThen B1 and B2 are shaded cells, since column 2 needs two shaded cells, and only these are left.\nNow a rule is broken at A1, B1, A2 and B2: Shaded cells never touch, not even at a corner.\nThat is not possible, so A10 must be a white cell.",
      set: [[99,2]] },
    // 7
    { hint: "Suppose C11 is a shaded cell.\nThen B10, C10, B11, D10 and D11 are white cells, since shaded cells never touch, not even at a corner.\nThen B1 and B2 are shaded cells, since column 2 needs two shaded cells, and only these are left.\nNow a rule is broken at A1, B1, A2 and B2: Shaded cells never touch, not even at a corner.\nThat is not possible, so C11 must be a white cell.",
      set: [[112,2]] },
    // 8
    { hint: "Suppose A1 is a shaded cell.\nThen B1, A2 and B2 are white cells, since shaded cells never touch, not even at a corner.\nThen B10 and B11 are shaded cells, since column 2 needs two shaded cells, and only these are left.\nThen A9, C9 and C10 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at A10, B10, A11 and B11: Shaded cells never touch, not even at a corner.\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 9
    { hint: "The gap of 6 in row 1 can not use these cells.",
      set: [[7,2]] },
    // 10
    { hint: "Suppose A2 is a shaded cell.\nThen B1, B2 and A3 are white cells, since shaded cells never touch, not even at a corner.\nThen B10 and B11 are shaded cells, since column 2 needs two shaded cells, and only these are left.\nThen A9, C9 and C10 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at A10, B10, A11 and B11: Shaded cells never touch, not even at a corner.\nThat is not possible, so A2 must be a white cell.",
      set: [[11,2]] },
    // 11
    { hint: "Suppose C10 is a shaded cell.\nThen C9, B10, D9, D10, B11 and D11 are white cells, since shaded cells never touch, not even at a corner.\nThen B1 and B2 are shaded cells, since column 2 needs two shaded cells, and only these are left.\nNow a rule is broken at A1, B1, A2 and B2: Shaded cells never touch, not even at a corner.\nThat is not possible, so C10 must be a white cell.",
      set: [[101,2]] },
    // 12
    { hint: "Suppose C1 is a shaded cell.\nThen B1, B2, C2, D1 and D2 are white cells, since shaded cells never touch, not even at a corner.\nThen B10 and B11 are shaded cells, since column 2 needs two shaded cells, and only these are left.\nThen A9 and C9 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at A10, B10, A11 and B11: Shaded cells never touch, not even at a corner.\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 13
    { hint: "The gap of 6 in row 1 can not use these cells.",
      set: [[9,2]] },
    // 14
    { hint: "Suppose C2 is a shaded cell.\nThen B1, B2, D1, D2, C3 and D3 are white cells, since shaded cells never touch, not even at a corner.\nThen B10 and B11 are shaded cells, since column 2 needs two shaded cells, and only these are left.\nThen I1 and K1 are shaded cells, since row 1 needs two shaded cells, and only these are left.\nThen H2, I2, J2, K2, A9 and C9 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at A10, B10, A11 and B11: Shaded cells never touch, not even at a corner.\nThat is not possible, so C2 must be a white cell.",
      set: [[13,2]] },
    // 15
    { hint: "The gap of 4 in row 2 can not use these cells.",
      set: [[18,2]] },
    // 16
    { hint: "Suppose D3 is a shaded cell.\nThen D2, C3, E2, E3 and C4 are white cells, since shaded cells never touch, not even at a corner.\nThen I2 and J2 are white cells, since the gap of 4 in row 2 can not use these cells.\nThen I4 is a white cell, since the gap of 1 in column 9 can not use these cells.\nThen A4 and K4 are shaded cells, since row 4 needs two shaded cells, and only these are left.\nThen A3, J3, K3, A5, J5 and K5 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken.\nThat is not possible, so D3 must be a white cell.",
      set: [[25,2]] },
    // 17
    { hint: "Suppose J5 is a shaded cell.\nThen I4, I5, K4, K5, J6 and K6 are white cells, since shaded cells never touch, not even at a corner.\nThen A4 and C4 are shaded cells, since row 4 needs two shaded cells, and only these are left.\nThen A3, C3, A5, C5 and D5 are white cells, since shaded cells never touch, not even at a corner.\nThen I2 is a white cell, since the gap of 1 in column 9 can not use these cells.\nThen D2 is a white cell, since the gap of 4 in row 2 can not use these cells.\nNow a rule is broken.\nThat is not possible, so J5 must be a white cell.",
      set: [[53,2]] },
    // 18
    { hint: "Suppose J2 is a shaded cell.\nThen I1, I2, K1, K2, I3, J3 and K3 are white cells, since shaded cells never touch, not even at a corner.\nThen B1 and D1 are shaded cells, since row 1 needs two shaded cells, and only these are left.\nThen B2, D2 and E2 are white cells, since shaded cells never touch, not even at a corner.\nThen B10 is a shaded cell, since the gap of 8 in column 2 only fits with these cells shaded.\nThen B11 is a white cell, since the gap of 8 in column 2 can not use these cells.\nThen A9 and C9 are white cells, since shaded cells never touch, not even at a corner.\nThen I4 is a white cell, since the gap of 1 in column 9 can not use these cells.\nNow a rule is broken.\nThat is not possible, so J2 must be a white cell.",
      set: [[20,2]] },
    // 19
    { hint: "The gap of 4 in row 2 can not use these cells.",
      set: [[15,2]] },
    // 20
    { hint: "Suppose H3 is a shaded cell.\nThen G2, G3, I2, I3 and I4 are white cells, since shaded cells never touch, not even at a corner.\nThen I1 is a white cell, since the gap of 1 in column 9 can not use these cells.\nThen D1 and K1 are shaded cells, since the gap of 6 in row 1 only fits with these cells shaded.\nThen B1 is a white cell, since the gap of 6 in row 1 can not use these cells.\nThen D2 and K2 are white cells, since shaded cells never touch, not even at a corner.\nThen B2 and F2 are shaded cells, since row 2 needs two shaded cells, and only these are left.\nThen A3, C3, E3 and F3 are white cells, since shaded cells never touch, not even at a corner.\nThen B11 is a shaded cell, since the gap of 8 in column 2 only fits with these cells shaded.\nThen B10 is a white cell, since the gap of 8 in column 2 can not use these cells.\nNow a rule is broken.\nThat is not possible, so H3 must be a white cell.",
      set: [[29,2]] },
    // 21
    { hint: "Suppose D2 is a shaded cell.\nThen D1, C3 and E3 are white cells, since shaded cells never touch, not even at a corner.\nThen B1 and I1 are shaded cells, since the gap of 6 in row 1 only fits with these cells shaded.\nThen K1 is a white cell, since the gap of 6 in row 1 can not use these cells.\nThen B2 and I2 are white cells, since shaded cells never touch, not even at a corner.\nThen B10 is a shaded cell, since the gap of 8 in column 2 only fits with these cells shaded.\nThen B11 is a white cell, since the gap of 8 in column 2 can not use these cells.\nThen A9 and C9 are white cells, since shaded cells never touch, not even at a corner.\nThen I3 is a shaded cell, since the gap of 1 in column 9 only fits with these cells shaded.\nThen I4, I5, I7, I8, I9, I10 and I11 are white cells, since the gap of 1 in column 9 can not use these cells.\nThen J3 is a white cell, since shaded cells never touch, not even at a corner.\nNow a rule is broken.\nThat is not possible, so D2 must be a white cell.",
      set: [[14,2]] },
    // 22
    { hint: "The gap of 4 in row 2 can not use these cells.",
      set: [[19,2]] },
    // 23
    { hint: "The gap of 1 in column 9 can not use these cells.",
      set: [[41,2]] },
    // 24
    { hint: "The gap of 7 in row 4 only fits with these cells shaded.",
      set: [[35,1],[43,1]] },
    // 25
    { hint: "Row 4 already has its two shaded cells.",
      set: [[33,2]] },
    // 26
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[24,2]] },
    // 27
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[31,2],[32,2]] },
    // 28
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[46,2]] },
    // 29
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[47,2]] },
    // 30
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[54,2]] },
    // 31
    { hint: "Suppose A6 is a shaded cell.\nThen A5 and A7 are white cells, since shaded cells never touch, not even at a corner.\nThen H6 is a shaded cell, since the gap of 6 in row 6 only fits with these cells shaded.\nThen C6, D6, J6 and K6 are white cells, since the gap of 6 in row 6 can not use these cells.\nThen G5, H5, I5, G7, H7 and I7 are white cells, since shaded cells never touch, not even at a corner.\nThen E5 and F5 are shaded cells, since row 5 needs two shaded cells, and only these are left.\nNow a rule is broken at E4, F4, E5 and F5: Shaded cells never touch, not even at a corner.\nThat is not possible, so A6 must be a white cell.",
      set: [[55,2]] },
    // 32
    { hint: "The gap of 6 in row 6 can not use these cells.",
      set: [[62,2]] },
    // 33
    { hint: "Suppose C7 is a shaded cell.\nThen C6, C8 and C9 are white cells, since column 3 already has its two shaded cells.\nThen D6, D7 and D8 are white cells, since shaded cells never touch, not even at a corner.\nThen J6 and K6 are shaded cells, since row 6 needs two shaded cells, and only these are left.\nThen I5 is a white cell, since shaded cells never touch, not even at a corner.\nNow a rule is broken at J5, K5, J6 and K6: Shaded cells never touch, not even at a corner.\nThat is not possible, so C7 must be a white cell.",
      set: [[68,2]] },
    // 34
    { hint: "Suppose J7 is a shaded cell.\nThen J6, I7, K6, K7, I8, J8 and K8 are white cells, since shaded cells never touch, not even at a corner.\nThen C6 and D6 are shaded cells, since row 6 needs two shaded cells, and only these are left.\nNow a rule is broken at C5, D5, C6 and D6: Shaded cells never touch, not even at a corner.\nThat is not possible, so J7 must be a white cell.",
      set: [[75,2]] },
    // 35
    { hint: "Suppose D7 is a shaded cell.\nThen C6, D6, E7, C8, D8 and E8 are white cells, since shaded cells never touch, not even at a corner.\nThen C9 is a shaded cell, since column 3 needs two shaded cells, and only these are left.\nThen J6 and K6 are shaded cells, since row 6 needs two shaded cells, and only these are left.\nThen I5 is a white cell, since shaded cells never touch, not even at a corner.\nNow a rule is broken at J5, K5, J6 and K6: Shaded cells never touch, not even at a corner.\nThat is not possible, so D7 must be a white cell.",
      set: [[69,2]] },
    // 36
    { hint: "Suppose K7 is a shaded cell.\nThen K1, K2, K6, K8, K9, K10 and K11 are white cells, since column 11 already has its two shaded cells.\nThen J6 and J8 are white cells, since shaded cells never touch, not even at a corner.\nThen C6 and D6 are shaded cells, since row 6 needs two shaded cells, and only these are left.\nNow a rule is broken at C5, D5, C6 and D6: Shaded cells never touch, not even at a corner.\nThat is not possible, so K7 must be a white cell.",
      set: [[76,2]] },
    // 37
    { hint: "Suppose K6 is a shaded cell.\nThen K1, K2, K8, K9, K10 and K11 are white cells, since column 11 already has its two shaded cells.\nThen J6 is a white cell, since shaded cells never touch, not even at a corner.\nThen B1 and I1 are shaded cells, since the gap of 6 in row 1 only fits with these cells shaded.\nThen D1 is a white cell, since the gap of 6 in row 1 can not use these cells.\nThen B2 is a white cell, since shaded cells never touch, not even at a corner.\nThen F2 and G2 are shaded cells, since row 2 needs two shaded cells, and only these are left.\nNow a rule is broken at F1, G1, F2 and G2: Shaded cells never touch, not even at a corner.\nThat is not possible, so K6 must be a white cell.",
      set: [[65,2]] },
    // 38
    { hint: "The gap of 6 in row 6 only fits with these cells shaded.",
      set: [[57,1],[64,1]] },
    // 39
    { hint: "Column 3 already has its two shaded cells.",
      set: [[79,2],[90,2]] },
    // 40
    { hint: "Row 6 already has its two shaded cells.",
      set: [[58,2]] },
    // 41
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[52,2]] },
    // 42
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[74,2]] },
    // 43
    { hint: "Suppose I9 is a shaded cell.\nThen H8, I8, H9, J8, J9, H10, I10 and J10 are white cells, since shaded cells never touch, not even at a corner.\nThen J11 is a shaded cell, since column 10 needs two shaded cells, and only these are left.\nThen I11, K10 and K11 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken.\nThat is not possible, so I9 must be a white cell.",
      set: [[96,2]] },
    // 44
    { hint: "The gap of 1 in column 9 can not use these cells.",
      set: [[118,2]] },
    // 45
    { hint: "Suppose I10 is a shaded cell.\nThen H9, H10, J9, J10, H11 and J11 are white cells, since shaded cells never touch, not even at a corner.\nThen J8 is a shaded cell, since column 10 needs two shaded cells, and only these are left.\nThen I8, K8 and K9 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken.\nThat is not possible, so I10 must be a white cell.",
      set: [[107,2]] },
    // 46
    { hint: "The gap of 1 in column 9 only fits with these cells shaded.",
      set: [[8,1],[30,1]] },
    // 47
    { hint: "Column 9 already has its two shaded cells.",
      set: [[85,2]] },
    // 48
    { hint: "The gap of 6 in row 1 only fits with these cells shaded.",
      set: [[1,1]] },
    // 49
    { hint: "Row 1 already has its two shaded cells.",
      set: [[3,2],[10,2]] },
    // 50
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[12,2]] },
    // 51
    { hint: "The gap of 8 in column 2 only fits with these cells shaded.",
      set: [[100,1]] },
    // 52
    { hint: "Column 2 already has its two shaded cells.",
      set: [[111,2]] },
    // 53
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[88,2]] },
    // 54
    { hint: "The gap of 4 in row 2 only fits with these cells shaded.",
      set: [[16,1],[21,1]] },
    // 55
    { hint: "Column 11 already has its two shaded cells.",
      set: [[87,2],[98,2],[109,2],[120,2]] },
    // 56
    { hint: "Row 2 already has its two shaded cells.",
      set: [[17,2]] },
    // 57
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[26,2],[27,2]] },
    // 58
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[28,2]] },
    // 59
    { hint: "Row 3 needs two shaded cells, and only these are left.",
      set: [[22,1]] },
    // 60
    { hint: "Suppose E9 is a shaded cell.\nThen D8, E8, D9, F8, F9, D10, E10 and F10 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at D1, D2, D3, D4, D5, D6, D7, D8, D9, D10 and D11: Column 4 already has its two shaded cells.\nThat is not possible, so E9 must be a white cell.",
      set: [[92,2]] },
    // 61
    { hint: "Suppose E11 is a shaded cell.\nThen D10, E10, D11, F10 and F11 are white cells, since shaded cells never touch, not even at a corner.\nThen D8 and D9 are shaded cells, since column 4 needs two shaded cells, and only these are left.\nThen E7 and E8 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at C8, D8, C9 and D9: Shaded cells never touch, not even at a corner.\nThat is not possible, so E11 must be a white cell.",
      set: [[114,2]] },
    // 62
    { hint: "Suppose E10 is a shaded cell.\nThen D10, F10, G10, H10 and J10 are white cells, since row 10 already has its two shaded cells.\nThen D9, F9, D11 and F11 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at D1, D2, D3, D4, D5, D6, D7, D8, D9, D10 and D11: Column 4 already has its two shaded cells.\nThat is not possible, so E10 must be a white cell.",
      set: [[103,2]] },
    // 63
    { hint: "Suppose E5 is a white cell.\nThen E7 and E8 are shaded cells, since column 5 needs two shaded cells, and only these are left.\nThen F7 is a white cell, since shaded cells never touch, not even at a corner.\nNow a rule is broken at D7, E7, D8 and E8: Shaded cells never touch, not even at a corner.\nThat is not possible, so E5 must be a shaded cell.",
      set: [[48,1]] },
    // 64
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[49,2]] },
    // 65
    { hint: "Suppose D8 is a shaded cell.\nThen E7, E8 and D9 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at E1, E2, E3, E4, E5, E6, E7, E8, E9, E10 and E11: Column 5 already has its two shaded cells.\nThat is not possible, so D8 must be a white cell.",
      set: [[80,2]] },
    // 66
    { hint: "Suppose D9 is a white cell.\nThen D10 and D11 are shaded cells, since column 4 needs two shaded cells, and only these are left.\nThen F10, G10, H10 and J10 are white cells, since row 10 already has its two shaded cells.\nNow a rule is broken at C10, D10, C11 and D11: Shaded cells never touch, not even at a corner.\nThat is not possible, so D9 must be a shaded cell.",
      set: [[91,1]] },
    // 67
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[81,2]] },
    // 68
    { hint: "Column 5 needs two shaded cells, and only these are left.",
      set: [[70,1]] },
    // 69
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[71,2]] },
    // 70
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[82,2]] },
    // 71
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[102,2]] },
    // 72
    { hint: "Column 4 needs two shaded cells, and only these are left.",
      set: [[113,1]] },
    // 73
    { hint: "Suppose G10 is a shaded cell.\nThen F10, H10 and J10 are white cells, since row 10 already has its two shaded cells.\nThen F9, G9, H9, F11, G11 and H11 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at F1, F2, F3, F4, F5, F6, F7, F8, F9, F10 and F11: Column 6 already has its two shaded cells.\nThat is not possible, so G10 must be a white cell.",
      set: [[105,2]] },
    // 74
    { hint: "Suppose G8 is a shaded cell.\nThen G7, H7, H8, F9, G9 and H9 are white cells, since shaded cells never touch, not even at a corner.\nThen A7 is a shaded cell, since row 7 needs two shaded cells, and only these are left.\nThen J9 is a shaded cell, since row 9 needs two shaded cells, and only these are left.\nThen A8, J8 and J10 are white cells, since shaded cells never touch, not even at a corner.\nThen A5 is a white cell, since column 1 already has its two shaded cells.\nThen J11 is a white cell, since column 10 already has its two shaded cells.\nNow a rule is broken at A8, B8, C8, D8, E8, F8, G8, H8, I8, J8 and K8: Row 8 already has its two shaded cells.\nThat is not possible, so G8 must be a white cell.",
      set: [[83,2]] },
    // 75
    { hint: "Suppose A5 is a shaded cell.\nThen A7 and A8 are white cells, since column 1 already has its two shaded cells.\nThen G5 and H5 are white cells, since row 5 already has its two shaded cells.\nThen H8 and J8 are shaded cells, since row 8 needs two shaded cells, and only these are left.\nThen G7, H7, G9, H9 and J9 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at G1, G2, G3, G4, G5, G6, G7, G8, G9, G10 and G11: Column 7 already has its two shaded cells.\nThat is not possible, so A5 must be a white cell.",
      set: [[44,2]] },
    // 76
    { hint: "Suppose J8 is a white cell.\nThen A8 and H8 are shaded cells, since row 8 needs two shaded cells, and only these are left.\nThen A7, G7, H7, G9 and H9 are white cells, since shaded cells never touch, not even at a corner.\nThen G5 and G11 are shaded cells, since column 7 needs two shaded cells, and only these are left.\nThen H5 is a white cell, since row 5 already has its two shaded cells.\nNow a rule is broken at A7, B7, C7, D7, E7, F7, G7, H7, I7, J7 and K7: Row 7 already has its two shaded cells.\nThat is not possible, so J8 must be a shaded cell.",
      set: [[86,1]] },
    // 77
    { hint: "Column 10 already has its two shaded cells.",
      set: [[97,2],[108,2],[119,2]] },
    // 78
    { hint: "Suppose G9 is a shaded cell.\nThen F9 and H9 are white cells, since row 9 already has its two shaded cells.\nThen H8, F10 and H10 are white cells, since shaded cells never touch, not even at a corner.\nThen F11 is a shaded cell, since column 6 needs two shaded cells, and only these are left.\nThen A8 is a shaded cell, since row 8 needs two shaded cells, and only these are left.\nNow a rule is broken at A10, B10, C10, D10, E10, F10, G10, H10, I10, J10 and K10: Row 10 already has its two shaded cells.\nThat is not possible, so G9 must be a white cell.",
      set: [[94,2]] },
    // 79
    { hint: "Suppose G11 is a shaded cell.\nThen F11 and H11 are white cells, since row 11 already has its two shaded cells.\nThen F10 and H10 are white cells, since shaded cells never touch, not even at a corner.\nThen F9 is a shaded cell, since column 6 needs two shaded cells, and only these are left.\nThen H9 is a white cell, since row 9 already has its two shaded cells.\nNow a rule is broken at A10, B10, C10, D10, E10, F10, G10, H10, I10, J10 and K10: Row 10 already has its two shaded cells.\nThat is not possible, so G11 must be a white cell.",
      set: [[116,2]] },
    // 80
    { hint: "Column 7 needs two shaded cells, and only these are left.",
      set: [[50,1],[72,1]] },
    // 81
    { hint: "Row 5 already has its two shaded cells.",
      set: [[51,2]] },
    // 82
    { hint: "Row 7 already has its two shaded cells.",
      set: [[66,2],[73,2]] },
    // 83
    { hint: "Column 1 needs two shaded cells, and only these are left.",
      set: [[77,1]] },
    // 84
    { hint: "Row 8 already has its two shaded cells.",
      set: [[84,2]] },
    // 85
    { hint: "Suppose F10 is a white cell.\nThen H10 is a shaded cell, since row 10 needs two shaded cells, and only these are left.\nThen H9 and H11 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at H1, H2, H3, H4, H5, H6, H7, H8, H9, H10 and H11: Column 8 already has its two shaded cells.\nThat is not possible, so F10 must be a shaded cell.",
      set: [[104,1]] },
    // 86
    { hint: "Column 6 already has its two shaded cells.",
      set: [[93,2],[115,2]] },
    // 87
    { hint: "Row 9 needs two shaded cells, and only these are left.",
      set: [[95,1]] },
    // 88
    { hint: "Row 10 already has its two shaded cells.",
      set: [[106,2]] },
    // 89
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
