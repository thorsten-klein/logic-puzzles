// Battleships, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('battleships', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiYmF0dGxlc2hpcHMiLCJkIjp7Im4iOjgsInIiOiI0LDEsMiwxLDEsMSw0LDAiLCJjIjoiMiwwLDMsMiwyLDIsMCwzIiwiZyI6IjAwMDAwMDAwMDAwMDAwMDAwMDEwMDAwMjAwMDAwMDAxMDAxMDAwMDAyMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "Row 4 has 1 ship cell. The rest is water.",
      set: [[24,2],[25,2],[26,2],[27,2],[28,2],[29,2],[30,2]] },
    // 2
    { hint: "Row 5 has 1 ship cell. The rest is water.",
      set: [[32,2],[33,2],[35,2],[36,2],[37,2],[38,2],[39,2]] },
    // 3
    { hint: "Row 8 has no ship cells. The rest is water.",
      set: [[56,2],[57,2],[58,2],[59,2],[60,2],[61,2],[62,2],[63,2]] },
    // 4
    { hint: "Column 2 has no ship cells. The rest is water.",
      set: [[1,2],[9,2],[17,2],[41,2],[49,2]] },
    // 5
    { hint: "Column 7 has no ship cells. The rest is water.",
      set: [[6,2],[14,2],[22,2],[46,2],[54,2]] },
    // 6
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[11,2]] },
    // 7
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[43,2]] },
    // 8
    { hint: "Suppose E3 is a ship part.\nThen A3, D3 and F3 are water cells, since row 3 has 2 ship cells. The rest is water.\nThen D1 and D7 are ship parts, since column 4 has 2 ship cells. They must fill the open cells.\nThen C2, E2, F2, C6 and E6 are water cells, since ships may not touch at a corner. This cell is water.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a water cell.",
      set: [[20,2]] },
    // 9
    { hint: "Suppose C2 is a ship part.\nThen A2, E2, F2 and H2 are water cells, since row 2 has 1 ship cell. The rest is water.\nThen C1, C6 and C7 are water cells, since column 3 has 3 ship cells. The rest is water.\nThen D1 and D3 are water cells, since ships may not touch at a corner. This cell is water.\nThen A1, E1, F1 and H1 are ship parts, since row 1 has 4 ship cells. They must fill the open cells.\nNow a rule is broken at D1, D2, D3, D4, D5, D6, D7 and D8: Column 4 has 2 ship cells. The rest is water.\nThat is not possible, so C2 must be a water cell.",
      set: [[10,2]] },
    // 10
    { hint: "Suppose F3 is a ship part.\nThen A3 and D3 are water cells, since row 3 has 2 ship cells. The rest is water.\nThen D1 and D7 are ship parts, since column 4 has 2 ship cells. They must fill the open cells.\nThen E2, C6 and E6 are water cells, since ships may not touch at a corner. This cell is water.\nThen E1 and E7 are ship parts, since column 5 has 2 ship cells. They must fill the open cells.\nThen F2 and F6 are water cells, since ships may not touch at a corner. This cell is water.\nThen H6 is a ship part, since row 6 has 1 ship cell. They must fill the open cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F3 must be a water cell.",
      set: [[21,2]] },
    // 11
    { hint: "Suppose E2 is a ship part.\nThen A2, F2 and H2 are water cells, since row 2 has 1 ship cell. The rest is water.\nThen D1, F1 and D3 are water cells, since ships may not touch at a corner. This cell is water.\nThen A1, C1, E1 and H1 are ship parts, since row 1 has 4 ship cells. They must fill the open cells.\nThen A3 is a ship part, since row 3 has 2 ship cells. They must fill the open cells.\nThen A7 is a water cell, since column 1 has 2 ship cells. The rest is water.\nThen C6 and C7 are water cells, since column 3 has 3 ship cells. The rest is water.\nNow a rule is broken at D1, D2, D3, D4, D5, D6, D7 and D8: Column 4 has 2 ship cells. The rest is water.\nThat is not possible, so E2 must be a water cell.",
      set: [[12,2]] },
    // 12
    { hint: "Suppose F6 is a ship part.\nThen C6, E6 and H6 are water cells, since row 6 has 1 ship cell. The rest is water.\nThen E1 and E7 are ship parts, since column 5 has 2 ship cells. They must fill the open cells.\nThen F2 is a water cell, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at F6 and E7: Ships may not touch at a corner. This cell is water.\nThat is not possible, so F6 must be a water cell.",
      set: [[45,2]] },
    // 13
    { hint: "Suppose E7 is a water cell.\nThen E1 and E6 are ship parts, since column 5 has 2 ship cells. They must fill the open cells.\nThen F2, D7 and F7 are water cells, since ships may not touch at a corner. This cell is water.\nThen C6 and H6 are water cells, since row 6 has 1 ship cell. The rest is water.\nNow a rule is broken at A7, B7, C7, D7, E7, F7, G7 and H7: Row 7 has 4 ship cells. The rest is water.\nThat is not possible, so E7 must be a ship part.",
      set: [[52,1]] },
    // 14
    { hint: "Suppose F1 is a water cell.\nThen F2 and F7 are ship parts, since column 6 has 2 ship cells. They must fill the open cells.\nThen E1 and E6 are water cells, since ships may not touch at a corner. This cell is water.\nThen A1, C1, D1 and H1 are ship parts, since row 1 has 4 ship cells. They must fill the open cells.\nThen A2 and H2 are water cells, since row 2 has 1 ship cell. The rest is water.\nThen C6 and C7 are water cells, since column 3 has 3 ship cells. The rest is water.\nNow a rule is broken at E1, E2, E3, E4, E5, E6, E7 and E8: Column 5 has 2 ship cells. The rest is water.\nThat is not possible, so F1 must be a ship part.",
      set: [[5,1]] },
    // 15
    { hint: "Suppose C6 is a ship part.\nThen E6 and H6 are water cells, since row 6 has 1 ship cell. The rest is water.\nThen C1 and C7 are water cells, since column 3 has 3 ship cells. The rest is water.\nThen E1 is a ship part, since column 5 has 2 ship cells. They must fill the open cells.\nThen F2 and D7 are water cells, since ships may not touch at a corner. This cell is water.\nThen A7, F7 and H7 are ship parts, since row 7 has 4 ship cells. They must fill the open cells.\nThen D1 and D3 are ship parts, since column 4 has 2 ship cells. They must fill the open cells.\nThen A3 is a water cell, since row 3 has 2 ship cells. The rest is water.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C6 must be a water cell.",
      set: [[42,2]] },
    // 16
    { hint: "Suppose H2 is a ship part.\nThen A2 and F2 are water cells, since row 2 has 1 ship cell. The rest is water.\nThen F7 is a ship part, since column 6 has 2 ship cells. They must fill the open cells.\nThen E6 is a water cell, since ships may not touch at a corner. This cell is water.\nThen H6 is a ship part, since row 6 has 1 ship cell. They must fill the open cells.\nThen E1 is a ship part, since column 5 has 2 ship cells. They must fill the open cells.\nThen H1 and H7 are water cells, since column 8 has 3 ship cells. The rest is water.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H2 must be a water cell.",
      set: [[15,2]] },
    // 17
    { hint: "Suppose H7 is a water cell.\nThen H1 and H6 are ship parts, since column 8 has 3 ship cells. They must fill the open cells.\nThen E6 is a water cell, since row 6 has 1 ship cell. The rest is water.\nThen E1 is a ship part, since column 5 has 2 ship cells. They must fill the open cells.\nThen F2 is a water cell, since ships may not touch at a corner. This cell is water.\nThen A2 is a ship part, since row 2 has 1 ship cell. They must fill the open cells.\nThen F7 is a ship part, since column 6 has 2 ship cells. They must fill the open cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H7 must be a ship part.",
      set: [[55,1]] },
    // 18
    { hint: "Suppose D1 is a water cell.\nThen D3 and D7 are ship parts, since column 4 has 2 ship cells. They must fill the open cells.\nThen E6 is a water cell, since ships may not touch at a corner. This cell is water.\nThen A3 is a water cell, since row 3 has 2 ship cells. The rest is water.\nThen H6 is a ship part, since row 6 has 1 ship cell. They must fill the open cells.\nThen E1 is a ship part, since column 5 has 2 ship cells. They must fill the open cells.\nThen H1 is a water cell, since column 8 has 3 ship cells. The rest is water.\nThen F2 is a water cell, since ships may not touch at a corner. This cell is water.\nThen A1 and C1 are ship parts, since row 1 has 4 ship cells. They must fill the open cells.\nThen A2 is a ship part, since row 2 has 1 ship cell. They must fill the open cells.\nThen A7 is a water cell, since column 1 has 2 ship cells. The rest is water.\nThen C7 is a water cell, since column 3 has 3 ship cells. The rest is water.\nThen F7 is a ship part, since column 6 has 2 ship cells. They must fill the open cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a ship part.",
      set: [[3,1]] },
    // 19
    { hint: "Suppose E1 is a water cell.\nThen E6 is a ship part, since column 5 has 2 ship cells. They must fill the open cells.\nThen D7 and F7 are water cells, since ships may not touch at a corner. This cell is water.\nThen H6 is a water cell, since row 6 has 1 ship cell. The rest is water.\nThen A7 and C7 are ship parts, since row 7 has 4 ship cells. They must fill the open cells.\nThen C1 is a water cell, since column 3 has 3 ship cells. The rest is water.\nThen D3 is a ship part, since column 4 has 2 ship cells. They must fill the open cells.\nThen F2 is a ship part, since column 6 has 2 ship cells. They must fill the open cells.\nThen H1 is a ship part, since column 8 has 3 ship cells. They must fill the open cells.\nThen A1 is a ship part, since row 1 has 4 ship cells. They must fill the open cells.\nThen A2 is a water cell, since row 2 has 1 ship cell. The rest is water.\nThen A3 is a water cell, since row 3 has 2 ship cells. The rest is water.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a ship part.",
      set: [[4,1]] },
    // 20
    { hint: "Column 5 has 2 ship cells. The rest is water.",
      set: [[44,2]] },
    // 21
    { hint: "Row 6 has 1 ship cell. They must fill the open cells.",
      set: [[47,1]] },
    // 22
    { hint: "Column 8 has 3 ship cells. The rest is water.",
      set: [[7,2]] },
    // 23
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[13,2]] },
    // 24
    { hint: "Row 2 has 1 ship cell. They must fill the open cells.",
      set: [[8,1]] },
    // 25
    { hint: "Column 6 has 2 ship cells. They must fill the open cells.",
      set: [[53,1]] },
    // 26
    { hint: "Suppose A3 is a water cell.\nThen D3 is a ship part, since row 3 has 2 ship cells. They must fill the open cells.\nThen D7 is a water cell, since column 4 has 2 ship cells. The rest is water.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a ship part.",
      set: [[16,1]] },
    // 27
    { hint: "Row 3 has 2 ship cells. The rest is water.",
      set: [[19,2]] },
    // 28
    { hint: "Column 1 has 2 ship cells. The rest is water.",
      set: [[0,2],[48,2]] },
    // 29
    { hint: "Row 1 has 4 ship cells. They must fill the open cells.",
      set: [[2,1]] },
    // 30
    { hint: "Column 3 has 3 ship cells. The rest is water.",
      set: [[50,2]] },
    // 31
    { hint: "Row 7 has 4 ship cells. They must fill the open cells.",
      set: [[51,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
