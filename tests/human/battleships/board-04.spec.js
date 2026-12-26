// Battleships, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('battleships', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoiYmF0dGxlc2hpcHMiLCJkIjp7Im4iOjksInIiOiI0LDEsMiwwLDQsMSw0LDAsNCIsImMiOiI0LDAsNCw1LDIsMSw0LDAsMCIsImciOiIyMDAwMDAyMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMTAwMDAwMDAwMDAwMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "Row 4 has no ship cells. The rest is water.",
      set: [[27,2],[28,2],[29,2],[30,2],[31,2],[32,2],[33,2],[34,2],[35,2]] },
    // 2
    { hint: "Row 8 has no ship cells. The rest is water.",
      set: [[63,2],[64,2],[65,2],[66,2],[67,2],[68,2],[69,2],[70,2],[71,2]] },
    // 3
    { hint: "Column 2 has no ship cells. The rest is water.",
      set: [[1,2],[10,2],[19,2],[37,2],[46,2],[55,2],[73,2]] },
    // 4
    { hint: "Column 8 has no ship cells. The rest is water.",
      set: [[7,2],[16,2],[25,2],[43,2],[52,2],[61,2],[79,2]] },
    // 5
    { hint: "Column 9 has no ship cells. The rest is water.",
      set: [[8,2],[17,2],[26,2],[44,2],[53,2],[62,2],[80,2]] },
    // 6
    { hint: "Row 1 has 4 ship cells. They must fill the open cells.",
      set: [[2,1],[3,1],[4,1],[5,1]] },
    // 7
    { hint: "Column 5 has 2 ship cells. The rest is water.",
      set: [[13,2],[22,2],[40,2],[49,2],[76,2]] },
    // 8
    { hint: "Column 6 has 1 ship cell. The rest is water.",
      set: [[14,2],[23,2],[41,2],[50,2],[59,2],[77,2]] },
    // 9
    { hint: "Row 5 has 4 ship cells. They must fill the open cells.",
      set: [[36,1],[38,1],[39,1],[42,1]] },
    // 10
    { hint: "Row 9 has 4 ship cells. They must fill the open cells.",
      set: [[72,1],[74,1],[75,1],[78,1]] },
    // 11
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[12,2]] },
    // 12
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[11,2]] },
    // 13
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[15,2]] },
    // 14
    { hint: "Row 2 has 1 ship cell. They must fill the open cells.",
      set: [[9,1]] },
    // 15
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[48,2]] },
    // 16
    { hint: "Column 4 has 5 ship cells. They must fill the open cells.",
      set: [[21,1],[57,1]] },
    // 17
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[47,2]] },
    // 18
    { hint: "Suppose C3 is a ship part.\nThen C7 is a water cell, since column 3 has 4 ship cells. The rest is water.\nNow there are too many ships of 2 cells. So C3 is a water cell.",
      set: [[20,2]] },
    // 19
    { hint: "Column 3 has 4 ship cells. They must fill the open cells.",
      set: [[56,1]] },
    // 20
    { hint: "Suppose A3 is a water cell.\nThen G3 is a ship part, since row 3 has 2 ship cells. They must fill the open cells.\nNow there are too many ships of 1 cell. So A3 is a ship part.",
      set: [[18,1]] },
    // 21
    { hint: "Row 3 has 2 ship cells. The rest is water.",
      set: [[24,2]] },
    // 22
    { hint: "Column 1 has 4 ship cells. The rest is water.",
      set: [[45,2],[54,2]] },
    // 23
    { hint: "Row 6 has 1 ship cell. They must fill the open cells.",
      set: [[51,1]] },
    // 24
    { hint: "Row 7 has 4 ship cells. They must fill the open cells.",
      set: [[60,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
