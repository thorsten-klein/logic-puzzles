// Battleships, board 01 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('battleships', 1, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiYmF0dGxlc2hpcHMiLCJkIjp7Im4iOjYsInIiOiI0LDAsMiwyLDEsMSIsImMiOiIyLDEsMSwzLDEsMiIsImciOiIwMjAwMDAwMDAwMDAwMjAyMDAwMjAwMDAwMjAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "Row 2 has no ship cells. The rest is water.",
      set: [[6,2],[7,2],[8,2],[9,2],[10,2],[11,2]] },
    // 2
    { hint: "Column 2 has 1 ship cell. They must fill the open cells.",
      set: [[31,1]] },
    // 3
    { hint: "Row 6 has 1 ship cell. The rest is water.",
      set: [[30,2],[32,2],[33,2],[34,2],[35,2]] },
    // 4
    { hint: "Column 4 has 3 ship cells. They must fill the open cells.",
      set: [[3,1],[21,1],[27,1]] },
    // 5
    { hint: "Row 5 has 1 ship cell. The rest is water.",
      set: [[24,2],[26,2],[28,2],[29,2]] },
    // 6
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[14,2]] },
    // 7
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[16,2]] },
    // 8
    { hint: "Row 3 has 2 ship cells. They must fill the open cells.",
      set: [[12,1],[17,1]] },
    // 9
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[22,2]] },
    // 10
    { hint: "Column 5 has 1 ship cell. They must fill the open cells.",
      set: [[4,1]] },
    // 11
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[20,2]] },
    // 12
    { hint: "Column 3 has 1 ship cell. They must fill the open cells.",
      set: [[2,1]] },
    // 13
    { hint: "Suppose F1 is a ship part.\nNow there is a ship of 4 cells, longer than any in the fleet. So F1 is a water cell.",
      set: [[5,2]] },
    // 14
    { hint: "Row 1 has 4 ship cells. They must fill the open cells.",
      set: [[0,1]] },
    // 15
    { hint: "Column 1 has 2 ship cells. The rest is water.",
      set: [[18,2]] },
    // 16
    { hint: "Row 4 has 2 ship cells. They must fill the open cells.",
      set: [[23,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
