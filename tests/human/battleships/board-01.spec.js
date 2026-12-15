// Battleships, board 01 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('battleships', 1, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiYmF0dGxlc2hpcHMiLCJkIjp7Im4iOjYsInIiOiIwLDMsMCwyLDIsMyIsImMiOiIzLDAsMiwxLDQsMCIsImciOiIwMDAwMDAwMDAwMDAwMDAwMDAwMDIwMDAwMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "Row 1 has no ship cells. The rest is water.",
      set: [[0,2],[1,2],[2,2],[3,2],[4,2],[5,2]] },
    // 2
    { hint: "Row 3 has no ship cells. The rest is water.",
      set: [[12,2],[13,2],[14,2],[15,2],[16,2],[17,2]] },
    // 3
    { hint: "Column 2 has no ship cells. The rest is water.",
      set: [[7,2],[19,2],[25,2],[31,2]] },
    // 4
    { hint: "Column 5 has 4 ship cells. They must fill the open cells.",
      set: [[10,1],[22,1],[28,1],[34,1]] },
    // 5
    { hint: "Column 6 has no ship cells. The rest is water.",
      set: [[11,2],[23,2],[29,2],[35,2]] },
    // 6
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[21,2]] },
    // 7
    { hint: "Row 4 has 2 ship cells. They must fill the open cells.",
      set: [[18,1]] },
    // 8
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[27,2]] },
    // 9
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[33,2]] },
    // 10
    { hint: "Row 6 has 3 ship cells. They must fill the open cells.",
      set: [[30,1],[32,1]] },
    // 11
    { hint: "Column 4 has 1 ship cell. They must fill the open cells.",
      set: [[9,1]] },
    // 12
    { hint: "Suppose A2 is a water cell.\nThen C2 is a ship part, since row 2 has 3 ship cells. They must fill the open cells.\nThen A5 is a ship part, since column 1 has 3 ship cells. They must fill the open cells.\nThen C5 is a water cell, since column 3 has 2 ship cells. The rest is water.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a ship part.",
      set: [[6,1]] },
    // 13
    { hint: "Row 2 has 3 ship cells. The rest is water.",
      set: [[8,2]] },
    // 14
    { hint: "Column 1 has 3 ship cells. The rest is water.",
      set: [[24,2]] },
    // 15
    { hint: "Row 5 has 2 ship cells. They must fill the open cells.",
      set: [[26,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
