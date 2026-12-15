// Kakurasu, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kakurasu', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoia2FrdXJhc3UiLCJkIjp7Im4iOjcsInIiOiI2LDcsMTMsOSw2LDExLDI4IiwiYyI6IjE1LDEzLDEwLDIwLDI1LDgsOSJ9fQ',
  steps: [
    // 1
    { hint: "Shading the marked cells would push row 1 past 6.",
      set: [[6,2]] },
    // 2
    { hint: "Shading the marked cells would push row 5 past 6.",
      set: [[34,2]] },
    // 3
    { hint: "Row 7 can only reach 28 with the marked cells shaded.",
      set: [[42,1],[43,1],[44,1],[45,1],[46,1],[47,1],[48,1]] },
    // 4
    { hint: "Shading the marked cells would push column 3 past 10.",
      set: [[23,2],[30,2],[37,2]] },
    // 5
    { hint: "Column 5 can only reach 25 with the marked cells shaded.",
      set: [[25,1],[32,1],[39,1]] },
    // 6
    { hint: "Shading the marked cells would push row 4 past 9.",
      set: [[26,2],[27,2]] },
    // 7
    { hint: "Row 4 can only reach 9 with the marked cells shaded.",
      set: [[24,1]] },
    // 8
    { hint: "Shading the marked cells would push row 4 past 9.",
      set: [[21,2],[22,2]] },
    // 9
    { hint: "Shading the marked cells would push row 5 past 6.",
      set: [[29,2],[31,2],[33,2]] },
    // 10
    { hint: "Row 5 can only reach 6 with the marked cells shaded.",
      set: [[28,1]] },
    // 11
    { hint: "Shading the marked cells would push row 6 past 11.",
      set: [[41,2]] },
    // 12
    { hint: "Shading the marked cells would push column 1 past 15.",
      set: [[35,2]] },
    // 13
    { hint: "Column 4 can only reach 20 with the marked cells shaded.",
      set: [[38,1]] },
    // 14
    { hint: "Shading the marked cells would push row 6 past 11.",
      set: [[40,2]] },
    // 15
    { hint: "Row 6 can only reach 11 with the marked cells shaded.",
      set: [[36,1]] },
    // 16
    { hint: "Shading the marked cells would push column 2 past 13.",
      set: [[1,2],[8,2],[15,2]] },
    // 17
    { hint: "Shading the marked cells would push column 6 past 8.",
      set: [[12,2],[19,2]] },
    // 18
    { hint: "Column 6 can only reach 8 with the marked cells shaded.",
      set: [[5,1]] },
    // 19
    { hint: "Shading the marked cells would push row 1 past 6.",
      set: [[0,2],[2,2],[3,2],[4,2]] },
    // 20
    { hint: "Column 1 can only reach 15 with the marked cells shaded.",
      set: [[14,1]] },
    // 21
    { hint: "Shading the marked cells would push column 1 past 15.",
      set: [[7,2]] },
    // 22
    { hint: "Column 3 can only reach 10 with the marked cells shaded.",
      set: [[16,1]] },
    // 23
    { hint: "Shading the marked cells would push column 3 past 10.",
      set: [[9,2]] },
    // 24
    { hint: "Column 4 can only reach 20 with the marked cells shaded.",
      set: [[17,1]] },
    // 25
    { hint: "Shading the marked cells would push row 3 past 13.",
      set: [[20,2]] },
    // 26
    { hint: "Row 3 can only reach 13 with the marked cells shaded.",
      set: [[18,1]] },
    // 27
    { hint: "Shading the marked cells would push column 4 past 20.",
      set: [[10,2]] },
    // 28
    { hint: "Row 2 can only reach 7 with the marked cells shaded.",
      set: [[13,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
