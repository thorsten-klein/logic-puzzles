// Battleships, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('battleships', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiYmF0dGxlc2hpcHMiLCJkIjp7Im4iOjgsInIiOiIwLDMsMiwxLDIsNCwwLDIiLCJjIjoiMiwyLDIsMiwxLDEsMiwyIiwiZyI6IjAwMDAwMDAwMDIwMDAwMDAwMDAwMDAwMjEwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMjAwMDAwMDAwMDAwMTAwMDAifX0',
  steps: [
    // 1
    { hint: "Row 1 has no ship cells. The rest is water.",
      set: [[0,2],[1,2],[2,2],[3,2],[4,2],[5,2],[6,2],[7,2]] },
    // 2
    { hint: "Row 4 has 1 ship cell. The rest is water.",
      set: [[25,2],[26,2],[27,2],[28,2],[29,2],[30,2],[31,2]] },
    // 3
    { hint: "Row 7 has no ship cells. The rest is water.",
      set: [[48,2],[49,2],[50,2],[51,2],[52,2],[53,2],[54,2],[55,2]] },
    // 4
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[17,2]] },
    // 5
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[33,2]] },
    // 6
    { hint: "Column 2 has 2 ship cells. They must fill the open cells.",
      set: [[41,1],[57,1]] },
    // 7
    { hint: "Row 8 has 2 ship cells. The rest is water.",
      set: [[56,2],[58,2],[60,2],[61,2],[62,2],[63,2]] },
    // 8
    { hint: "Column 8 has 2 ship cells. They must fill the open cells.",
      set: [[15,1],[39,1]] },
    // 9
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[22,2]] },
    // 10
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[32,2]] },
    // 11
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[34,2]] },
    // 12
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[46,2]] },
    // 13
    { hint: "Column 7 has 2 ship cells. They must fill the open cells.",
      set: [[14,1],[38,1]] },
    // 14
    { hint: "Row 5 has 2 ship cells. The rest is water.",
      set: [[35,2],[36,2],[37,2]] },
    // 15
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[21,2]] },
    // 16
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[45,2]] },
    // 17
    { hint: "Column 6 has 1 ship cell. They must fill the open cells.",
      set: [[13,1]] },
    // 18
    { hint: "Row 2 has 3 ship cells. The rest is water.",
      set: [[8,2],[10,2],[11,2],[12,2]] },
    // 19
    { hint: "Column 3 has 2 ship cells. They must fill the open cells.",
      set: [[18,1],[42,1]] },
    // 20
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[20,2]] },
    // 21
    { hint: "Column 5 has 1 ship cell. They must fill the open cells.",
      set: [[44,1]] },
    // 22
    { hint: "Suppose A6 is a ship part.\nThen D6 is a water cell, since row 6 has 4 ship cells. The rest is water.\nNow there are too many ships of 3 cells. So A6 is a water cell.",
      set: [[40,2]] },
    // 23
    { hint: "Row 6 has 4 ship cells. They must fill the open cells.",
      set: [[43,1]] },
    // 24
    { hint: "Column 1 has 2 ship cells. They must fill the open cells.",
      set: [[16,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
