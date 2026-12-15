// Kakurasu, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kakurasu', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoia2FrdXJhc3UiLCJkIjp7Im4iOjUsInIiOiI0LDMsNSw1LDUiLCJjIjoiMCwzLDUsMSw5In19',
  steps: [
    // 1
    { hint: "Shading the marked cells would push row 1 past 4.",
      set: [[4,2]] },
    // 2
    { hint: "Shading the marked cells would push row 2 past 3.",
      set: [[8,2],[9,2]] },
    // 3
    { hint: "Shading the marked cells would push column 1 past 0.",
      set: [[0,2],[5,2],[10,2],[15,2],[20,2]] },
    // 4
    { hint: "Row 2 can only reach 3 with the marked cells shaded.",
      set: [[7,1]] },
    // 5
    { hint: "Shading the marked cells would push row 2 past 3.",
      set: [[6,2]] },
    // 6
    { hint: "Shading the marked cells would push column 2 past 3.",
      set: [[16,2],[21,2]] },
    // 7
    { hint: "Column 2 can only reach 3 with the marked cells shaded.",
      set: [[11,1]] },
    // 8
    { hint: "Shading the marked cells would push row 3 past 5.",
      set: [[13,2],[14,2]] },
    // 9
    { hint: "Row 3 can only reach 5 with the marked cells shaded.",
      set: [[12,1]] },
    // 10
    { hint: "Shading the marked cells would push column 2 past 3.",
      set: [[1,2]] },
    // 11
    { hint: "Row 1 can only reach 4 with the marked cells shaded.",
      set: [[3,1]] },
    // 12
    { hint: "Shading the marked cells would push row 1 past 4.",
      set: [[2,2]] },
    // 13
    { hint: "Shading the marked cells would push column 3 past 5.",
      set: [[17,2],[22,2]] },
    // 14
    { hint: "Row 4 can only reach 5 with the marked cells shaded.",
      set: [[19,1]] },
    // 15
    { hint: "Shading the marked cells would push row 4 past 5.",
      set: [[18,2]] },
    // 16
    { hint: "Row 5 can only reach 5 with the marked cells shaded.",
      set: [[24,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
