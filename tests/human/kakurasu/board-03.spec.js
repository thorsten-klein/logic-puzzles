// Kakurasu, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kakurasu', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoia2FrdXJhc3UiLCJkIjp7Im4iOjcsInIiOiIxOSw3LDIwLDIsOCwxNywxNiIsImMiOiI4LDIzLDEzLDQsMTUsMTEsMTUifX0',
  steps: [
    // 1
    { hint: "Shading the marked cells would push row 4 past 2.",
      set: [[23,2],[24,2],[25,2],[26,2],[27,2]] },
    // 2
    { hint: "Row 4 can only reach 2 with the marked cells shaded.",
      set: [[22,1]] },
    // 3
    { hint: "Shading the marked cells would push row 4 past 2.",
      set: [[21,2]] },
    // 4
    { hint: "Column 2 can only reach 23 with the marked cells shaded.",
      set: [[36,1],[43,1]] },
    // 5
    { hint: "Shading the marked cells would push column 4 past 4.",
      set: [[31,2],[38,2],[45,2]] },
    // 6
    { hint: "Column 4 can only reach 4 with the marked cells shaded.",
      set: [[17,1]] },
    // 7
    { hint: "Shading the marked cells would push column 4 past 4.",
      set: [[10,2]] },
    // 8
    { hint: "Column 4 can only reach 4 with the marked cells shaded.",
      set: [[3,1]] },
    // 9
    { hint: "Suppose C2 is a shaded cell.\nThen E2, F2 and G2 are empty cells, since shading the marked cells would push row 2 past 7.\nNow a rule is broken at A2, B2, C2, D2, E2, F2 and G2: Row 2 can only reach 7 with the marked cells shaded. So C2 is an empty cell.",
      set: [[9,2]] },
    // 10
    { hint: "Suppose C6 is an empty cell.\nThen E6, F6 and G6 are shaded cells, since row 6 can only reach 17 with the marked cells shaded.\nNow a rule is broken at A6, B6, C6, D6, E6, F6 and G6: Row 6 can only reach 17 with the marked cells shaded. So C6 is a shaded cell.",
      set: [[37,1]] },
    // 11
    { hint: "Suppose C3 is a shaded cell.\nThen C5 and C7 are empty cells, since shading the marked cells would push column 3 past 13.\nNow a rule is broken at C1, C2, C3, C4, C5, C6 and C7: Column 3 can only reach 13 with the marked cells shaded. So C3 is an empty cell.",
      set: [[16,2]] },
    // 12
    { hint: "Row 3 can only reach 20 with the marked cells shaded.",
      set: [[19,1],[20,1]] },
    // 13
    { hint: "Shading the marked cells would push row 3 past 20.",
      set: [[18,2]] },
    // 14
    { hint: "Row 3 can only reach 20 with the marked cells shaded.",
      set: [[14,1],[15,1]] },
    // 15
    { hint: "Shading the marked cells would push column 1 past 8.",
      set: [[35,2],[42,2]] },
    // 16
    { hint: "Row 6 can only reach 17 with the marked cells shaded.",
      set: [[41,1]] },
    // 17
    { hint: "Shading the marked cells would push row 6 past 17.",
      set: [[40,2]] },
    // 18
    { hint: "Row 6 can only reach 17 with the marked cells shaded.",
      set: [[39,1]] },
    // 19
    { hint: "Column 1 can only reach 8 with the marked cells shaded.",
      set: [[28,1]] },
    // 20
    { hint: "Shading the marked cells would push column 1 past 8.",
      set: [[0,2],[7,2]] },
    // 21
    { hint: "Shading the marked cells would push column 2 past 23.",
      set: [[29,2]] },
    // 22
    { hint: "Column 2 can only reach 23 with the marked cells shaded.",
      set: [[1,1],[8,1]] },
    // 23
    { hint: "Shading the marked cells would push row 2 past 7.",
      set: [[12,2],[13,2]] },
    // 24
    { hint: "Row 2 can only reach 7 with the marked cells shaded.",
      set: [[11,1]] },
    // 25
    { hint: "Column 3 can only reach 13 with the marked cells shaded.",
      set: [[44,1]] },
    // 26
    { hint: "Shading the marked cells would push column 3 past 13.",
      set: [[2,2],[30,2]] },
    // 27
    { hint: "Row 1 can only reach 19 with the marked cells shaded.",
      set: [[5,1],[6,1]] },
    // 28
    { hint: "Shading the marked cells would push row 1 past 19.",
      set: [[4,2]] },
    // 29
    { hint: "Column 5 can only reach 15 with the marked cells shaded.",
      set: [[46,1]] },
    // 30
    { hint: "Shading the marked cells would push row 7 past 16.",
      set: [[48,2]] },
    // 31
    { hint: "Row 7 can only reach 16 with the marked cells shaded.",
      set: [[47,1]] },
    // 32
    { hint: "Shading the marked cells would push column 5 past 15.",
      set: [[32,2]] },
    // 33
    { hint: "Row 5 can only reach 8 with the marked cells shaded.",
      set: [[34,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
