// Battleships, board 02 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('battleships', 2, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiYmF0dGxlc2hpcHMiLCJkIjp7Im4iOjcsInIiOiI0LDEsMywyLDAsMywxIiwiYyI6IjEsMCw0LDIsMywxLDMiLCJnIjoiMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAyMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Row 5 has no ship cells. The rest is water.",
      set: [[28,2],[29,2],[30,2],[31,2],[32,2],[33,2],[34,2]] },
    // 2
    { hint: "Column 2 has no ship cells. The rest is water.",
      set: [[1,2],[8,2],[15,2],[22,2],[36,2],[43,2]] },
    // 3
    { hint: "Suppose F2 is a ship part.\nThen A2, C2, D2, E2 and G2 are water cells, since row 2 has 1 ship cell. The rest is water.\nThen F1, F3, F4, F6 and F7 are water cells, since column 6 has 1 ship cell. The rest is water.\nThen E1, G1, E3 and G3 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at A1, B1, C1, D1, E1, F1 and G1: Row 1 has 4 ship cells. The rest is water.\nThat is not possible, so F2 must be a water cell.",
      set: [[12,2]] },
    // 4
    { hint: "Suppose D2 is a ship part.\nThen A2, C2, E2 and G2 are water cells, since row 2 has 1 ship cell. The rest is water.\nThen C1, E1, C3 and E3 are water cells, since ships may not touch at a corner. This cell is water.\nThen A1, D1, F1 and G1 are ship parts, since row 1 has 4 ship cells. They must fill the open cells.\nThen A3, A4, A6 and A7 are water cells, since column 1 has 1 ship cell. The rest is water.\nNow a rule is broken at C1, C2, C3, C4, C5, C6 and C7: Column 3 has 4 ship cells. The rest is water.\nThat is not possible, so D2 must be a water cell.",
      set: [[10,2]] },
    // 5
    { hint: "Suppose D7 is a ship part.\nThen A7, C7, E7, F7 and G7 are water cells, since row 7 has 1 ship cell. The rest is water.\nThen C6 and E6 are water cells, since ships may not touch at a corner. This cell is water.\nThen A6, D6 and F6 are ship parts, since row 6 has 3 ship cells. They must fill the open cells.\nThen A1, A2, A3 and A4 are water cells, since column 1 has 1 ship cell. The rest is water.\nThen C1, C2, C3 and C4 are ship parts, since column 3 has 4 ship cells. They must fill the open cells.\nThen D1, D3 and D4 are water cells, since column 4 has 2 ship cells. The rest is water.\nThen F1, F3 and F4 are water cells, since column 6 has 1 ship cell. The rest is water.\nNow a rule is broken at A1, B1, C1, D1, E1, F1 and G1: Row 1 has 4 ship cells. The rest is water.\nThat is not possible, so D7 must be a water cell.",
      set: [[45,2]] },
    // 6
    { hint: "Suppose E2 is a ship part.\nThen A2, C2 and G2 are water cells, since row 2 has 1 ship cell. The rest is water.\nThen D1, F1, D3 and F3 are water cells, since ships may not touch at a corner. This cell is water.\nThen A1, C1, E1 and G1 are ship parts, since row 1 has 4 ship cells. They must fill the open cells.\nThen A3, A4, A6 and A7 are water cells, since column 1 has 1 ship cell. The rest is water.\nThen D4 and D6 are ship parts, since column 4 has 2 ship cells. They must fill the open cells.\nThen C3, E3, C7 and E7 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at A3, B3, C3, D3, E3, F3 and G3: Row 3 has 3 ship cells. The rest is water.\nThat is not possible, so E2 must be a water cell.",
      set: [[11,2]] },
    // 7
    { hint: "Suppose C2 is a ship part.\nThen A2 and G2 are water cells, since row 2 has 1 ship cell. The rest is water.\nThen D1 and D3 are water cells, since ships may not touch at a corner. This cell is water.\nThen D4 and D6 are ship parts, since column 4 has 2 ship cells. They must fill the open cells.\nThen C3, E3, C7 and E7 are water cells, since ships may not touch at a corner. This cell is water.\nThen A3, F3 and G3 are ship parts, since row 3 has 3 ship cells. They must fill the open cells.\nThen A1, A4, A6 and A7 are water cells, since column 1 has 1 ship cell. The rest is water.\nThen C1, C4 and C6 are ship parts, since column 3 has 4 ship cells. They must fill the open cells.\nThen E1, E4 and E6 are ship parts, since column 5 has 3 ship cells. They must fill the open cells.\nThen F1, F4, F6 and F7 are water cells, since column 6 has 1 ship cell. The rest is water.\nNow a rule is broken at F3 and E4: Ships may not touch at a corner. This cell is water.\nThat is not possible, so C2 must be a water cell.",
      set: [[9,2]] },
    // 8
    { hint: "Suppose C1 is a water cell.\nThen C3, C4, C6 and C7 are ship parts, since column 3 has 4 ship cells. They must fill the open cells.\nThen D4, D3 and D6 are water cells, since ships may not touch at a corner. This cell is water.\nThen A7, E7, F7 and G7 are water cells, since row 7 has 1 ship cell. The rest is water.\nNow a rule is broken at D1, D2, D3, D4, D5, D6 and D7: Column 4 has 2 ship cells. The rest is water.\nThat is not possible, so C1 must be a ship part.",
      set: [[2,1]] },
    // 9
    { hint: "Suppose C6 is a water cell.\nThen C3, C4 and C7 are ship parts, since column 3 has 4 ship cells. They must fill the open cells.\nThen D4, D3 and D6 are water cells, since ships may not touch at a corner. This cell is water.\nThen A6, E6 and F6 are ship parts, since row 6 has 3 ship cells. They must fill the open cells.\nThen A7, E7, F7 and G7 are water cells, since row 7 has 1 ship cell. The rest is water.\nThen A1, A2, A3 and A4 are water cells, since column 1 has 1 ship cell. The rest is water.\nNow a rule is broken at D1, D2, D3, D4, D5, D6 and D7: Column 4 has 2 ship cells. The rest is water.\nThat is not possible, so C6 must be a ship part.",
      set: [[37,1]] },
    // 10
    { hint: "Suppose E7 is a ship part.\nThen A7, C7, F7 and G7 are water cells, since row 7 has 1 ship cell. The rest is water.\nThen C3 and C4 are ship parts, since column 3 has 4 ship cells. They must fill the open cells.\nThen D4, D3, D6 and F6 are water cells, since ships may not touch at a corner. This cell is water.\nThen A6 and E6 are ship parts, since row 6 has 3 ship cells. They must fill the open cells.\nThen A1, A2, A3 and A4 are water cells, since column 1 has 1 ship cell. The rest is water.\nNow a rule is broken at D1, D2, D3, D4, D5, D6 and D7: Column 4 has 2 ship cells. The rest is water.\nThat is not possible, so E7 must be a water cell.",
      set: [[46,2]] },
    // 11
    { hint: "Suppose D4 is a ship part.\nThen C3 and E3 are water cells, since ships may not touch at a corner. This cell is water.\nThen C4 and C7 are ship parts, since column 3 has 4 ship cells. They must fill the open cells.\nThen E1, E4 and E6 are ship parts, since column 5 has 3 ship cells. They must fill the open cells.\nThen D3, F3, D6 and F7 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at A3, B3, C3, D3, E3, F3 and G3: Row 3 has 3 ship cells. The rest is water.\nThat is not possible, so D4 must be a water cell.",
      set: [[24,2]] },
    // 12
    { hint: "Suppose D1 is a water cell.\nThen D3 and D6 are ship parts, since column 4 has 2 ship cells. They must fill the open cells.\nThen C4, E4 and C7 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at C1, C2, C3, C4, C5, C6 and C7: Column 3 has 4 ship cells. The rest is water.\nThat is not possible, so D1 must be a ship part.",
      set: [[3,1]] },
    // 13
    { hint: "Suppose C3 is a water cell.\nThen C4 and C7 are ship parts, since column 3 has 4 ship cells. They must fill the open cells.\nThen D3 and D6 are water cells, since ships may not touch at a corner. This cell is water.\nThen A7, F7 and G7 are water cells, since row 7 has 1 ship cell. The rest is water.\nNow a rule is broken at D1, D2, D3, D4, D5, D6 and D7: Column 4 has 2 ship cells. The rest is water.\nThat is not possible, so C3 must be a ship part.",
      set: [[16,1]] },
    // 14
    { hint: "Suppose F3 is a ship part.\nThen F1, F4, F6 and F7 are water cells, since column 6 has 1 ship cell. The rest is water.\nThen G2, E4 and G4 are water cells, since ships may not touch at a corner. This cell is water.\nThen A2 is a ship part, since row 2 has 1 ship cell. They must fill the open cells.\nThen A4 and C4 are ship parts, since row 4 has 2 ship cells. They must fill the open cells.\nNow a rule is broken at A1, A2, A3, A4, A5, A6 and A7: Column 1 has 1 ship cell. The rest is water.\nThat is not possible, so F3 must be a water cell.",
      set: [[19,2]] },
    // 15
    { hint: "Suppose E6 is a water cell.\nThen E1, E3 and E4 are ship parts, since column 5 has 3 ship cells. They must fill the open cells.\nThen D3 and F4 are water cells, since ships may not touch at a corner. This cell is water.\nThen D6 is a ship part, since column 4 has 2 ship cells. They must fill the open cells.\nThen C7 is a water cell, since ships may not touch at a corner. This cell is water.\nThen C4 is a ship part, since column 3 has 4 ship cells. They must fill the open cells.\nThen A4 and G4 are water cells, since row 4 has 2 ship cells. The rest is water.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be a ship part.",
      set: [[39,1]] },
    // 16
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[47,2]] },
    // 17
    { hint: "Suppose F4 is a ship part.\nThen F1 and F6 are water cells, since column 6 has 1 ship cell. The rest is water.\nThen E3 and G3 are water cells, since ships may not touch at a corner. This cell is water.\nThen A3 and D3 are ship parts, since row 3 has 3 ship cells. They must fill the open cells.\nThen A1, A2, A4, A6 and A7 are water cells, since column 1 has 1 ship cell. The rest is water.\nThen D6 is a water cell, since column 4 has 2 ship cells. The rest is water.\nThen E1 and E4 are ship parts, since column 5 has 3 ship cells. They must fill the open cells.\nThen C4 is a water cell, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at D3 and E4: Ships may not touch at a corner. This cell is water.\nThat is not possible, so F4 must be a water cell.",
      set: [[26,2]] },
    // 18
    { hint: "Suppose A6 is a ship part.\nThen D6 and F6 are water cells, since row 6 has 3 ship cells. The rest is water.\nThen A1, A2, A3, A4 and A7 are water cells, since column 1 has 1 ship cell. The rest is water.\nThen D3 is a ship part, since column 4 has 2 ship cells. They must fill the open cells.\nThen F1 is a ship part, since column 6 has 1 ship cell. They must fill the open cells.\nThen G2, C4 and E4 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at A2, B2, C2, D2, E2, F2 and G2: Row 2 has 1 ship cell. The rest is water.\nThat is not possible, so A6 must be a water cell.",
      set: [[35,2]] },
    // 19
    { hint: "Suppose A1 is a ship part.\nThen A2, A3, A4 and A7 are water cells, since column 1 has 1 ship cell. The rest is water.\nThen G2 is a ship part, since row 2 has 1 ship cell. They must fill the open cells.\nThen F1 is a water cell, since ships may not touch at a corner. This cell is water.\nThen F6 is a ship part, since column 6 has 1 ship cell. They must fill the open cells.\nThen G7 is a water cell, since ships may not touch at a corner. This cell is water.\nThen D6 is a water cell, since row 6 has 3 ship cells. The rest is water.\nThen C7 is a ship part, since row 7 has 1 ship cell. They must fill the open cells.\nThen C4 is a water cell, since column 3 has 4 ship cells. The rest is water.\nThen D3 is a ship part, since column 4 has 2 ship cells. They must fill the open cells.\nThen E4 is a water cell, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at A4, B4, C4, D4, E4, F4 and G4: Row 4 has 2 ship cells. The rest is water.\nThat is not possible, so A1 must be a water cell.",
      set: [[0,2]] },
    // 20
    { hint: "Suppose A3 is a ship part.\nThen A2, A4 and A7 are water cells, since column 1 has 1 ship cell. The rest is water.\nThen G2 is a ship part, since row 2 has 1 ship cell. They must fill the open cells.\nThen F1 is a water cell, since ships may not touch at a corner. This cell is water.\nThen E1 and G1 are ship parts, since row 1 has 4 ship cells. They must fill the open cells.\nThen F6 is a ship part, since column 6 has 1 ship cell. They must fill the open cells.\nThen G7 is a water cell, since ships may not touch at a corner. This cell is water.\nThen D6 is a water cell, since row 6 has 3 ship cells. The rest is water.\nThen C7 is a ship part, since row 7 has 1 ship cell. They must fill the open cells.\nThen C4 is a water cell, since column 3 has 4 ship cells. The rest is water.\nThen D3 is a ship part, since column 4 has 2 ship cells. They must fill the open cells.\nThen E4 is a water cell, since ships may not touch at a corner. This cell is water.\nThen E3 and G3 are water cells, since row 3 has 3 ship cells. The rest is water.\nNow a rule is broken at A4, B4, C4, D4, E4, F4 and G4: Row 4 has 2 ship cells. The rest is water.\nThat is not possible, so A3 must be a water cell.",
      set: [[14,2]] },
    // 21
    { hint: "Suppose E3 is a water cell.\nThen D3 and G3 are ship parts, since row 3 has 3 ship cells. They must fill the open cells.\nThen D6 is a water cell, since column 4 has 2 ship cells. The rest is water.\nThen E1 and E4 are ship parts, since column 5 has 3 ship cells. They must fill the open cells.\nThen C4 is a water cell, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at D3 and E4: Ships may not touch at a corner. This cell is water.\nThat is not possible, so E3 must be a ship part.",
      set: [[18,1]] },
    // 22
    { hint: "Suppose A7 is a ship part.\nThen C7 and G7 are water cells, since row 7 has 1 ship cell. The rest is water.\nThen A2 and A4 are water cells, since column 1 has 1 ship cell. The rest is water.\nThen C4 is a ship part, since column 3 has 4 ship cells. They must fill the open cells.\nThen D3 is a water cell, since ships may not touch at a corner. This cell is water.\nThen G2 is a ship part, since row 2 has 1 ship cell. They must fill the open cells.\nThen G3 is a ship part, since row 3 has 3 ship cells. They must fill the open cells.\nThen D6 is a ship part, since column 4 has 2 ship cells. They must fill the open cells.\nThen F1 is a water cell, since ships may not touch at a corner. This cell is water.\nThen E1 and G1 are ship parts, since row 1 has 4 ship cells. They must fill the open cells.\nThen F6 is a water cell, since row 6 has 3 ship cells. The rest is water.\nThen E4 is a water cell, since column 5 has 3 ship cells. The rest is water.\nNow a rule is broken at F1, F2, F3, F4, F5, F6 and F7: Column 6 has 1 ship cell. The rest is water.\nThat is not possible, so A7 must be a water cell.",
      set: [[42,2]] },
    // 23
    { hint: "Suppose E1 is a water cell.\nThen F1 and G1 are ship parts, since row 1 has 4 ship cells. They must fill the open cells.\nThen E4 is a ship part, since column 5 has 3 ship cells. They must fill the open cells.\nThen F6 is a water cell, since column 6 has 1 ship cell. The rest is water.\nThen G2 and D3 are water cells, since ships may not touch at a corner. This cell is water.\nThen A2 is a ship part, since row 2 has 1 ship cell. They must fill the open cells.\nThen G3 is a ship part, since row 3 has 3 ship cells. They must fill the open cells.\nThen D6 is a ship part, since row 6 has 3 ship cells. They must fill the open cells.\nThen A4 is a water cell, since column 1 has 1 ship cell. The rest is water.\nThen C7 is a water cell, since ships may not touch at a corner. This cell is water.\nThen G7 is a ship part, since row 7 has 1 ship cell. They must fill the open cells.\nThen C4 is a ship part, since column 3 has 4 ship cells. They must fill the open cells.\nThen G4 is a water cell, since column 7 has 3 ship cells. The rest is water.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a ship part.",
      set: [[4,1]] },
    // 24
    { hint: "Column 5 has 3 ship cells. The rest is water.",
      set: [[25,2]] },
    // 25
    { hint: "Suppose F1 is a water cell.\nThen G1 is a ship part, since row 1 has 4 ship cells. They must fill the open cells.\nThen F6 is a ship part, since column 6 has 1 ship cell. They must fill the open cells.\nThen G7 is a water cell, since ships may not touch at a corner. This cell is water.\nThen D6 is a water cell, since row 6 has 3 ship cells. The rest is water.\nThen C7 is a ship part, since row 7 has 1 ship cell. They must fill the open cells.\nThen C4 is a water cell, since column 3 has 4 ship cells. The rest is water.\nThen D3 is a ship part, since column 4 has 2 ship cells. They must fill the open cells.\nThen G3 is a water cell, since row 3 has 3 ship cells. The rest is water.\nThen A4 and G4 are ship parts, since row 4 has 2 ship cells. They must fill the open cells.\nThen A2 is a water cell, since column 1 has 1 ship cell. The rest is water.\nThen G2 is a ship part, since column 7 has 3 ship cells. They must fill the open cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a ship part.",
      set: [[5,1]] },
    // 26
    { hint: "Row 1 has 4 ship cells. The rest is water.",
      set: [[6,2]] },
    // 27
    { hint: "Column 6 has 1 ship cell. The rest is water.",
      set: [[40,2]] },
    // 28
    { hint: "Row 6 has 3 ship cells. They must fill the open cells.",
      set: [[38,1]] },
    // 29
    { hint: "Column 4 has 2 ship cells. The rest is water.",
      set: [[17,2]] },
    // 30
    { hint: "Row 3 has 3 ship cells. They must fill the open cells.",
      set: [[20,1]] },
    // 31
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[13,2]] },
    // 32
    { hint: "Row 2 has 1 ship cell. They must fill the open cells.",
      set: [[7,1]] },
    // 33
    { hint: "Column 1 has 1 ship cell. The rest is water.",
      set: [[21,2]] },
    // 34
    { hint: "Row 4 has 2 ship cells. They must fill the open cells.",
      set: [[23,1],[27,1]] },
    // 35
    { hint: "Column 3 has 4 ship cells. The rest is water.",
      set: [[44,2]] },
    // 36
    { hint: "Row 7 has 1 ship cell. They must fill the open cells.",
      set: [[48,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
