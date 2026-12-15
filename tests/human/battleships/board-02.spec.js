// Battleships, board 02 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('battleships', 2, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiYmF0dGxlc2hpcHMiLCJkIjp7Im4iOjcsInIiOiIyLDAsNSwxLDIsMCw0IiwiYyI6IjQsMiwxLDMsMSwxLDIiLCJnIjoiMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAxMDAwMDAwMDAwMDAwMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Row 2 has no ship cells. The rest is water.",
      set: [[7,2],[8,2],[9,2],[10,2],[11,2],[12,2],[13,2]] },
    // 2
    { hint: "Row 6 has no ship cells. The rest is water.",
      set: [[35,2],[36,2],[37,2],[38,2],[39,2],[40,2],[41,2]] },
    // 3
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[21,2]] },
    // 4
    { hint: "Column 1 has 4 ship cells. They must fill the open cells.",
      set: [[0,1],[14,1],[28,1],[42,1]] },
    // 5
    { hint: "Row 5 has 2 ship cells. The rest is water.",
      set: [[30,2],[31,2],[32,2],[33,2],[34,2]] },
    // 6
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[22,2]] },
    // 7
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[23,2]] },
    // 8
    { hint: "Suppose E4 is a ship part.\nThen D4, F4 and G4 are water cells, since row 4 has 1 ship cell. The rest is water.\nThen D1, D3 and D7 are ship parts, since column 4 has 3 ship cells. They must fill the open cells.\nThen E1, E3 and E7 are water cells, since column 5 has 1 ship cell. The rest is water.\nNow a rule is broken at D3 and E4: Ships may not touch at a corner. This cell is water.\nThat is not possible, so E4 must be a water cell.",
      set: [[25,2]] },
    // 9
    { hint: "Suppose D3 is a water cell.\nThen D1, D4 and D7 are ship parts, since column 4 has 3 ship cells. They must fill the open cells.\nThen C3 and E3 are water cells, since ships may not touch at a corner. This cell is water.\nThen B1, C1, E1, F1 and G1 are water cells, since row 1 has 2 ship cells. The rest is water.\nNow a rule is broken at A3, B3, C3, D3, E3, F3 and G3: Row 3 has 5 ship cells. The rest is water.\nThat is not possible, so D3 must be a ship part.",
      set: [[17,1]] },
    // 10
    { hint: "Suppose B1 is a ship part.\nThen C1, D1, E1, F1 and G1 are water cells, since row 1 has 2 ship cells. The rest is water.\nThen B3 and B7 are water cells, since column 2 has 2 ship cells. The rest is water.\nThen D4 and D7 are ship parts, since column 4 has 3 ship cells. They must fill the open cells.\nThen C3 and E3 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at A3, B3, C3, D3, E3, F3 and G3: Row 3 has 5 ship cells. The rest is water.\nThat is not possible, so B1 must be a water cell.",
      set: [[1,2]] },
    // 11
    { hint: "Suppose F3 is a ship part.\nThen F1, F4 and F7 are water cells, since column 6 has 1 ship cell. The rest is water.\nThen G4 is a water cell, since ships may not touch at a corner. This cell is water.\nThen D4 is a ship part, since row 4 has 1 ship cell. They must fill the open cells.\nThen C3 and E3 are water cells, since ships may not touch at a corner. This cell is water.\nThen B3 and G3 are ship parts, since row 3 has 5 ship cells. They must fill the open cells.\nThen B7 is a water cell, since column 2 has 2 ship cells. The rest is water.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F3 must be a water cell.",
      set: [[19,2]] },
    // 12
    { hint: "Suppose D1 is a water cell.\nThen D4 and D7 are ship parts, since column 4 has 3 ship cells. They must fill the open cells.\nThen C3 and E3 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at A3, B3, C3, D3, E3, F3 and G3: Row 3 has 5 ship cells. The rest is water.\nThat is not possible, so D1 must be a ship part.",
      set: [[3,1]] },
    // 13
    { hint: "Row 1 has 2 ship cells. The rest is water.",
      set: [[2,2],[4,2],[5,2],[6,2]] },
    // 14
    { hint: "Suppose D7 is a water cell.\nThen D4 is a ship part, since column 4 has 3 ship cells. They must fill the open cells.\nThen C3 and E3 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at A3, B3, C3, D3, E3, F3 and G3: Row 3 has 5 ship cells. The rest is water.\nThat is not possible, so D7 must be a ship part.",
      set: [[45,1]] },
    // 15
    { hint: "Column 4 has 3 ship cells. The rest is water.",
      set: [[24,2]] },
    // 16
    { hint: "Suppose F7 is a water cell.\nThen F4 is a ship part, since column 6 has 1 ship cell. They must fill the open cells.\nThen E3 and G3 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at A3, B3, C3, D3, E3, F3 and G3: Row 3 has 5 ship cells. The rest is water.\nThat is not possible, so F7 must be a ship part.",
      set: [[47,1]] },
    // 17
    { hint: "Column 6 has 1 ship cell. The rest is water.",
      set: [[26,2]] },
    // 18
    { hint: "Row 4 has 1 ship cell. They must fill the open cells.",
      set: [[27,1]] },
    // 19
    { hint: "Suppose B3 is a water cell.\nThen C3, E3 and G3 are ship parts, since row 3 has 5 ship cells. They must fill the open cells.\nThen B7 is a ship part, since column 2 has 2 ship cells. They must fill the open cells.\nThen C7 is a water cell, since column 3 has 1 ship cell. The rest is water.\nThen E7 is a water cell, since column 5 has 1 ship cell. The rest is water.\nThen G7 is a water cell, since column 7 has 2 ship cells. The rest is water.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a ship part.",
      set: [[15,1]] },
    // 20
    { hint: "Column 2 has 2 ship cells. The rest is water.",
      set: [[43,2]] },
    // 21
    { hint: "Suppose C3 is a water cell.\nThen E3 and G3 are ship parts, since row 3 has 5 ship cells. They must fill the open cells.\nThen C7 is a ship part, since column 3 has 1 ship cell. They must fill the open cells.\nThen E7 is a water cell, since column 5 has 1 ship cell. The rest is water.\nThen G7 is a water cell, since column 7 has 2 ship cells. The rest is water.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a ship part.",
      set: [[16,1]] },
    // 22
    { hint: "Column 3 has 1 ship cell. The rest is water.",
      set: [[44,2]] },
    // 23
    { hint: "Suppose E3 is a ship part.\nThen G3 is a water cell, since row 3 has 5 ship cells. The rest is water.\nThen E7 is a water cell, since column 5 has 1 ship cell. The rest is water.\nThen G7 is a ship part, since column 7 has 2 ship cells. They must fill the open cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a water cell.",
      set: [[18,2]] },
    // 24
    { hint: "Row 3 has 5 ship cells. They must fill the open cells.",
      set: [[20,1]] },
    // 25
    { hint: "Column 5 has 1 ship cell. They must fill the open cells.",
      set: [[46,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
