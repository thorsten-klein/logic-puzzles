// Kakurasu, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kakurasu', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoia2FrdXJhc3UiLCJkIjp7Im4iOjgsInIiOiIyOCwyNCwxOSwxOCwxMywyNSwzNSwyNCIsImMiOiI5LDExLDI1LDI3LDI1LDM1LDIwLDIxIn19',
  steps: [
    // 1
    { hint: "Row 7 can only reach 35 with the marked cells shaded.",
      set: [[49,1],[50,1],[51,1],[52,1],[53,1],[54,1],[55,1]] },
    // 2
    { hint: "Shading the marked cells would push row 7 past 35.",
      set: [[48,2]] },
    // 3
    { hint: "Shading the marked cells would push column 2 past 11.",
      set: [[33,2],[41,2],[57,2]] },
    // 4
    { hint: "Column 6 can only reach 35 with the marked cells shaded.",
      set: [[13,1],[21,1],[29,1],[37,1],[45,1],[61,1]] },
    // 5
    { hint: "Shading the marked cells would push row 5 past 13.",
      set: [[39,2]] },
    // 6
    { hint: "Shading the marked cells would push column 6 past 35.",
      set: [[5,2]] },
    // 7
    { hint: "Row 1 can only reach 28 with the marked cells shaded.",
      set: [[2,1],[3,1],[4,1],[6,1],[7,1]] },
    // 8
    { hint: "Shading the marked cells would push row 1 past 28.",
      set: [[1,2]] },
    // 9
    { hint: "Row 1 can only reach 28 with the marked cells shaded.",
      set: [[0,1]] },
    // 10
    { hint: "Suppose B2 is a shaded cell.\nThen B3 and B4 are empty cells, since shading the marked cells would push column 2 past 11.\nNow a rule is broken at B1, B2, B3, B4, B5, B6, B7 and B8: Column 2 can only reach 11 with the marked cells shaded. So B2 is an empty cell.",
      set: [[9,2]] },
    // 11
    { hint: "Column 2 can only reach 11 with the marked cells shaded.",
      set: [[25,1]] },
    // 12
    { hint: "Shading the marked cells would push column 2 past 11.",
      set: [[17,2]] },
    // 13
    { hint: "Suppose H2 is an empty cell.\nThen C2, D2, E2 and G2 are shaded cells, since row 2 can only reach 24 with the marked cells shaded.\nNow a rule is broken at A2, B2, C2, D2, E2, F2, G2 and H2: Row 2 can only reach 24 with the marked cells shaded. So H2 is a shaded cell.",
      set: [[15,1]] },
    // 14
    { hint: "Suppose H4 is a shaded cell.\nThen C4, D4, E4 and G4 are empty cells, since shading the marked cells would push row 4 past 18.\nNow a rule is broken at A4, B4, C4, D4, E4, F4, G4 and H4: Row 4 can only reach 18 with the marked cells shaded. So H4 is an empty cell.",
      set: [[31,2]] },
    // 15
    { hint: "Column 8 can only reach 21 with the marked cells shaded.",
      set: [[63,1]] },
    // 16
    { hint: "Shading the marked cells would push column 8 past 21.",
      set: [[47,2]] },
    // 17
    { hint: "Row 6 can only reach 25 with the marked cells shaded.",
      set: [[42,1],[43,1],[44,1],[46,1]] },
    // 18
    { hint: "Shading the marked cells would push row 6 past 25.",
      set: [[40,2]] },
    // 19
    { hint: "Shading the marked cells would push column 7 past 20.",
      set: [[62,2]] },
    // 20
    { hint: "Row 8 can only reach 24 with the marked cells shaded.",
      set: [[59,1],[60,1]] },
    // 21
    { hint: "Shading the marked cells would push row 8 past 24.",
      set: [[58,2]] },
    // 22
    { hint: "Row 8 can only reach 24 with the marked cells shaded.",
      set: [[56,1]] },
    // 23
    { hint: "Shading the marked cells would push column 1 past 9.",
      set: [[8,2],[16,2],[24,2],[32,2]] },
    // 24
    { hint: "Column 3 can only reach 25 with the marked cells shaded.",
      set: [[26,1],[34,1]] },
    // 25
    { hint: "Shading the marked cells would push row 5 past 13.",
      set: [[36,2],[38,2]] },
    // 26
    { hint: "Row 5 can only reach 13 with the marked cells shaded.",
      set: [[35,1]] },
    // 27
    { hint: "Shading the marked cells would push column 3 past 25.",
      set: [[18,2]] },
    // 28
    { hint: "Column 3 can only reach 25 with the marked cells shaded.",
      set: [[10,1]] },
    // 29
    { hint: "Shading the marked cells would push column 4 past 27.",
      set: [[11,2],[19,2],[27,2]] },
    // 30
    { hint: "Row 2 can only reach 24 with the marked cells shaded.",
      set: [[14,1]] },
    // 31
    { hint: "Shading the marked cells would push row 2 past 24.",
      set: [[12,2]] },
    // 32
    { hint: "Row 3 can only reach 19 with the marked cells shaded.",
      set: [[23,1]] },
    // 33
    { hint: "Shading the marked cells would push row 3 past 19.",
      set: [[22,2]] },
    // 34
    { hint: "Row 3 can only reach 19 with the marked cells shaded.",
      set: [[20,1]] },
    // 35
    { hint: "Row 4 can only reach 18 with the marked cells shaded.",
      set: [[30,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
