// Battleships, board 02 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('battleships', 2, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiYmF0dGxlc2hpcHMiLCJkIjp7Im4iOjcsInIiOiIzLDEsNCwxLDAsNCwxIiwiYyI6IjMsMSwxLDMsMiwxLDMiLCJnIjoiMDAwMDAwMDAwMDAwMDAwMTEwMTAwMDAwMDAwMDAwMDAwMDAwMDAwMTAwMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Row 5 has no ship cells. The rest is water.",
      set: [[28,2],[29,2],[30,2],[31,2],[32,2],[33,2],[34,2]] },
    // 2
    { hint: "Column 2 has 1 ship cell. The rest is water.",
      set: [[1,2],[8,2],[22,2],[36,2],[43,2]] },
    // 3
    { hint: "Column 3 has 1 ship cell. The rest is water.",
      set: [[2,2],[9,2],[23,2],[37,2],[44,2]] },
    // 4
    { hint: "Column 5 has 2 ship cells. The rest is water.",
      set: [[4,2],[11,2],[25,2],[46,2]] },
    // 5
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[7,2]] },
    // 6
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[10,2]] },
    // 7
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[12,2]] },
    // 8
    { hint: "Row 2 has 1 ship cell. They must fill the open cells.",
      set: [[13,1]] },
    // 9
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[5,2]] },
    // 10
    { hint: "Row 1 has 3 ship cells. They must fill the open cells.",
      set: [[0,1],[3,1],[6,1]] },
    // 11
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[19,2]] },
    // 12
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[21,2]] },
    // 13
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[24,2]] },
    // 14
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[26,2]] },
    // 15
    { hint: "Row 4 has 1 ship cell. They must fill the open cells.",
      set: [[27,1]] },
    // 16
    { hint: "Column 7 has 3 ship cells. The rest is water.",
      set: [[20,2],[41,2],[48,2]] },
    // 17
    { hint: "Row 6 has 4 ship cells. They must fill the open cells.",
      set: [[35,1],[38,1],[40,1]] },
    // 18
    { hint: "Column 6 has 1 ship cell. The rest is water.",
      set: [[47,2]] },
    // 19
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[45,2]] },
    // 20
    { hint: "Row 7 has 1 ship cell. They must fill the open cells.",
      set: [[42,1]] },
    // 21
    { hint: "Column 1 has 3 ship cells. The rest is water.",
      set: [[14,2]] },
    // 22
    { hint: "Row 3 has 4 ship cells. They must fill the open cells.",
      set: [[17,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
