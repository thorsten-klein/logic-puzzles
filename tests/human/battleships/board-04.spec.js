// Battleships, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('battleships', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoiYmF0dGxlc2hpcHMiLCJkIjp7Im4iOjksInIiOiIzLDIsMywwLDUsMiwzLDAsMiIsImMiOiIzLDAsMywxLDQsMSwyLDIsNCIsImciOiIwMDAwMDAwMDAwMDAwMDAwMDAxMDEwMDAwMDAwMDAwMDAwMDAyMDAwMDAyMDAwMDAwMDAwMDAxMDAwMDAwMDAwMDAwMDAwMDAwMDAwMTAwMDAifX0',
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
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[12,2]] },
    // 5
    { hint: "Suppose E6 is a ship part.\nThen D5, F5, D7 and F7 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at A5, B5, C5, D5, E5, F5, G5, H5 and I5: Row 5 has 5 ship cells. The rest is water.\nThat is not possible, so E6 must be a water cell.",
      set: [[49,2]] },
    // 6
    { hint: "Suppose G6 is a ship part.\nThen F5, H5, F7 and H7 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at A5, B5, C5, D5, E5, F5, G5, H5 and I5: Row 5 has 5 ship cells. The rest is water.\nThat is not possible, so G6 must be a water cell.",
      set: [[51,2]] },
    // 7
    { hint: "Suppose D6 is a ship part.\nThen D1, D3, D5, D7 and D9 are water cells, since column 4 has 1 ship cell. The rest is water.\nThen C5, E5, C7 and E7 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at A5, B5, C5, D5, E5, F5, G5, H5 and I5: Row 5 has 5 ship cells. The rest is water.\nThat is not possible, so D6 must be a water cell.",
      set: [[48,2]] },
    // 8
    { hint: "Suppose F6 is a ship part.\nThen F1, F2, F3, F5, F7 and F9 are water cells, since column 6 has 1 ship cell. The rest is water.\nThen E5, E7 and G7 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at A5, B5, C5, D5, E5, F5, G5, H5 and I5: Row 5 has 5 ship cells. The rest is water.\nThat is not possible, so F6 must be a water cell.",
      set: [[50,2]] },
    // 9
    { hint: "Suppose F5 is a water cell.\nThen C5, D5, E5, H5 and I5 are ship parts, since row 5 has 5 ship cells. They must fill the open cells.\nThen D1, D3, D7 and D9 are water cells, since column 4 has 1 ship cell. The rest is water.\nThen C6, I6 and H6 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at A6, B6, C6, D6, E6, F6, G6, H6 and I6: Row 6 has 2 ship cells. The rest is water.\nThat is not possible, so F5 must be a ship part.",
      set: [[41,1]] },
    // 10
    { hint: "Column 6 has 1 ship cell. The rest is water.",
      set: [[5,2],[14,2],[23,2],[59,2],[77,2]] },
    // 11
    { hint: "Suppose C5 is a water cell.\nThen D5, E5, H5 and I5 are ship parts, since row 5 has 5 ship cells. They must fill the open cells.\nThen D1, D3, D7 and D9 are water cells, since column 4 has 1 ship cell. The rest is water.\nThen C6, I6 and H6 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at A6, B6, C6, D6, E6, F6, G6, H6 and I6: Row 6 has 2 ship cells. The rest is water.\nThat is not possible, so C5 must be a ship part.",
      set: [[38,1]] },
    // 12
    { hint: "Suppose E5 is a water cell.\nThen D5, H5 and I5 are ship parts, since row 5 has 5 ship cells. They must fill the open cells.\nThen D1, D3, D7 and D9 are water cells, since column 4 has 1 ship cell. The rest is water.\nThen C6, I6 and H6 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at A6, B6, C6, D6, E6, F6, G6, H6 and I6: Row 6 has 2 ship cells. The rest is water.\nThat is not possible, so E5 must be a ship part.",
      set: [[40,1]] },
    // 13
    { hint: "Suppose D7 is a ship part.\nThen D1, D3, D5 and D9 are water cells, since column 4 has 1 ship cell. The rest is water.\nThen C6 is a water cell, since ships may not touch at a corner. This cell is water.\nThen H5 and I5 are ship parts, since row 5 has 5 ship cells. They must fill the open cells.\nThen I6 and H6 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at A6, B6, C6, D6, E6, F6, G6, H6 and I6: Row 6 has 2 ship cells. The rest is water.\nThat is not possible, so D7 must be a water cell.",
      set: [[57,2]] },
    // 14
    { hint: "Suppose D5 is a water cell.\nThen H5 and I5 are ship parts, since row 5 has 5 ship cells. They must fill the open cells.\nThen I6 and H6 are water cells, since ships may not touch at a corner. This cell is water.\nThen A6 and C6 are ship parts, since row 6 has 2 ship cells. They must fill the open cells.\nThen A1, A2 and A9 are water cells, since column 1 has 3 ship cells. The rest is water.\nThen C1, C2, C7 and C9 are water cells, since column 3 has 3 ship cells. The rest is water.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a ship part.",
      set: [[39,1]] },
    // 15
    { hint: "Column 4 has 1 ship cell. The rest is water.",
      set: [[3,2],[21,2],[75,2]] },
    // 16
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[47,2]] },
    // 17
    { hint: "Suppose A6 is a water cell.\nThen H6 and I6 are ship parts, since row 6 has 2 ship cells. They must fill the open cells.\nThen H5, I5, G7, I7 and H7 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at A5, B5, C5, D5, E5, F5, G5, H5 and I5: Row 5 has 5 ship cells. The rest is water.\nThat is not possible, so A6 must be a ship part.",
      set: [[45,1]] },
    // 18
    { hint: "Column 1 has 3 ship cells. The rest is water.",
      set: [[0,2],[9,2],[72,2]] },
    // 19
    { hint: "Suppose H7 is a ship part.\nThen I6 is a water cell, since ships may not touch at a corner. This cell is water.\nThen H6 is a ship part, since row 6 has 2 ship cells. They must fill the open cells.\nThen H1, H2, H3, H5 and H9 are water cells, since column 8 has 2 ship cells. The rest is water.\nThen I5, G7 and I7 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at A5, B5, C5, D5, E5, F5, G5, H5 and I5: Row 5 has 5 ship cells. The rest is water.\nThat is not possible, so H7 must be a water cell.",
      set: [[61,2]] },
    // 20
    { hint: "Suppose H2 is a ship part.\nThen G1, I1, G3 and I3 are water cells, since ships may not touch at a corner. This cell is water.\nThen C1, E1 and H1 are ship parts, since row 1 has 3 ship cells. They must fill the open cells.\nThen C2, C7 and C9 are water cells, since column 3 has 3 ship cells. The rest is water.\nThen H3, H5, H6 and H9 are water cells, since column 8 has 2 ship cells. The rest is water.\nThen G2 and I2 are water cells, since ships may not touch at a corner. This cell is water.\nThen E2 is a ship part, since row 2 has 2 ship cells. They must fill the open cells.\nThen E3 is a ship part, since row 3 has 3 ship cells. They must fill the open cells.\nThen I5 is a ship part, since row 5 has 5 ship cells. They must fill the open cells.\nThen I6 is a ship part, since row 6 has 2 ship cells. They must fill the open cells.\nNow a rule is broken at E1, E2, E3, E4, E5, E6, E7, E8 and E9: Column 5 has 4 ship cells. The rest is water.\nThat is not possible, so H2 must be a water cell.",
      set: [[16,2]] },
    // 21
    { hint: "Suppose H5 is a ship part.\nThen I5 is a water cell, since row 5 has 5 ship cells. The rest is water.\nThen I6 is a water cell, since ships may not touch at a corner. This cell is water.\nThen H6 is a ship part, since row 6 has 2 ship cells. They must fill the open cells.\nThen H1, H3 and H9 are water cells, since column 8 has 2 ship cells. The rest is water.\nThen G7 and I7 are water cells, since ships may not touch at a corner. This cell is water.\nThen C7 and E7 are ship parts, since row 7 has 3 ship cells. They must fill the open cells.\nThen C1, C2 and C9 are water cells, since column 3 has 3 ship cells. The rest is water.\nThen I1, I2, I3 and I9 are ship parts, since column 9 has 4 ship cells. They must fill the open cells.\nThen E1 and G1 are ship parts, since row 1 has 3 ship cells. They must fill the open cells.\nThen E3 and G3 are water cells, since row 3 has 3 ship cells. The rest is water.\nThen G9 is a water cell, since row 9 has 2 ship cells. The rest is water.\nThen E2 is a water cell, since column 5 has 4 ship cells. The rest is water.\nThen G2 is a ship part, since column 7 has 2 ship cells. They must fill the open cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H5 must be a water cell.",
      set: [[43,2]] },
    // 22
    { hint: "Row 5 has 5 ship cells. They must fill the open cells.",
      set: [[44,1]] },
    // 23
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[52,2]] },
    // 24
    { hint: "Row 6 has 2 ship cells. They must fill the open cells.",
      set: [[53,1]] },
    // 25
    { hint: "Suppose G2 is a ship part.\nThen H1 and H3 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at H1, H2, H3, H4, H5, H6, H7, H8 and H9: Column 8 has 2 ship cells. The rest is water.\nThat is not possible, so G2 must be a water cell.",
      set: [[15,2]] },
    // 26
    { hint: "Suppose I2 is a ship part.\nThen H1 and H3 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at H1, H2, H3, H4, H5, H6, H7, H8 and H9: Column 8 has 2 ship cells. The rest is water.\nThat is not possible, so I2 must be a water cell.",
      set: [[17,2]] },
    // 27
    { hint: "Row 2 has 2 ship cells. They must fill the open cells.",
      set: [[11,1],[13,1]] },
    // 28
    { hint: "Column 3 has 3 ship cells. The rest is water.",
      set: [[2,2],[56,2],[74,2]] },
    // 29
    { hint: "Suppose G1 is a water cell.\nThen E1, H1 and I1 are ship parts, since row 1 has 3 ship cells. They must fill the open cells.\nThen E3 and E7 are water cells, since column 5 has 4 ship cells. The rest is water.\nThen G7 and I7 are ship parts, since row 7 has 3 ship cells. They must fill the open cells.\nThen I3 and I9 are water cells, since column 9 has 4 ship cells. The rest is water.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G1 must be a ship part.",
      set: [[6,1]] },
    // 30
    { hint: "Suppose I1 is a water cell.\nThen E1 and H1 are ship parts, since row 1 has 3 ship cells. They must fill the open cells.\nThen E3 and E7 are water cells, since column 5 has 4 ship cells. The rest is water.\nThen G7 and I7 are ship parts, since row 7 has 3 ship cells. They must fill the open cells.\nThen G3 and G9 are water cells, since column 7 has 2 ship cells. The rest is water.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I1 must be a ship part.",
      set: [[8,1]] },
    // 31
    { hint: "Suppose I7 is a water cell.\nThen E7 and G7 are ship parts, since row 7 has 3 ship cells. They must fill the open cells.\nThen E1 and E3 are water cells, since column 5 has 4 ship cells. The rest is water.\nThen G3 and G9 are water cells, since column 7 has 2 ship cells. The rest is water.\nThen H1 is a ship part, since row 1 has 3 ship cells. They must fill the open cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I7 must be a ship part.",
      set: [[62,1]] },
    // 32
    { hint: "Column 9 has 4 ship cells. The rest is water.",
      set: [[26,2],[80,2]] },
    // 33
    { hint: "Suppose E1 is a ship part.\nThen H1 is a water cell, since row 1 has 3 ship cells. The rest is water.\nThen E3 and E7 are water cells, since column 5 has 4 ship cells. The rest is water.\nThen H3 and H9 are ship parts, since column 8 has 2 ship cells. They must fill the open cells.\nThen G3 is a water cell, since row 3 has 3 ship cells. The rest is water.\nThen G7 is a ship part, since row 7 has 3 ship cells. They must fill the open cells.\nThen G9 is a water cell, since row 9 has 2 ship cells. The rest is water.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a water cell.",
      set: [[4,2]] },
    // 34
    { hint: "Row 1 has 3 ship cells. They must fill the open cells.",
      set: [[7,1]] },
    // 35
    { hint: "Suppose G3 is a ship part.\nThen E3 and H3 are water cells, since row 3 has 3 ship cells. The rest is water.\nThen E7 is a ship part, since column 5 has 4 ship cells. They must fill the open cells.\nThen G7 and G9 are water cells, since column 7 has 2 ship cells. The rest is water.\nThen H9 is a ship part, since column 8 has 2 ship cells. They must fill the open cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G3 must be a water cell.",
      set: [[24,2]] },
    // 36
    { hint: "Suppose E3 is a water cell.\nThen H3 is a ship part, since row 3 has 3 ship cells. They must fill the open cells.\nThen E7 is a ship part, since column 5 has 4 ship cells. They must fill the open cells.\nThen H9 is a water cell, since column 8 has 2 ship cells. The rest is water.\nThen G7 is a water cell, since row 7 has 3 ship cells. The rest is water.\nThen G9 is a ship part, since row 9 has 2 ship cells. They must fill the open cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a ship part.",
      set: [[22,1]] },
    // 37
    { hint: "Row 3 has 3 ship cells. The rest is water.",
      set: [[25,2]] },
    // 38
    { hint: "Column 5 has 4 ship cells. The rest is water.",
      set: [[58,2]] },
    // 39
    { hint: "Row 7 has 3 ship cells. They must fill the open cells.",
      set: [[60,1]] },
    // 40
    { hint: "Column 7 has 2 ship cells. The rest is water.",
      set: [[78,2]] },
    // 41
    { hint: "Row 9 has 2 ship cells. They must fill the open cells.",
      set: [[79,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
