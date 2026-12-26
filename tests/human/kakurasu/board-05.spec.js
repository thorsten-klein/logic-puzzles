// Kakurasu, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kakurasu', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoia2FrdXJhc3UiLCJkIjp7Im4iOjksInIiOiIyNiwzNiwxLDE0LDExLDIsMTMsOSwzOSIsImMiOiIxMywyOCwxNiwxNSwxOCwyNCwxMSwyMCwxMCJ9fQ',
  steps: [
    // 1
    { hint: "Shading the marked cells would push row 3 past 1.",
      set: [[19,2],[20,2],[21,2],[22,2],[23,2],[24,2],[25,2],[26,2]] },
    // 2
    { hint: "Row 3 can only reach 1 with the marked cells shaded.",
      set: [[18,1]] },
    // 3
    { hint: "Shading the marked cells would push row 6 past 2.",
      set: [[47,2],[48,2],[49,2],[50,2],[51,2],[52,2],[53,2]] },
    // 4
    { hint: "Row 6 can only reach 2 with the marked cells shaded.",
      set: [[46,1]] },
    // 5
    { hint: "Shading the marked cells would push row 6 past 2.",
      set: [[45,2]] },
    // 6
    { hint: "Row 9 can only reach 39 with the marked cells shaded.",
      set: [[78,1],[79,1],[80,1]] },
    // 7
    { hint: "Shading the marked cells would push column 7 past 11.",
      set: [[33,2],[42,2],[60,2],[69,2]] },
    // 8
    { hint: "Column 7 can only reach 11 with the marked cells shaded.",
      set: [[15,1]] },
    // 9
    { hint: "Shading the marked cells would push column 7 past 11.",
      set: [[6,2]] },
    // 10
    { hint: "Shading the marked cells would push column 9 past 10.",
      set: [[17,2],[35,2],[44,2],[62,2],[71,2]] },
    // 11
    { hint: "Row 2 can only reach 36 with the marked cells shaded.",
      set: [[9,1],[10,1],[11,1],[12,1],[13,1],[14,1],[16,1]] },
    // 12
    { hint: "Shading the marked cells would push column 1 past 13.",
      set: [[72,2]] },
    // 13
    { hint: "Row 9 can only reach 39 with the marked cells shaded.",
      set: [[77,1]] },
    // 14
    { hint: "Column 9 can only reach 10 with the marked cells shaded.",
      set: [[8,1]] },
    // 15
    { hint: "Suppose A4 is a shaded cell.\nThen A5, A7 and A8 are empty cells, since shading the marked cells would push column 1 past 13.\nNow a rule is broken at A1, A2, A3, A4, A5, A6, A7, A8 and A9: Column 1 can only reach 13 with the marked cells shaded. So A4 is an empty cell.",
      set: [[27,2]] },
    // 16
    { hint: "Suppose A5 is a shaded cell.\nThen A7 and A8 are empty cells, since shading the marked cells would push column 1 past 13.\nNow a rule is broken at A1, A2, A3, A4, A5, A6, A7, A8 and A9: Column 1 can only reach 13 with the marked cells shaded. So A5 is an empty cell.",
      set: [[36,2]] },
    // 17
    { hint: "Suppose H7 is a shaded cell.\nThen H4, H5 and H8 are empty cells, since shading the marked cells would push column 8 past 20.\nNow a rule is broken at H1, H2, H3, H4, H5, H6, H7, H8 and H9: Column 8 can only reach 20 with the marked cells shaded. So H7 is an empty cell.",
      set: [[61,2]] },
    // 18
    { hint: "Suppose D9 is an empty cell.\nThen B9, C9 and E9 are shaded cells, since row 9 can only reach 39 with the marked cells shaded.\nNow a rule is broken at A9, B9, C9, D9, E9, F9, G9, H9 and I9: Row 9 can only reach 39 with the marked cells shaded. So D9 is a shaded cell.",
      set: [[75,1]] },
    // 19
    { hint: "Shading the marked cells would push column 4 past 15.",
      set: [[39,2],[57,2],[66,2]] },
    // 20
    { hint: "Row 7 can only reach 13 with the marked cells shaded.",
      set: [[58,1],[59,1]] },
    // 21
    { hint: "Shading the marked cells would push row 7 past 13.",
      set: [[56,2]] },
    // 22
    { hint: "Row 7 can only reach 13 with the marked cells shaded.",
      set: [[55,1]] },
    // 23
    { hint: "Shading the marked cells would push row 7 past 13.",
      set: [[54,2]] },
    // 24
    { hint: "Column 1 can only reach 13 with the marked cells shaded.",
      set: [[63,1]] },
    // 25
    { hint: "Shading the marked cells would push column 1 past 13.",
      set: [[0,2]] },
    // 26
    { hint: "Column 4 can only reach 15 with the marked cells shaded.",
      set: [[30,1]] },
    // 27
    { hint: "Shading the marked cells would push column 4 past 15.",
      set: [[3,2]] },
    // 28
    { hint: "Row 1 can only reach 26 with the marked cells shaded.",
      set: [[7,1]] },
    // 29
    { hint: "Shading the marked cells would push column 6 past 24.",
      set: [[68,2]] },
    // 30
    { hint: "Column 6 can only reach 24 with the marked cells shaded.",
      set: [[41,1]] },
    // 31
    { hint: "Shading the marked cells would push row 5 past 11.",
      set: [[43,2]] },
    // 32
    { hint: "Shading the marked cells would push column 6 past 24.",
      set: [[32,2]] },
    // 33
    { hint: "Column 6 can only reach 24 with the marked cells shaded.",
      set: [[5,1]] },
    // 34
    { hint: "Shading the marked cells would push row 1 past 26.",
      set: [[4,2]] },
    // 35
    { hint: "Row 1 can only reach 26 with the marked cells shaded.",
      set: [[2,1]] },
    // 36
    { hint: "Shading the marked cells would push row 1 past 26.",
      set: [[1,2]] },
    // 37
    { hint: "Column 8 can only reach 20 with the marked cells shaded.",
      set: [[70,1]] },
    // 38
    { hint: "Shading the marked cells would push row 8 past 9.",
      set: [[64,2],[65,2],[67,2]] },
    // 39
    { hint: "Column 2 can only reach 28 with the marked cells shaded.",
      set: [[73,1]] },
    // 40
    { hint: "Shading the marked cells would push row 9 past 39.",
      set: [[76,2]] },
    // 41
    { hint: "Row 9 can only reach 39 with the marked cells shaded.",
      set: [[74,1]] },
    // 42
    { hint: "Shading the marked cells would push column 2 past 28.",
      set: [[37,2]] },
    // 43
    { hint: "Row 5 can only reach 11 with the marked cells shaded.",
      set: [[40,1]] },
    // 44
    { hint: "Shading the marked cells would push row 5 past 11.",
      set: [[38,2]] },
    // 45
    { hint: "Column 2 can only reach 28 with the marked cells shaded.",
      set: [[28,1]] },
    // 46
    { hint: "Column 3 can only reach 16 with the marked cells shaded.",
      set: [[29,1]] },
    // 47
    { hint: "Shading the marked cells would push row 4 past 14.",
      set: [[34,2]] },
    // 48
    { hint: "Row 4 can only reach 14 with the marked cells shaded.",
      set: [[31,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
