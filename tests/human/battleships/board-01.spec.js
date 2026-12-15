// Battleships, board 01 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('battleships', 1, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiYmF0dGxlc2hpcHMiLCJkIjp7Im4iOjYsInIiOiIzLDAsMywwLDEsMyIsImMiOiIzLDAsMiwxLDMsMSIsImciOiIwMDIwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "Row 2 has no ship cells. The rest is water.",
      set: [[6,2],[7,2],[8,2],[9,2],[10,2],[11,2]] },
    // 2
    { hint: "Row 4 has no ship cells. The rest is water.",
      set: [[18,2],[19,2],[20,2],[21,2],[22,2],[23,2]] },
    // 3
    { hint: "Column 2 has no ship cells. The rest is water.",
      set: [[1,2],[13,2],[25,2],[31,2]] },
    // 4
    { hint: "Suppose E6 is a water cell.\nThen E1, E3 and E5 are ship parts, since column 5 has 3 ship cells. They must fill the open cells.\nThen D6 and F6 are water cells, since ships may not touch at a corner. This cell is water.\nThen A5, C5, D5 and F5 are water cells, since row 5 has 1 ship cell. The rest is water.\nNow a rule is broken at A6, B6, C6, D6, E6 and F6: Row 6 has 3 ship cells. The rest is water.\nThat is not possible, so E6 must be a ship part.",
      set: [[34,1]] },
    // 5
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[27,2]] },
    // 6
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[29,2]] },
    // 7
    { hint: "Suppose E5 is a ship part.\nThen A5 and C5 are water cells, since row 5 has 1 ship cell. The rest is water.\nThen A1, A3 and A6 are ship parts, since column 1 has 3 ship cells. They must fill the open cells.\nThen C3 and C6 are ship parts, since column 3 has 2 ship cells. They must fill the open cells.\nThen D6 and F6 are water cells, since ships may not touch at a corner. This cell is water.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a water cell.",
      set: [[28,2]] },
    // 8
    { hint: "Column 5 has 3 ship cells. They must fill the open cells.",
      set: [[4,1],[16,1]] },
    // 9
    { hint: "Suppose C3 is a water cell.\nThen C5 and C6 are ship parts, since column 3 has 2 ship cells. They must fill the open cells.\nThen D6 is a water cell, since ships may not touch at a corner. This cell is water.\nThen A5 is a water cell, since row 5 has 1 ship cell. The rest is water.\nThen A1, A3 and A6 are ship parts, since column 1 has 3 ship cells. They must fill the open cells.\nThen F6 is a water cell, since row 6 has 3 ship cells. The rest is water.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a ship part.",
      set: [[14,1]] },
    // 10
    { hint: "Suppose A6 is a water cell.\nThen A1, A3 and A5 are ship parts, since column 1 has 3 ship cells. They must fill the open cells.\nThen D3 and F3 are water cells, since row 3 has 3 ship cells. The rest is water.\nThen C5 is a water cell, since row 5 has 1 ship cell. The rest is water.\nThen C6 is a ship part, since column 3 has 2 ship cells. They must fill the open cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A6 must be a ship part.",
      set: [[30,1]] },
    // 11
    { hint: "Suppose D6 is a ship part.\nThen C6 and F6 are water cells, since row 6 has 3 ship cells. The rest is water.\nThen C5 is a ship part, since column 3 has 2 ship cells. They must fill the open cells.\nThen D1 and D3 are water cells, since column 4 has 1 ship cell. The rest is water.\nNow a rule is broken at C5 and D6: Ships may not touch at a corner. This cell is water.\nThat is not possible, so D6 must be a water cell.",
      set: [[33,2]] },
    // 12
    { hint: "Suppose A1 is a water cell.\nThen D1 and F1 are ship parts, since row 1 has 3 ship cells. They must fill the open cells.\nThen A3 and A5 are ship parts, since column 1 has 3 ship cells. They must fill the open cells.\nThen D3 is a water cell, since column 4 has 1 ship cell. The rest is water.\nThen F3 and F6 are water cells, since column 6 has 1 ship cell. The rest is water.\nThen C5 is a water cell, since row 5 has 1 ship cell. The rest is water.\nThen C6 is a ship part, since row 6 has 3 ship cells. They must fill the open cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a ship part.",
      set: [[0,1]] },
    // 13
    { hint: "Suppose A3 is a ship part.\nThen D3 and F3 are water cells, since row 3 has 3 ship cells. The rest is water.\nThen A5 is a water cell, since column 1 has 3 ship cells. The rest is water.\nThen D1 is a ship part, since column 4 has 1 ship cell. They must fill the open cells.\nThen F1 is a water cell, since row 1 has 3 ship cells. The rest is water.\nThen C5 is a ship part, since row 5 has 1 ship cell. They must fill the open cells.\nThen C6 is a water cell, since column 3 has 2 ship cells. The rest is water.\nThen F6 is a ship part, since column 6 has 1 ship cell. They must fill the open cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a water cell.",
      set: [[12,2]] },
    // 14
    { hint: "Column 1 has 3 ship cells. They must fill the open cells.",
      set: [[24,1]] },
    // 15
    { hint: "Row 5 has 1 ship cell. The rest is water.",
      set: [[26,2]] },
    // 16
    { hint: "Column 3 has 2 ship cells. They must fill the open cells.",
      set: [[32,1]] },
    // 17
    { hint: "Row 6 has 3 ship cells. The rest is water.",
      set: [[35,2]] },
    // 18
    { hint: "Suppose D1 is a ship part.\nThen F1 is a water cell, since row 1 has 3 ship cells. The rest is water.\nThen D3 is a water cell, since column 4 has 1 ship cell. The rest is water.\nThen F3 is a ship part, since column 6 has 1 ship cell. They must fill the open cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a water cell.",
      set: [[3,2]] },
    // 19
    { hint: "Row 1 has 3 ship cells. They must fill the open cells.",
      set: [[5,1]] },
    // 20
    { hint: "Column 4 has 1 ship cell. They must fill the open cells.",
      set: [[15,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
