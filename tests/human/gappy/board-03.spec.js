// Gappy, board 03 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('gappy', 3, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoiZ2FwcHkiLCJkIjp7Im4iOjEwLCJjIjoiMiw3LC0xLC0xLC0xLC0xLC0xLDEsLTEsLTEsLTEsLTEsMyw3LC0xLC0xLDIsLTEsLTEsMiJ9fQ',
  steps: [
    // 1
    { hint: "The gap of 7 in column 2 can not use these cells.",
      set: [[21,2],[31,2],[41,2],[51,2],[61,2],[71,2]] },
    // 2
    { hint: "The gap of 7 in row 4 only fits with these cells shaded.",
      set: [[30,1],[38,1]] },
    // 3
    { hint: "Row 4 already has its two shaded cells.",
      set: [[32,2],[33,2],[34,2],[35,2],[36,2],[37,2],[39,2]] },
    // 4
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[20,2]] },
    // 5
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[27,2],[28,2]] },
    // 6
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[29,2]] },
    // 7
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[40,2]] },
    // 8
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[47,2],[48,2]] },
    // 9
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[49,2]] },
    // 10
    { hint: "The gap of 2 in column 1 can not use these cells.",
      set: [[10,2],[50,2],[70,2],[80,2],[90,2]] },
    // 11
    { hint: "The gap of 1 in column 8 can not use these cells.",
      set: [[7,2],[17,2]] },
    // 12
    { hint: "The gap of 3 in row 3 only fits with these cells shaded.",
      set: [[22,1],[26,1]] },
    // 13
    { hint: "Row 3 already has its two shaded cells.",
      set: [[23,2],[24,2],[25,2]] },
    // 14
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[11,2],[12,2]] },
    // 15
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[13,2]] },
    // 16
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[15,2],[16,2]] },
    // 17
    { hint: "The gap of 7 in column 2 only fits with these cells shaded.",
      set: [[1,1],[81,1]] },
    // 18
    { hint: "Column 2 already has its two shaded cells.",
      set: [[91,2]] },
    // 19
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[0,2]] },
    // 20
    { hint: "Column 1 needs two shaded cells, and only these are left.",
      set: [[60,1]] },
    // 21
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[2,2]] },
    // 22
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[72,2],[82,2]] },
    // 23
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[92,2]] },
    // 24
    { hint: "The gap of 2 in row 7 only fits with these cells shaded.",
      set: [[63,1]] },
    // 25
    { hint: "Row 7 already has its two shaded cells.",
      set: [[62,2],[64,2],[65,2],[66,2],[67,2],[68,2],[69,2]] },
    // 26
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[52,2],[53,2]] },
    // 27
    { hint: "Column 3 needs two shaded cells, and only these are left.",
      set: [[42,1]] },
    // 28
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[43,2]] },
    // 29
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[54,2]] },
    // 30
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[73,2]] },
    // 31
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[74,2]] },
    // 32
    { hint: "The gap of 1 in column 8 only fits with these cells shaded.",
      set: [[77,1]] },
    // 33
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[76,2]] },
    // 34
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[78,2]] },
    // 35
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[86,2],[87,2]] },
    // 36
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[88,2]] },
    // 37
    { hint: "Suppose I1 is a shaded cell.\nThen J1, I2 and J2 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at A2, B2, C2, D2, E2, F2, G2, H2, I2 and J2: Row 2 needs two shaded cells, and only these are left. So I1 is a white cell.",
      set: [[8,2]] },
    // 38
    { hint: "Suppose J1 is a shaded cell.\nThen I2 and J2 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at A2, B2, C2, D2, E2, F2, G2, H2, I2 and J2: Row 2 needs two shaded cells, and only these are left. So J1 is a white cell.",
      set: [[9,2]] },
    // 39
    { hint: "Suppose E2 is a white cell.\nThen I2 and J2 are shaded cells, since row 2 needs two shaded cells, and only these are left.\nNow a rule is broken at I2 and J2: Shaded cells never touch, not even at a corner. So E2 is a shaded cell.",
      set: [[14,1]] },
    // 40
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[3,2],[4,2]] },
    // 41
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[5,2]] },
    // 42
    { hint: "Row 1 needs two shaded cells, and only these are left.",
      set: [[6,1]] },
    // 43
    { hint: "Column 7 already has its two shaded cells.",
      set: [[46,2],[56,2],[96,2]] },
    // 44
    { hint: "The gap of 2 in row 10 can not use these cells.",
      set: [[93,2],[99,2]] },
    // 45
    { hint: "Column 4 needs two shaded cells, and only these are left.",
      set: [[83,1]] },
    // 46
    { hint: "Row 9 already has its two shaded cells.",
      set: [[84,2],[85,2],[89,2]] },
    // 47
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[94,2]] },
    // 48
    { hint: "Column 5 needs two shaded cells, and only these are left.",
      set: [[44,1]] },
    // 49
    { hint: "Row 5 already has its two shaded cells.",
      set: [[45,2]] },
    // 50
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[55,2]] },
    // 51
    { hint: "Column 6 needs two shaded cells, and only these are left.",
      set: [[75,1],[95,1]] },
    // 52
    { hint: "Row 8 already has its two shaded cells.",
      set: [[79,2]] },
    // 53
    { hint: "Column 10 needs two shaded cells, and only these are left.",
      set: [[19,1],[59,1]] },
    // 54
    { hint: "Row 2 already has its two shaded cells.",
      set: [[18,2]] },
    // 55
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[58,2]] },
    // 56
    { hint: "Column 9 needs two shaded cells, and only these are left.",
      set: [[98,1]] },
    // 57
    { hint: "Row 6 needs two shaded cells, and only these are left.",
      set: [[57,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
