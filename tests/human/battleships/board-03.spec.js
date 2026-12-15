// Battleships, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('battleships', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiYmF0dGxlc2hpcHMiLCJkIjp7Im4iOjgsInIiOiIxLDEsMSwxLDEsNiwxLDIiLCJjIjoiMywxLDMsMCwxLDEsMSw0IiwiZyI6IjAwMDAwMDAwMDAwMDAwMDAwMTAwMDAwMDAwMDAwMDAwMDAxMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "Row 3 has 1 ship cell. The rest is water.",
      set: [[16,2],[18,2],[19,2],[20,2],[21,2],[22,2],[23,2]] },
    // 2
    { hint: "Row 5 has 1 ship cell. The rest is water.",
      set: [[32,2],[33,2],[35,2],[36,2],[37,2],[38,2],[39,2]] },
    // 3
    { hint: "Column 2 has 1 ship cell. The rest is water.",
      set: [[1,2],[9,2],[25,2],[41,2],[49,2],[57,2]] },
    // 4
    { hint: "Column 4 has no ship cells. The rest is water.",
      set: [[3,2],[11,2],[27,2],[43,2],[51,2],[59,2]] },
    // 5
    { hint: "Row 6 has 6 ship cells. They must fill the open cells.",
      set: [[40,1],[42,1],[44,1],[45,1],[46,1],[47,1]] },
    // 6
    { hint: "Column 5 has 1 ship cell. The rest is water.",
      set: [[4,2],[12,2],[28,2],[52,2],[60,2]] },
    // 7
    { hint: "Column 6 has 1 ship cell. The rest is water.",
      set: [[5,2],[13,2],[29,2],[53,2],[61,2]] },
    // 8
    { hint: "Column 7 has 1 ship cell. The rest is water.",
      set: [[6,2],[14,2],[30,2],[54,2],[62,2]] },
    // 9
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[8,2]] },
    // 10
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[10,2]] },
    // 11
    { hint: "Row 2 has 1 ship cell. They must fill the open cells.",
      set: [[15,1]] },
    // 12
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[24,2]] },
    // 13
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[26,2]] },
    // 14
    { hint: "Row 4 has 1 ship cell. They must fill the open cells.",
      set: [[31,1]] },
    // 15
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[55,2]] },
    // 16
    { hint: "Suppose H1 is a water cell.\nThen H8 is a ship part, since column 8 has 4 ship cells. They must fill the open cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H1 must be a ship part.",
      set: [[7,1]] },
    // 17
    { hint: "Row 1 has 1 ship cell. The rest is water.",
      set: [[0,2],[2,2]] },
    // 18
    { hint: "Column 1 has 3 ship cells. They must fill the open cells.",
      set: [[48,1],[56,1]] },
    // 19
    { hint: "Row 7 has 1 ship cell. The rest is water.",
      set: [[50,2]] },
    // 20
    { hint: "Column 3 has 3 ship cells. They must fill the open cells.",
      set: [[58,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
