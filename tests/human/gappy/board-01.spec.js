// Gappy, board 01 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('gappy', 1, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoiZ2FwcHkiLCJkIjp7Im4iOjksImMiOiItMSwtMSw2LC0xLC0xLC0xLC0xLDEsLTEsLTEsLTEsNCw0LC0xLC0xLDQsLTEsLTEifX0',
  steps: [
    // 1
    { hint: "The gap of 6 in column 3 can not use these cells.",
      set: [[20,2],[29,2],[38,2],[47,2],[56,2]] },
    // 2
    { hint: "The gap of 4 in row 3 can not use these cells.",
      set: [[22,2],[25,2]] },
    // 3
    { hint: "The gap of 1 in column 8 can not use these cells.",
      set: [[7,2]] },
    // 4
    { hint: "The gap of 4 in row 4 can not use these cells.",
      set: [[31,2],[34,2]] },
    // 5
    { hint: "The gap of 1 in column 8 can not use these cells.",
      set: [[16,2]] },
    // 6
    { hint: "The gap of 4 in row 7 can not use these cells.",
      set: [[58,2],[61,2]] },
    // 7
    { hint: "The gap of 1 in column 8 only fits with these cells shaded.",
      set: [[52,1],[70,1]] },
    // 8
    { hint: "Column 8 already has its two shaded cells.",
      set: [[43,2],[79,2]] },
    // 9
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[42,2],[51,2]] },
    // 10
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[44,2],[53,2]] },
    // 11
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[60,2]] },
    // 12
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[62,2]] },
    // 13
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[69,2]] },
    // 14
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[71,2]] },
    // 15
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[78,2]] },
    // 16
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[80,2]] },
    // 17
    { hint: "The gap of 4 in row 7 only fits with these cells shaded.",
      set: [[54,1],[59,1]] },
    // 18
    { hint: "Row 7 already has its two shaded cells.",
      set: [[55,2],[57,2]] },
    // 19
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[45,2],[46,2]] },
    // 20
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[49,2],[50,2]] },
    // 21
    { hint: "Row 6 needs two shaded cells, and only these are left.",
      set: [[48,1]] },
    // 22
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[39,2]] },
    // 23
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[40,2]] },
    // 24
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[63,2],[64,2]] },
    // 25
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[67,2],[68,2]] },
    // 26
    { hint: "Suppose B1 is a shaded cell.\nThen C1, B2 and C2 are white cells, since shaded cells never touch, not even at a corner.\nNow the gap of 6 does not fit into column 3. So B1 is a white cell.",
      set: [[1,2]] },
    // 27
    { hint: "Suppose D1 is a shaded cell.\nThen C1, C2 and D2 are white cells, since shaded cells never touch, not even at a corner.\nNow the gap of 6 does not fit into column 3. So D1 is a white cell.",
      set: [[3,2]] },
    // 28
    { hint: "Suppose F1 is a shaded cell.\nThen E1, E2 and F2 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at E1, E2, E3, E4, E5, E6, E7, E8 and E9: Column 5 needs two shaded cells, and only these are left. So F1 is a white cell.",
      set: [[5,2]] },
    // 29
    { hint: "Suppose B2 is a shaded cell.\nThen C1 and C2 are white cells, since shaded cells never touch, not even at a corner.\nNow the gap of 6 does not fit into column 3. So B2 is a white cell.",
      set: [[10,2]] },
    // 30
    { hint: "Suppose D2 is a shaded cell.\nThen C1 and C2 are white cells, since shaded cells never touch, not even at a corner.\nNow the gap of 6 does not fit into column 3. So D2 is a white cell.",
      set: [[12,2]] },
    // 31
    { hint: "Suppose F2 is a shaded cell.\nThen E1 and E2 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at E1, E2, E3, E4, E5, E6, E7, E8 and E9: Column 5 needs two shaded cells, and only these are left. So F2 is a white cell.",
      set: [[14,2]] },
    // 32
    { hint: "Suppose A4 is a shaded cell.\nThen B4, A5 and B5 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at A5, B5, C5, D5, E5, F5, G5, H5 and I5: Row 5 needs two shaded cells, and only these are left. So A4 is a white cell.",
      set: [[27,2]] },
    // 33
    { hint: "The gap of 4 in row 4 can not use these cells.",
      set: [[32,2]] },
    // 34
    { hint: "Suppose B4 is a shaded cell.\nThen A5 and B5 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at A5, B5, C5, D5, E5, F5, G5, H5 and I5: Row 5 needs two shaded cells, and only these are left. So B4 is a white cell.",
      set: [[28,2]] },
    // 35
    { hint: "The gap of 4 in row 4 only fits with these cells shaded.",
      set: [[30,1],[35,1]] },
    // 36
    { hint: "Column 4 already has its two shaded cells.",
      set: [[21,2],[66,2],[75,2]] },
    // 37
    { hint: "Row 4 already has its two shaded cells.",
      set: [[33,2]] },
    // 38
    { hint: "Row 8 needs two shaded cells, and only these are left.",
      set: [[65,1]] },
    // 39
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[26,2]] },
    // 40
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[73,2],[74,2]] },
    // 41
    { hint: "Column 2 needs two shaded cells, and only these are left.",
      set: [[19,1],[37,1]] },
    // 42
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[9,2],[18,2]] },
    // 43
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[11,2]] },
    // 44
    { hint: "Column 3 needs two shaded cells, and only these are left.",
      set: [[2,1]] },
    // 45
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[36,2]] },
    // 46
    { hint: "Row 5 needs two shaded cells, and only these are left.",
      set: [[41,1]] },
    // 47
    { hint: "Column 6 already has its two shaded cells.",
      set: [[23,2],[77,2]] },
    // 48
    { hint: "Row 3 needs two shaded cells, and only these are left.",
      set: [[24,1]] },
    // 49
    { hint: "Row 9 needs two shaded cells, and only these are left.",
      set: [[72,1],[76,1]] },
    // 50
    { hint: "Column 1 already has its two shaded cells.",
      set: [[0,2]] },
    // 51
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[15,2]] },
    // 52
    { hint: "Column 7 needs two shaded cells, and only these are left.",
      set: [[6,1]] },
    // 53
    { hint: "Row 1 already has its two shaded cells.",
      set: [[4,2],[8,2]] },
    // 54
    { hint: "Column 5 needs two shaded cells, and only these are left.",
      set: [[13,1]] },
    // 55
    { hint: "Column 9 needs two shaded cells, and only these are left.",
      set: [[17,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
