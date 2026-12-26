// Battleships, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('battleships', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoiYmF0dGxlc2hpcHMiLCJkIjp7Im4iOjEwLCJyIjoiMywxLDEsNCwxLDEsNCwyLDAsMyIsImMiOiIxLDEsMywzLDIsMiwxLDIsNCwxIiwiZyI6IjEwMDAxMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMTAwMDAwMDAwMDAwMDAyMDAwMDIwMDAwMDAwMDAwMDExMDAwMDAwMDAwMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "Row 5 has 1 ship cell. The rest is water.",
      set: [[40,2],[41,2],[42,2],[43,2],[44,2],[45,2],[46,2],[48,2],[49,2]] },
    // 2
    { hint: "Row 8 has 2 ship cells. The rest is water.",
      set: [[70,2],[71,2],[72,2],[73,2],[74,2],[75,2],[76,2],[77,2]] },
    // 3
    { hint: "Row 9 has no ship cells. The rest is water.",
      set: [[80,2],[81,2],[82,2],[83,2],[84,2],[85,2],[86,2],[87,2],[88,2],[89,2]] },
    // 4
    { hint: "Column 1 has 1 ship cell. The rest is water.",
      set: [[10,2],[20,2],[30,2],[50,2],[60,2],[90,2]] },
    // 5
    { hint: "Column 10 has 1 ship cell. The rest is water.",
      set: [[9,2],[19,2],[29,2],[39,2],[59,2],[69,2],[99,2]] },
    // 6
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[11,2]] },
    // 7
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[13,2]] },
    // 8
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[15,2]] },
    // 9
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[36,2]] },
    // 10
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[38,2]] },
    // 11
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[56,2]] },
    // 12
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[58,2]] },
    // 13
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[67,2]] },
    // 14
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[68,2]] },
    // 15
    { hint: "Row 7 has 4 ship cells. They must fill the open cells.",
      set: [[62,1],[63,1],[64,1],[65,1]] },
    // 16
    { hint: "Column 5 has 2 ship cells. The rest is water.",
      set: [[14,2],[24,2],[34,2],[54,2],[94,2]] },
    // 17
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[51,2]] },
    // 18
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[52,2]] },
    // 19
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[53,2]] },
    // 20
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[55,2]] },
    // 21
    { hint: "Row 6 has 1 ship cell. They must fill the open cells.",
      set: [[57,1]] },
    // 22
    { hint: "Column 8 has 2 ship cells. The rest is water.",
      set: [[7,2],[17,2],[27,2],[37,2],[97,2]] },
    // 23
    { hint: "Row 4 has 4 ship cells. They must fill the open cells.",
      set: [[31,1],[32,1],[33,1],[35,1]] },
    // 24
    { hint: "Column 2 has 1 ship cell. The rest is water.",
      set: [[1,2],[21,2],[91,2]] },
    // 25
    { hint: "Column 6 has 2 ship cells. The rest is water.",
      set: [[5,2],[25,2],[95,2]] },
    // 26
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[22,2]] },
    // 27
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[23,2]] },
    // 28
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[26,2]] },
    // 29
    { hint: "Row 3 has 1 ship cell. They must fill the open cells.",
      set: [[28,1]] },
    // 30
    { hint: "Suppose I2 is a water cell.\nThen I1 and I10 are ship parts, since column 9 has 4 ship cells. They must fill the open cells.\nNow there are too many ships of 1 cell. So I2 is a ship part.",
      set: [[18,1]] },
    // 31
    { hint: "Row 2 has 1 ship cell. The rest is water.",
      set: [[12,2],[16,2]] },
    // 32
    { hint: "Suppose D1 is a ship part.\nThen C1, G1 and I1 are water cells, since row 1 has 3 ship cells. The rest is water.\nNow there are too many ships of 2 cells. So D1 is a water cell.",
      set: [[3,2]] },
    // 33
    { hint: "Column 4 has 3 ship cells. They must fill the open cells.",
      set: [[93,1]] },
    // 34
    { hint: "Suppose C1 is a ship part.\nThen C10 is a water cell, since column 3 has 3 ship cells. The rest is water.\nNow there are too many ships of 1 cell. So C1 is a water cell.",
      set: [[2,2]] },
    // 35
    { hint: "Column 3 has 3 ship cells. They must fill the open cells.",
      set: [[92,1]] },
    // 36
    { hint: "Suppose I1 is a water cell.\nNow there are too many ships of 2 cells. So I1 is a ship part.",
      set: [[8,1]] },
    // 37
    { hint: "Row 1 has 3 ship cells. The rest is water.",
      set: [[6,2]] },
    // 38
    { hint: "Column 7 has 1 ship cell. They must fill the open cells.",
      set: [[96,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
