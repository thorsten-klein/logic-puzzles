// Gappy, board 05 (size 11), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('gappy', 5, {
  size: 11,
  id: 'eyJ2IjoxLCJnIjoiZ2FwcHkiLCJkIjp7Im4iOjExLCJjIjoiNiw2LC0xLC0xLDMsNSwxLC0xLDEsLTEsLTEsLTEsNSwtMSwtMSwtMSwtMSw1LC0xLC0xLC0xLDUifX0',
  steps: [
    // 1
    { hint: "The gap of 6 in column 1 can not use these cells.",
      set: [[44,2],[55,2],[66,2]] },
    // 2
    { hint: "The gap of 6 in column 2 can not use these cells.",
      set: [[45,2],[56,2],[67,2]] },
    // 3
    { hint: "The gap of 5 in column 6 can not use these cells.",
      set: [[60,2]] },
    // 4
    { hint: "The gap of 5 in row 2 can not use these cells.",
      set: [[16,2]] },
    // 5
    { hint: "The gap of 5 in column 6 can not use these cells.",
      set: [[82,2]] },
    // 6
    { hint: "The gap of 5 in row 7 can not use these cells.",
      set: [[71,2],[72,2],[73,2]] },
    // 7
    { hint: "The gap of 5 in column 6 can not use these cells.",
      set: [[5,2]] },
    // 8
    { hint: "The gap of 5 in row 11 can not use these cells.",
      set: [[115,2]] },
    // 9
    { hint: "The gap of 5 in column 6 can not use these cells.",
      set: [[49,2]] },
    // 10
    { hint: "Suppose G3 is a shaded cell.\nThen F3, F4 and G4 are white cells, since shaded cells never touch, not even at a corner.\nNow the gap of 5 does not fit into column 6. So G3 is a white cell.",
      set: [[28,2]] },
    // 11
    { hint: "The gap of 1 in column 7 can not use these cells.",
      set: [[6,2],[50,2]] },
    // 12
    { hint: "Suppose G4 is a shaded cell.\nThen F3 and F4 are white cells, since shaded cells never touch, not even at a corner.\nNow the gap of 5 does not fit into column 6. So G4 is a white cell.",
      set: [[39,2]] },
    // 13
    { hint: "The gap of 1 in column 7 can not use these cells.",
      set: [[17,2]] },
    // 14
    { hint: "The gap of 5 in row 2 can not use these cells.",
      set: [[11,2]] },
    // 15
    { hint: "The gap of 6 in column 1 can not use these cells.",
      set: [[88,2]] },
    // 16
    { hint: "Suppose H8 is a shaded cell.\nThen G8, G9 and H9 are white cells, since shaded cells never touch, not even at a corner.\nNow the gap of 1 does not fit into column 7. So H8 is a white cell.",
      set: [[84,2]] },
    // 17
    { hint: "Suppose G9 is a shaded cell.\nThen F9, F10 and G10 are white cells, since shaded cells never touch, not even at a corner.\nNow the gap of 5 does not fit into column 6. So G9 is a white cell.",
      set: [[94,2]] },
    // 18
    { hint: "The gap of 1 in column 7 only fits with these cells shaded.",
      set: [[83,1]] },
    // 19
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[93,2]] },
    // 20
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[95,2]] },
    // 21
    { hint: "The gap of 5 in column 6 only fits with these cells shaded.",
      set: [[38,1],[104,1]] },
    // 22
    { hint: "Column 6 already has its two shaded cells.",
      set: [[27,2]] },
    // 23
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[26,2],[37,2]] },
    // 24
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[48,2]] },
    // 25
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[92,2],[103,2]] },
    // 26
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[105,2]] },
    // 27
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[114,2]] },
    // 28
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[116,2]] },
    // 29
    { hint: "Column 7 needs two shaded cells, and only these are left.",
      set: [[61,1]] },
    // 30
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[51,2],[62,2]] },
    // 31
    { hint: "The gap of 3 in column 5 only fits with these cells shaded.",
      set: [[15,1],[59,1]] },
    // 32
    { hint: "Column 5 already has its two shaded cells.",
      set: [[4,2],[70,2],[81,2]] },
    // 33
    { hint: "Row 6 already has its two shaded cells.",
      set: [[57,2],[58,2],[63,2],[64,2],[65,2]] },
    // 34
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[3,2],[14,2]] },
    // 35
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[25,2]] },
    // 36
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[47,2]] },
    // 37
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[69,2]] },
    // 38
    { hint: "The gap of 5 in row 2 only fits with these cells shaded.",
      set: [[21,1]] },
    // 39
    { hint: "Row 2 already has its two shaded cells.",
      set: [[12,2],[13,2],[18,2],[19,2],[20,2]] },
    // 40
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[9,2],[10,2]] },
    // 41
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[31,2],[32,2]] },
    // 42
    { hint: "The gap of 6 in column 2 can not use these cells.",
      set: [[89,2]] },
    // 43
    { hint: "The gap of 1 in column 9 can not use these cells.",
      set: [[41,2]] },
    // 44
    { hint: "The gap of 5 in row 7 only fits with these cells shaded.",
      set: [[68,1],[74,1]] },
    // 45
    { hint: "Row 7 already has its two shaded cells.",
      set: [[75,2],[76,2]] },
    // 46
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[78,2],[79,2]] },
    // 47
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[80,2]] },
    // 48
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[85,2]] },
    // 49
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[86,2]] },
    // 50
    { hint: "The gap of 6 in column 2 can not use these cells.",
      set: [[1,2]] },
    // 51
    { hint: "The gap of 1 in column 9 can not use these cells.",
      set: [[8,2],[30,2],[107,2],[118,2]] },
    // 52
    { hint: "The gap of 5 in row 11 can not use these cells.",
      set: [[110,2],[112,2],[120,2]] },
    // 53
    { hint: "The gap of 6 in column 1 can not use these cells.",
      set: [[33,2]] },
    // 54
    { hint: "Suppose C3 is a shaded cell.\nThen B3, B4 and C4 are white cells, since shaded cells never touch, not even at a corner.\nNow the gap of 6 does not fit into column 2. So C3 is a white cell.",
      set: [[24,2]] },
    // 55
    { hint: "Suppose H3 is a white cell.\nThen A3 and B3 are shaded cells, since row 3 needs two shaded cells, and only these are left.\nNow a rule is broken at A3 and B3: Shaded cells never touch, not even at a corner. So H3 is a shaded cell.",
      set: [[29,1]] },
    // 56
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[40,2]] },
    // 57
    { hint: "Suppose B4 is a shaded cell.\nThen A3 and B3 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at A3, B3, C3, D3, E3, F3, G3, H3, I3, J3 and K3: Row 3 needs two shaded cells, and only these are left. So B4 is a white cell.",
      set: [[34,2]] },
    // 58
    { hint: "The gap of 6 in column 2 only fits with these cells shaded.",
      set: [[23,1],[100,1]] },
    // 59
    { hint: "Column 2 already has its two shaded cells.",
      set: [[111,2]] },
    // 60
    { hint: "Row 3 already has its two shaded cells.",
      set: [[22,2]] },
    // 61
    { hint: "Row 10 already has its two shaded cells.",
      set: [[99,2],[101,2],[102,2],[106,2],[108,2],[109,2]] },
    // 62
    { hint: "Column 1 needs two shaded cells, and only these are left.",
      set: [[0,1],[77,1]] },
    // 63
    { hint: "Row 8 already has its two shaded cells.",
      set: [[87,2]] },
    // 64
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[35,2]] },
    // 65
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[90,2]] },
    // 66
    { hint: "The gap of 5 in row 11 only fits with these cells shaded.",
      set: [[113,1],[119,1]] },
    // 67
    { hint: "Row 11 already has its two shaded cells.",
      set: [[117,2]] },
    // 68
    { hint: "Column 8 needs two shaded cells, and only these are left.",
      set: [[7,1]] },
    // 69
    { hint: "Row 1 already has its two shaded cells.",
      set: [[2,2]] },
    // 70
    { hint: "Column 3 needs two shaded cells, and only these are left.",
      set: [[46,1]] },
    // 71
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[36,2]] },
    // 72
    { hint: "Column 4 needs two shaded cells, and only these are left.",
      set: [[91,1]] },
    // 73
    { hint: "Suppose J5 is a shaded cell.\nThen J4, K4 and K5 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at A4, B4, C4, D4, E4, F4, G4, H4, I4, J4 and K4: Row 4 needs two shaded cells, and only these are left. So J5 is a white cell.",
      set: [[53,2]] },
    // 74
    { hint: "Suppose K5 is a shaded cell.\nThen J4 and K4 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at A4, B4, C4, D4, E4, F4, G4, H4, I4, J4 and K4: Row 4 needs two shaded cells, and only these are left. So K5 is a white cell.",
      set: [[54,2]] },
    // 75
    { hint: "Row 5 needs two shaded cells, and only these are left.",
      set: [[52,1]] },
    // 76
    { hint: "Column 9 already has its two shaded cells.",
      set: [[96,2]] },
    // 77
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[42,2]] },
    // 78
    { hint: "Column 10 needs two shaded cells, and only these are left.",
      set: [[97,1]] },
    // 79
    { hint: "Row 4 needs two shaded cells, and only these are left.",
      set: [[43,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
