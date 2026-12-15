// Battleships, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('battleships', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoiYmF0dGxlc2hpcHMiLCJkIjp7Im4iOjksInIiOiIzLDIsNCwxLDQsMCwwLDQsMiIsImMiOiIyLDEsMywyLDQsMiwzLDEsMiIsImciOiIwMDAwMDAxMDAwMDAwMDAwMDAwMDIwMDEwMDAwMDAwMDAwMDIwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMjAwMDAwMTAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "Row 6 has no ship cells. The rest is water.",
      set: [[45,2],[46,2],[47,2],[48,2],[49,2],[50,2],[51,2],[52,2],[53,2]] },
    // 2
    { hint: "Row 7 has no ship cells. The rest is water.",
      set: [[54,2],[55,2],[56,2],[57,2],[58,2],[59,2],[60,2],[61,2],[62,2]] },
    // 3
    { hint: "Column 8 has 1 ship cell. The rest is water.",
      set: [[7,2],[16,2],[25,2],[34,2],[43,2],[79,2]] },
    // 4
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[14,2]] },
    // 5
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[13,2]] },
    // 6
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[15,2]] },
    // 7
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[31,2]] },
    // 8
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[33,2]] },
    // 9
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[78,2]] },
    // 10
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[80,2]] },
    // 11
    { hint: "Suppose D2 is a ship part.\nThen C1, E1 and E3 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at E1, E2, E3, E4, E5, E6, E7, E8 and E9: Column 5 has 4 ship cells. The rest is water.\nThat is not possible, so D2 must be a water cell.",
      set: [[12,2]] },
    // 12
    { hint: "Suppose B1 is a ship part.\nThen B2, B3, B4, B5 and B9 are water cells, since column 2 has 1 ship cell. The rest is water.\nThen A2 and C2 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at A2, B2, C2, D2, E2, F2, G2, H2 and I2: Row 2 has 2 ship cells. The rest is water.\nThat is not possible, so B1 must be a water cell.",
      set: [[1,2]] },
    // 13
    { hint: "Suppose D4 is a ship part.\nThen A4, B4, C4 and F4 are water cells, since row 4 has 1 ship cell. The rest is water.\nThen E3, C5 and E5 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at E1, E2, E3, E4, E5, E6, E7, E8 and E9: Column 5 has 4 ship cells. The rest is water.\nThat is not possible, so D4 must be a water cell.",
      set: [[30,2]] },
    // 14
    { hint: "Suppose B3 is a ship part.\nThen B2, B4, B5 and B9 are water cells, since column 2 has 1 ship cell. The rest is water.\nThen A2, C2, A4 and C4 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at A2, B2, C2, D2, E2, F2, G2, H2 and I2: Row 2 has 2 ship cells. The rest is water.\nThat is not possible, so B3 must be a water cell.",
      set: [[19,2]] },
    // 15
    { hint: "Suppose F4 is a ship part.\nThen A4, B4 and C4 are water cells, since row 4 has 1 ship cell. The rest is water.\nThen F1, F5, F8 and F9 are water cells, since column 6 has 2 ship cells. The rest is water.\nThen E3, G3, E5 and G5 are water cells, since ships may not touch at a corner. This cell is water.\nThen A3, D3 and I3 are ship parts, since row 3 has 4 ship cells. They must fill the open cells.\nNow a rule is broken at E1, E2, E3, E4, E5, E6, E7, E8 and E9: Column 5 has 4 ship cells. The rest is water.\nThat is not possible, so F4 must be a water cell.",
      set: [[32,2]] },
    // 16
    { hint: "Suppose B5 is a ship part.\nThen B2, B4 and B9 are water cells, since column 2 has 1 ship cell. The rest is water.\nThen A4 and C4 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at A4, B4, C4, D4, E4, F4, G4, H4 and I4: Row 4 has 1 ship cell. The rest is water.\nThat is not possible, so B5 must be a water cell.",
      set: [[37,2]] },
    // 17
    { hint: "No simple step is left. A ship part goes here.",
      set: [[3,1]] },
    // 18
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[11,2]] },
    // 19
    { hint: "Suppose D9 is a ship part.\nThen D3, D5 and D8 are water cells, since column 4 has 2 ship cells. The rest is water.\nThen C8 and E8 are water cells, since ships may not touch at a corner. This cell is water.\nThen E1, E3, E5 and E9 are ship parts, since column 5 has 4 ship cells. They must fill the open cells.\nThen F8 is a water cell, since ships may not touch at a corner. This cell is water.\nThen A1, C1, F1 and I1 are water cells, since row 1 has 3 ship cells. The rest is water.\nThen A8, G8 and I8 are ship parts, since row 8 has 4 ship cells. They must fill the open cells.\nThen A9, B9, C9 and F9 are water cells, since row 9 has 2 ship cells. The rest is water.\nNow a rule is broken at C1, C2, C3, C4, C5, C6, C7, C8 and C9: Column 3 has 3 ship cells. The rest is water.\nThat is not possible, so D9 must be a water cell.",
      set: [[75,2]] },
    // 20
    { hint: "Suppose D8 is a ship part.\nThen D3 and D5 are water cells, since column 4 has 2 ship cells. The rest is water.\nThen C9 and E9 are water cells, since ships may not touch at a corner. This cell is water.\nThen E1, E3, E5 and E8 are ship parts, since column 5 has 4 ship cells. They must fill the open cells.\nThen F9 is a water cell, since ships may not touch at a corner. This cell is water.\nThen A1, C1, F1 and I1 are water cells, since row 1 has 3 ship cells. The rest is water.\nThen A9 and B9 are ship parts, since row 9 has 2 ship cells. They must fill the open cells.\nThen B2 and B4 are water cells, since column 2 has 1 ship cell. The rest is water.\nThen C4, C5 and C8 are ship parts, since column 3 has 3 ship cells. They must fill the open cells.\nThen A8 is a water cell, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at C8 and B9: Ships may not touch at a corner. This cell is water.\nThat is not possible, so D8 must be a water cell.",
      set: [[66,2]] },
    // 21
    { hint: "Suppose C4 is a ship part.\nThen A4 and B4 are water cells, since row 4 has 1 ship cell. The rest is water.\nThen D3 and D5 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at D1, D2, D3, D4, D5, D6, D7, D8 and D9: Column 4 has 2 ship cells. The rest is water.\nThat is not possible, so C4 must be a water cell.",
      set: [[29,2]] },
    // 22
    { hint: "Suppose A3 is a ship part.\nThen B2 and B4 are water cells, since ships may not touch at a corner. This cell is water.\nThen A2 and I2 are ship parts, since row 2 has 2 ship cells. They must fill the open cells.\nThen A4 is a ship part, since row 4 has 1 ship cell. They must fill the open cells.\nNow a rule is broken at A1, A2, A3, A4, A5, A6, A7, A8 and A9: Column 1 has 2 ship cells. The rest is water.\nThat is not possible, so A3 must be a water cell.",
      set: [[18,2]] },
    // 23
    { hint: "Suppose C9 is a water cell.\nThen C1, C5 and C8 are ship parts, since column 3 has 3 ship cells. They must fill the open cells.\nThen B2, B4 and B9 are water cells, since ships may not touch at a corner. This cell is water.\nThen A1, E1, F1 and I1 are water cells, since row 1 has 3 ship cells. The rest is water.\nThen A2 and I2 are ship parts, since row 2 has 2 ship cells. They must fill the open cells.\nThen A4 is a ship part, since row 4 has 1 ship cell. They must fill the open cells.\nThen A5, A8 and A9 are water cells, since column 1 has 2 ship cells. The rest is water.\nNow a rule is broken at B1, B2, B3, B4, B5, B6, B7, B8 and B9: Column 2 has 1 ship cell. The rest is water.\nThat is not possible, so C9 must be a ship part.",
      set: [[74,1]] },
    // 24
    { hint: "Suppose F9 is a ship part.\nThen A9, B9 and E9 are water cells, since row 9 has 2 ship cells. The rest is water.\nThen E1, E3, E5 and E8 are ship parts, since column 5 has 4 ship cells. They must fill the open cells.\nThen F1, F5 and F8 are water cells, since column 6 has 2 ship cells. The rest is water.\nNow a rule is broken at E8 and F9: Ships may not touch at a corner. This cell is water.\nThat is not possible, so F9 must be a water cell.",
      set: [[77,2]] },
    // 25
    { hint: "Suppose A1 is a ship part.\nThen C1, E1, F1 and I1 are water cells, since row 1 has 3 ship cells. The rest is water.\nThen C5 and C8 are ship parts, since column 3 has 3 ship cells. They must fill the open cells.\nThen E3, E5, E8 and E9 are ship parts, since column 5 has 4 ship cells. They must fill the open cells.\nThen B2, B4, B9 and F8 are water cells, since ships may not touch at a corner. This cell is water.\nThen A2 and I2 are ship parts, since row 2 has 2 ship cells. They must fill the open cells.\nThen A4 is a ship part, since row 4 has 1 ship cell. They must fill the open cells.\nThen A9 is a water cell, since row 9 has 2 ship cells. The rest is water.\nNow a rule is broken at A1, A2, A3, A4, A5, A6, A7, A8 and A9: Column 1 has 2 ship cells. The rest is water.\nThat is not possible, so A1 must be a water cell.",
      set: [[0,2]] },
    // 26
    { hint: "Suppose B9 is a ship part.\nThen A9 and E9 are water cells, since row 9 has 2 ship cells. The rest is water.\nThen B2 and B4 are water cells, since column 2 has 1 ship cell. The rest is water.\nThen E1, E3, E5 and E8 are ship parts, since column 5 has 4 ship cells. They must fill the open cells.\nThen A8 and C8 are water cells, since ships may not touch at a corner. This cell is water.\nThen C1, F1 and I1 are water cells, since row 1 has 3 ship cells. The rest is water.\nThen A2 and I2 are ship parts, since row 2 has 2 ship cells. They must fill the open cells.\nThen A4 is a ship part, since row 4 has 1 ship cell. They must fill the open cells.\nThen A5 is a water cell, since column 1 has 2 ship cells. The rest is water.\nNow a rule is broken at C1, C2, C3, C4, C5, C6, C7, C8 and C9: Column 3 has 3 ship cells. The rest is water.\nThat is not possible, so B9 must be a water cell.",
      set: [[73,2]] },
    // 27
    { hint: "Suppose C8 is a water cell.\nThen C1 and C5 are ship parts, since column 3 has 3 ship cells. They must fill the open cells.\nThen B2 and B4 are water cells, since ships may not touch at a corner. This cell is water.\nThen E1, F1 and I1 are water cells, since row 1 has 3 ship cells. The rest is water.\nThen A2 and I2 are ship parts, since row 2 has 2 ship cells. They must fill the open cells.\nThen A4 is a ship part, since row 4 has 1 ship cell. They must fill the open cells.\nThen A5, A8 and A9 are water cells, since column 1 has 2 ship cells. The rest is water.\nNow a rule is broken at B1, B2, B3, B4, B5, B6, B7, B8 and B9: Column 2 has 1 ship cell. The rest is water.\nThat is not possible, so C8 must be a ship part.",
      set: [[65,1]] },
    // 28
    { hint: "Suppose E3 is a water cell.\nThen D3, G3 and I3 are ship parts, since row 3 has 4 ship cells. They must fill the open cells.\nThen D5 is a water cell, since column 4 has 2 ship cells. The rest is water.\nThen E1, E5, E8 and E9 are ship parts, since column 5 has 4 ship cells. They must fill the open cells.\nThen F8 is a water cell, since ships may not touch at a corner. This cell is water.\nThen C1, F1 and I1 are water cells, since row 1 has 3 ship cells. The rest is water.\nThen A9 is a water cell, since row 9 has 2 ship cells. The rest is water.\nThen C5 is a ship part, since column 3 has 3 ship cells. They must fill the open cells.\nThen F5 is a ship part, since column 6 has 2 ship cells. They must fill the open cells.\nThen B4 is a water cell, since ships may not touch at a corner. This cell is water.\nThen A4 is a ship part, since row 4 has 1 ship cell. They must fill the open cells.\nThen B2 is a ship part, since column 2 has 1 ship cell. They must fill the open cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a ship part.",
      set: [[22,1]] },
    // 29
    { hint: "Suppose C1 is a ship part.\nThen E1, F1 and I1 are water cells, since row 1 has 3 ship cells. The rest is water.\nThen C5 is a water cell, since column 3 has 3 ship cells. The rest is water.\nThen E5, E8 and E9 are ship parts, since column 5 has 4 ship cells. They must fill the open cells.\nThen B2 and F8 are water cells, since ships may not touch at a corner. This cell is water.\nThen A2 and I2 are ship parts, since row 2 has 2 ship cells. They must fill the open cells.\nThen A9 is a water cell, since row 9 has 2 ship cells. The rest is water.\nThen B4 is a ship part, since column 2 has 1 ship cell. They must fill the open cells.\nThen F5 is a ship part, since column 6 has 2 ship cells. They must fill the open cells.\nThen A5 is a water cell, since ships may not touch at a corner. This cell is water.\nThen A4 is a water cell, since row 4 has 1 ship cell. The rest is water.\nThen A8 is a ship part, since column 1 has 2 ship cells. They must fill the open cells.\nThen G8 and I8 are water cells, since row 8 has 4 ship cells. The rest is water.\nThen G3 and G5 are ship parts, since column 7 has 3 ship cells. They must fill the open cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a water cell.",
      set: [[2,2]] },
    // 30
    { hint: "Column 3 has 3 ship cells. They must fill the open cells.",
      set: [[38,1]] },
    // 31
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[28,2]] },
    // 32
    { hint: "Row 4 has 1 ship cell. They must fill the open cells.",
      set: [[27,1]] },
    // 33
    { hint: "Column 2 has 1 ship cell. They must fill the open cells.",
      set: [[10,1]] },
    // 34
    { hint: "Suppose F8 is a ship part.\nThen F1 and F5 are water cells, since column 6 has 2 ship cells. The rest is water.\nThen E9 is a water cell, since ships may not touch at a corner. This cell is water.\nThen A9 is a ship part, since row 9 has 2 ship cells. They must fill the open cells.\nThen A2, A5 and A8 are water cells, since column 1 has 2 ship cells. The rest is water.\nThen E1, E5 and E8 are ship parts, since column 5 has 4 ship cells. They must fill the open cells.\nThen I1 is a water cell, since row 1 has 3 ship cells. The rest is water.\nThen I2 is a ship part, since row 2 has 2 ship cells. They must fill the open cells.\nThen G8 and I8 are water cells, since row 8 has 4 ship cells. The rest is water.\nThen G3 and G5 are ship parts, since column 7 has 3 ship cells. They must fill the open cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F8 must be a water cell.",
      set: [[68,2]] },
    // 35
    { hint: "Suppose A9 is a ship part.\nThen E9 is a water cell, since row 9 has 2 ship cells. The rest is water.\nThen A2, A5 and A8 are water cells, since column 1 has 2 ship cells. The rest is water.\nThen E1, E5 and E8 are ship parts, since column 5 has 4 ship cells. They must fill the open cells.\nThen F1 and I1 are water cells, since row 1 has 3 ship cells. The rest is water.\nThen I2 is a ship part, since row 2 has 2 ship cells. They must fill the open cells.\nThen F5 is a ship part, since column 6 has 2 ship cells. They must fill the open cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A9 must be a water cell.",
      set: [[72,2]] },
    // 36
    { hint: "Row 9 has 2 ship cells. They must fill the open cells.",
      set: [[76,1]] },
    // 37
    { hint: "No simple step is left. A ship part goes here.",
      set: [[4,1]] },
    // 38
    { hint: "Row 1 has 3 ship cells. The rest is water.",
      set: [[5,2],[8,2]] },
    // 39
    { hint: "Column 6 has 2 ship cells. They must fill the open cells.",
      set: [[41,1]] },
    // 40
    { hint: "No simple step is left. A ship part goes here.",
      set: [[9,1]] },
    // 41
    { hint: "Row 2 has 2 ship cells. The rest is water.",
      set: [[17,2]] },
    // 42
    { hint: "Column 1 has 2 ship cells. The rest is water.",
      set: [[36,2],[63,2]] },
    // 43
    { hint: "Suppose E5 is a water cell.\nThen E8 is a ship part, since column 5 has 4 ship cells. They must fill the open cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a ship part.",
      set: [[40,1]] },
    // 44
    { hint: "Column 5 has 4 ship cells. The rest is water.",
      set: [[67,2]] },
    // 45
    { hint: "Row 8 has 4 ship cells. They must fill the open cells.",
      set: [[69,1],[71,1]] },
    // 46
    { hint: "Suppose G3 is a water cell.\nThen D3 and I3 are ship parts, since row 3 has 4 ship cells. They must fill the open cells.\nThen D5 is a water cell, since column 4 has 2 ship cells. The rest is water.\nThen G5 is a ship part, since column 7 has 3 ship cells. They must fill the open cells.\nThen I5 is a water cell, since column 9 has 2 ship cells. The rest is water.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G3 must be a ship part.",
      set: [[24,1]] },
    // 47
    { hint: "Column 7 has 3 ship cells. The rest is water.",
      set: [[42,2]] },
    // 48
    { hint: "Suppose D3 is a ship part.\nThen I3 is a water cell, since row 3 has 4 ship cells. The rest is water.\nThen D5 is a water cell, since column 4 has 2 ship cells. The rest is water.\nThen I5 is a ship part, since column 9 has 2 ship cells. They must fill the open cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a water cell.",
      set: [[21,2]] },
    // 49
    { hint: "Row 3 has 4 ship cells. They must fill the open cells.",
      set: [[26,1]] },
    // 50
    { hint: "Column 4 has 2 ship cells. They must fill the open cells.",
      set: [[39,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
