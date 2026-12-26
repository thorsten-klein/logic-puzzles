// Kakurasu, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kakurasu', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoia2FrdXJhc3UiLCJkIjp7Im4iOjUsInIiOiI0LDgsMCw5LDMiLCJjIjoiNCwwLDExLDEsNiJ9fQ',
  steps: [
    // 1
    { hint: "Shading the marked cells would push row 1 past 4.",
      set: [[4,2]] },
    // 2
    { hint: "Shading the marked cells would push row 3 past 0.",
      set: [[10,2],[11,2],[12,2],[13,2],[14,2]] },
    // 3
    { hint: "Shading the marked cells would push row 5 past 3.",
      set: [[23,2],[24,2]] },
    // 4
    { hint: "Shading the marked cells would push column 1 past 4.",
      set: [[20,2]] },
    // 5
    { hint: "Row 5 can only reach 3 with the marked cells shaded.",
      set: [[22,1]] },
    // 6
    { hint: "Shading the marked cells would push row 5 past 3.",
      set: [[21,2]] },
    // 7
    { hint: "Column 1 can only reach 4 with the marked cells shaded.",
      set: [[15,1]] },
    // 8
    { hint: "Shading the marked cells would push column 1 past 4.",
      set: [[0,2],[5,2]] },
    // 9
    { hint: "Shading the marked cells would push column 2 past 0.",
      set: [[1,2],[6,2],[16,2]] },
    // 10
    { hint: "Row 1 can only reach 4 with the marked cells shaded.",
      set: [[3,1]] },
    // 11
    { hint: "Shading the marked cells would push row 1 past 4.",
      set: [[2,2]] },
    // 12
    { hint: "Row 2 can only reach 8 with the marked cells shaded.",
      set: [[9,1]] },
    // 13
    { hint: "Shading the marked cells would push row 2 past 8.",
      set: [[8,2]] },
    // 14
    { hint: "Row 2 can only reach 8 with the marked cells shaded.",
      set: [[7,1]] },
    // 15
    { hint: "Row 4 can only reach 9 with the marked cells shaded.",
      set: [[19,1]] },
    // 16
    { hint: "Shading the marked cells would push row 4 past 9.",
      set: [[18,2]] },
    // 17
    { hint: "Row 4 can only reach 9 with the marked cells shaded.",
      set: [[17,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
