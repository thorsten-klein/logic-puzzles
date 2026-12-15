// Kakurasu, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kakurasu', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoia2FrdXJhc3UiLCJkIjp7Im4iOjQsInIiOiIwLDUsMyw3IiwiYyI6IjMsNSw2LDQifX0',
  steps: [
    // 1
    { hint: "Shading the marked cells would push row 1 past 0.",
      set: [[0,2],[1,2],[2,2],[3,2]] },
    // 2
    { hint: "Shading the marked cells would push row 3 past 3.",
      set: [[11,2]] },
    // 3
    { hint: "Row 4 can only reach 7 with the marked cells shaded.",
      set: [[15,1]] },
    // 4
    { hint: "Shading the marked cells would push column 1 past 3.",
      set: [[12,2]] },
    // 5
    { hint: "Row 4 can only reach 7 with the marked cells shaded.",
      set: [[14,1]] },
    // 6
    { hint: "Shading the marked cells would push row 4 past 7.",
      set: [[13,2]] },
    // 7
    { hint: "Column 1 can only reach 3 with the marked cells shaded.",
      set: [[8,1]] },
    // 8
    { hint: "Shading the marked cells would push row 3 past 3.",
      set: [[10,2]] },
    // 9
    { hint: "Row 3 can only reach 3 with the marked cells shaded.",
      set: [[9,1]] },
    // 10
    { hint: "Shading the marked cells would push column 1 past 3.",
      set: [[4,2]] },
    // 11
    { hint: "Column 2 can only reach 5 with the marked cells shaded.",
      set: [[5,1]] },
    // 12
    { hint: "Shading the marked cells would push row 2 past 5.",
      set: [[7,2]] },
    // 13
    { hint: "Row 2 can only reach 5 with the marked cells shaded.",
      set: [[6,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
