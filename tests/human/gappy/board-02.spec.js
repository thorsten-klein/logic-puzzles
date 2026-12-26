// Gappy, board 02 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('gappy', 2, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoiZ2FwcHkiLCJkIjp7Im4iOjEwLCJjIjoiLTEsLTEsLTEsLTEsLTEsMSwtMSwxLC0xLDYsLTEsOCwtMSwtMSwtMSwtMSwtMSwzLDcsLTEifX0',
  steps: [
    // 1
    { hint: "The gap of 6 in column 10 can not use these cells.",
      set: [[39,2],[49,2],[59,2],[69,2]] },
    // 2
    { hint: "The gap of 8 in row 2 only fits with these cells shaded.",
      set: [[10,1],[19,1]] },
    // 3
    { hint: "Row 2 already has its two shaded cells.",
      set: [[11,2],[12,2],[13,2],[14,2],[15,2],[16,2],[17,2],[18,2]] },
    // 4
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[0,2],[1,2]] },
    // 5
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[8,2],[9,2]] },
    // 6
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[20,2],[21,2]] },
    // 7
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[28,2],[29,2]] },
    // 8
    { hint: "The gap of 6 in column 10 only fits with these cells shaded.",
      set: [[89,1]] },
    // 9
    { hint: "Column 10 already has its two shaded cells.",
      set: [[79,2],[99,2]] },
    // 10
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[78,2],[88,2]] },
    // 11
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[98,2]] },
    // 12
    { hint: "The gap of 7 in row 9 only fits with these cells shaded.",
      set: [[81,1]] },
    // 13
    { hint: "Row 9 already has its two shaded cells.",
      set: [[80,2],[82,2],[83,2],[84,2],[85,2],[86,2],[87,2]] },
    // 14
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[70,2],[71,2]] },
    // 15
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[72,2]] },
    // 16
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[90,2],[91,2]] },
    // 17
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[92,2]] },
    // 18
    { hint: "The gap of 3 in row 8 only fits with these cells shaded.",
      set: [[73,1],[77,1]] },
    // 19
    { hint: "Row 8 already has its two shaded cells.",
      set: [[74,2],[75,2],[76,2]] },
    // 20
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[62,2],[63,2]] },
    // 21
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[64,2]] },
    // 22
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[66,2],[67,2]] },
    // 23
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[68,2]] },
    // 24
    { hint: "The gap of 1 in column 6 can not use these cells.",
      set: [[95,2]] },
    // 25
    { hint: "The gap of 1 in column 8 can not use these cells.",
      set: [[7,2],[27,2],[37,2],[47,2]] },
    // 26
    { hint: "Suppose I4 is a white cell.\nThen I5 and I6 are shaded cells, since column 9 needs two shaded cells, and only these are left.\nNow a rule is broken at I5 and I6: Shaded cells never touch, not even at a corner. So I4 is a shaded cell.",
      set: [[38,1]] },
    // 27
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[48,2]] },
    // 28
    { hint: "Column 9 needs two shaded cells, and only these are left.",
      set: [[58,1]] },
    // 29
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[57,2]] },
    // 30
    { hint: "Column 8 needs two shaded cells, and only these are left.",
      set: [[97,1]] },
    // 31
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[96,2]] },
    // 32
    { hint: "Suppose A6 is a shaded cell.\nThen B6, A7 and B7 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at A7, B7, C7, D7, E7, F7, G7, H7, I7 and J7: Row 7 needs two shaded cells, and only these are left. So A6 is a white cell.",
      set: [[50,2]] },
    // 33
    { hint: "Suppose B6 is a shaded cell.\nThen A7 and B7 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at A7, B7, C7, D7, E7, F7, G7, H7, I7 and J7: Row 7 needs two shaded cells, and only these are left. So B6 is a white cell.",
      set: [[51,2]] },
    // 34
    { hint: "Suppose F7 is a white cell.\nThen A7 and B7 are shaded cells, since row 7 needs two shaded cells, and only these are left.\nNow a rule is broken at A7 and B7: Shaded cells never touch, not even at a corner. So F7 is a shaded cell.",
      set: [[65,1]] },
    // 35
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[54,2],[55,2]] },
    // 36
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[56,2]] },
    // 37
    { hint: "The gap of 1 in column 6 only fits with these cells shaded.",
      set: [[45,1]] },
    // 38
    { hint: "Column 6 already has its two shaded cells.",
      set: [[5,2],[25,2],[35,2]] },
    // 39
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[34,2],[44,2]] },
    // 40
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[36,2],[46,2]] },
    // 41
    { hint: "Column 7 needs two shaded cells, and only these are left.",
      set: [[6,1],[26,1]] },
    // 42
    { hint: "Suppose C5 is a shaded cell.\nThen D5, C6 and D6 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at A6, B6, C6, D6, E6, F6, G6, H6, I6 and J6: Row 6 needs two shaded cells, and only these are left. So C5 is a white cell.",
      set: [[42,2]] },
    // 43
    { hint: "Suppose D5 is a shaded cell.\nThen C6 and D6 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at A6, B6, C6, D6, E6, F6, G6, H6, I6 and J6: Row 6 needs two shaded cells, and only these are left. So D5 is a white cell.",
      set: [[43,2]] },
    // 44
    { hint: "Suppose A4 is a shaded cell.\nThen B4, A5 and B5 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at A5, B5, C5, D5, E5, F5, G5, H5, I5 and J5: Row 5 needs two shaded cells, and only these are left. So A4 is a white cell.",
      set: [[30,2]] },
    // 45
    { hint: "Suppose B4 is a shaded cell.\nThen A5 and B5 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at A5, B5, C5, D5, E5, F5, G5, H5, I5 and J5: Row 5 needs two shaded cells, and only these are left. So B4 is a white cell.",
      set: [[31,2]] },
    // 46
    { hint: "Suppose C3 is a shaded cell.\nThen D3, C4 and D4 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at A4, B4, C4, D4, E4, F4, G4, H4, I4 and J4: Row 4 needs two shaded cells, and only these are left. So C3 is a white cell.",
      set: [[22,2]] },
    // 47
    { hint: "Suppose D3 is a shaded cell.\nThen C4 and D4 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at A4, B4, C4, D4, E4, F4, G4, H4, I4 and J4: Row 4 needs two shaded cells, and only these are left. So D3 is a white cell.",
      set: [[23,2]] },
    // 48
    { hint: "Row 3 needs two shaded cells, and only these are left.",
      set: [[24,1]] },
    // 49
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[33,2]] },
    // 50
    { hint: "Row 4 needs two shaded cells, and only these are left.",
      set: [[32,1]] },
    // 51
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[41,2]] },
    // 52
    { hint: "Column 2 needs two shaded cells, and only these are left.",
      set: [[61,1]] },
    // 53
    { hint: "Row 5 needs two shaded cells, and only these are left.",
      set: [[40,1]] },
    // 54
    { hint: "Column 1 already has its two shaded cells.",
      set: [[60,2]] },
    // 55
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[52,2]] },
    // 56
    { hint: "Column 3 needs two shaded cells, and only these are left.",
      set: [[2,1]] },
    // 57
    { hint: "Row 1 already has its two shaded cells.",
      set: [[3,2],[4,2]] },
    // 58
    { hint: "Column 5 needs two shaded cells, and only these are left.",
      set: [[94,1]] },
    // 59
    { hint: "Row 6 needs two shaded cells, and only these are left.",
      set: [[53,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
