// Minesweeper Battleships, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('minesweeper-battleships', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoibWluZXN3ZWVwZXItYmF0dGxlc2hpcHMiLCJkIjp7Im4iOjksImciOiIuLi4yLi4xLjEuLjIuLi4uMy4zLi4zLi4xLi4uLi4uLi4uMi4uMTEuLjMuLi4uLjIuLi4uLi4uLi4uLi4uNC4uLi4uLjIuLi4uLjQuLi4xMi4ifX0',
  steps: [
    // 1
    { hint: "Suppose C7 is a ship part.\nThen B6, D6, B8 and D8 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at C9: This 4 already has its 4 ship parts around it. The other cells are water.\nThat is not possible, so C7 must be a water cell.",
      set: [[56,2]] },
    // 2
    { hint: "Suppose C8 is a ship part.\nThen B7, D7, B9 and D9 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at C9: This 4 already has its 4 ship parts around it. The other cells are water.\nThat is not possible, so C8 must be a water cell.",
      set: [[65,2]] },
    // 3
    { hint: "This 4 needs a ship part in every open cell around it.",
      set: [[64,1],[66,1],[73,1],[75,1]] },
    // 4
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[54,2]] },
    // 5
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[58,2]] },
    // 6
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[63,2]] },
    // 7
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[72,2]] },
    // 8
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[76,2]] },
    // 9
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[67,2]] },
    // 10
    { hint: "Suppose H8 is a ship part.\nThen G8 and F9 are water cells, since this 1 already has its 1 ship part around it. The other cells are water.\nThen G7, I7 and I9 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at F8: This 2 already has its 2 ship parts around it. The other cells are water.\nThat is not possible, so H8 must be a water cell.",
      set: [[70,2]] },
    // 11
    { hint: "Suppose F2 is a ship part.\nThen F1, H1 and G2 are water cells, since this 1 already has its 1 ship part around it. The other cells are water.\nThen I2 is a ship part, since this 1 needs a ship part in every open cell around it.\nThen H3 and I3 are ship parts, since this 3 needs a ship part in every open cell around it.\nNow a rule is broken at G3: This 1 already has its 1 ship part around it. The other cells are water.\nThat is not possible, so F2 must be a water cell.",
      set: [[14,2]] },
    // 12
    { hint: "Suppose F3 is a ship part.\nThen G2, H3, F4 and G4 are water cells, since this 1 already has its 1 ship part around it. The other cells are water.\nThen E2 and E4 are water cells, since ships may not touch at a corner. This cell is water.\nThen H1, I2 and I3 are ship parts, since this 3 needs a ship part in every open cell around it.\nNow a rule is broken at H1 and I2: Ships may not touch at a corner. This cell is water.\nThat is not possible, so F3 must be a water cell.",
      set: [[23,2]] },
    // 13
    { hint: "Suppose F4 is a ship part.\nThen G2, H3 and G4 are water cells, since this 1 already has its 1 ship part around it. The other cells are water.\nThen E3, E5 and G5 are water cells, since ships may not touch at a corner. This cell is water.\nThen H1, I2 and I3 are ship parts, since this 3 needs a ship part in every open cell around it.\nNow a rule is broken at H1 and I2: Ships may not touch at a corner. This cell is water.\nThat is not possible, so F4 must be a water cell.",
      set: [[32,2]] },
    // 14
    { hint: "Suppose G4 is a ship part.\nThen G2 and H3 are water cells, since this 1 already has its 1 ship part around it. The other cells are water.\nThen H5 is a water cell, since ships may not touch at a corner. This cell is water.\nThen H1, I2 and I3 are ship parts, since this 3 needs a ship part in every open cell around it.\nThen I4, G5 and I5 are water cells, since this 2 already has its 2 ship parts around it. The other cells are water.\nNow a rule is broken at H1 and I2: Ships may not touch at a corner. This cell is water.\nThat is not possible, so G4 must be a water cell.",
      set: [[33,2]] },
    // 15
    { hint: "Suppose F1 is a ship part.\nThen H1 and G2 are water cells, since this 1 already has its 1 ship part around it. The other cells are water.\nThen I2 is a ship part, since this 1 needs a ship part in every open cell around it.\nThen H3 and I3 are ship parts, since this 3 needs a ship part in every open cell around it.\nThen I4, G5, H5 and I5 are water cells, since this 2 already has its 2 ship parts around it. The other cells are water.\nThen E2 is a water cell, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at I2 and H3: Ships may not touch at a corner. This cell is water.\nThat is not possible, so F1 must be a water cell.",
      set: [[5,2]] },
    // 16
    { hint: "Suppose A5 is a ship part.\nThen A4, B4, C4, A6 and B6 are water cells, since this 1 already has its 1 ship part around it. The other cells are water.\nThen A2, B2 and B3 are ship parts, since this 3 needs a ship part in every open cell around it.\nThen A1, B1 and C1 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at A2 and B3: Ships may not touch at a corner. This cell is water.\nThat is not possible, so A5 must be a water cell.",
      set: [[36,2]] },
    // 17
    { hint: "Suppose C3 is a ship part.\nThen B2, D2, B4 and D4 are water cells, since ships may not touch at a corner. This cell is water.\nThen A2, B3 and A4 are ship parts, since this 3 needs a ship part in every open cell around it.\nThen C4, A6 and B6 are water cells, since this 1 already has its 1 ship part around it. The other cells are water.\nThen B1 is a water cell, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at A2 and B3: Ships may not touch at a corner. This cell is water.\nThat is not possible, so C3 must be a water cell.",
      set: [[20,2]] },
    // 18
    { hint: "Suppose C4 is a ship part.\nThen A4, B4, A6 and B6 are water cells, since this 1 already has its 1 ship part around it. The other cells are water.\nThen D4, D5 and D6 are water cells, since this 1 already has its 1 ship part around it. The other cells are water.\nThen B7 and D7 are ship parts, since this 2 needs a ship part in every open cell around it.\nThen B3 and E6 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at A3: This 3 already has its 3 ship parts around it. The other cells are water.\nThat is not possible, so C4 must be a water cell.",
      set: [[29,2]] },
    // 19
    { hint: "Suppose A6 is a ship part.\nThen A4, B4 and B6 are water cells, since this 1 already has its 1 ship part around it. The other cells are water.\nThen B7 is a water cell, since ships may not touch at a corner. This cell is water.\nThen A2, B2 and B3 are ship parts, since this 3 needs a ship part in every open cell around it.\nThen A1, B1 and C1 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at A2 and B3: Ships may not touch at a corner. This cell is water.\nThat is not possible, so A6 must be a water cell.",
      set: [[45,2]] },
    // 20
    { hint: "Suppose B6 is a ship part.\nThen A4 and B4 are water cells, since this 1 already has its 1 ship part around it. The other cells are water.\nThen D4, D5 and D6 are water cells, since this 1 already has its 1 ship part around it. The other cells are water.\nThen A2, B2 and B3 are ship parts, since this 3 needs a ship part in every open cell around it.\nThen A1, B1 and C1 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at A2 and B3: Ships may not touch at a corner. This cell is water.\nThat is not possible, so B6 must be a water cell.",
      set: [[46,2]] },
    // 21
    { hint: "Suppose D5 is a ship part.\nThen B4, D4 and D6 are water cells, since this 1 already has its 1 ship part around it. The other cells are water.\nThen E4 and E6 are water cells, since ships may not touch at a corner. This cell is water.\nThen D2, E2 and E3 are ship parts, since this 3 needs a ship part in every open cell around it.\nThen A4 is a ship part, since this 1 needs a ship part in every open cell around it.\nThen C1 and E1 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at D2 and E3: Ships may not touch at a corner. This cell is water.\nThat is not possible, so D5 must be a water cell.",
      set: [[39,2]] },
    // 22
    { hint: "Suppose F7 is a ship part.\nThen E6, G6 and G8 are water cells, since ships may not touch at a corner. This cell is water.\nThen F9 is a ship part, since this 1 needs a ship part in every open cell around it.\nThen I8 and I9 are ship parts, since this 2 needs a ship part in every open cell around it.\nThen G7 is a water cell, since this 2 already has its 2 ship parts around it. The other cells are water.\nThen H6, I6 and I7 are ship parts, since this 4 needs a ship part in every open cell around it.\nThen G5, H5 and I5 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at H6 and I7: Ships may not touch at a corner. This cell is water.\nThat is not possible, so F7 must be a water cell.",
      set: [[59,2]] },
    // 23
    { hint: "Suppose G7 is a water cell.\nThen G8 and F9 are ship parts, since this 2 needs a ship part in every open cell around it.\nNow a rule is broken at G9: This 1 already has its 1 ship part around it. The other cells are water.\nThat is not possible, so G7 must be a ship part.",
      set: [[60,1]] },
    // 24
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[50,2]] },
    // 25
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[52,2]] },
    // 26
    { hint: "Suppose B3 is a ship part.\nThen A2 and A4 are water cells, since ships may not touch at a corner. This cell is water.\nThen B2 and B4 are ship parts, since this 3 needs a ship part in every open cell around it.\nThen D4 and D6 are water cells, since this 1 already has its 1 ship part around it. The other cells are water.\nThen B7 and D7 are ship parts, since this 2 needs a ship part in every open cell around it.\nThen A1, C1 and E6 are water cells, since ships may not touch at a corner. This cell is water.\nThen B1 and D2 are water cells, since this 2 already has its 2 ship parts around it. The other cells are water.\nThen E2, E3 and E4 are ship parts, since this 3 needs a ship part in every open cell around it.\nThen E1 is a ship part, since this 2 needs a ship part in every open cell around it.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a water cell.",
      set: [[19,2]] },
    // 27
    { hint: "Suppose A2 is a water cell.\nThen B2, A4 and B4 are ship parts, since this 3 needs a ship part in every open cell around it.\nNow a rule is broken at B5: This 1 already has its 1 ship part around it. The other cells are water.\nThat is not possible, so A2 must be a ship part.",
      set: [[9,1]] },
    // 28
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[1,2]] },
    // 29
    { hint: "Suppose C1 is a ship part.\nThen B2 and D2 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at C2: This 2 already has its 2 ship parts around it. The other cells are water.\nThat is not possible, so C1 must be a water cell.",
      set: [[2,2]] },
    // 30
    { hint: "This 2 needs a ship part in every open cell around it.",
      set: [[10,1],[12,1]] },
    // 31
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[0,2]] },
    // 32
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[4,2]] },
    // 33
    { hint: "This 2 needs a ship part in every open cell around it.",
      set: [[13,1]] },
    // 34
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[22,2]] },
    // 35
    { hint: "Suppose D4 is a ship part.\nThen E4 is a water cell, since this 3 already has its 3 ship parts around it. The other cells are water.\nThen B4 and D6 are water cells, since this 1 already has its 1 ship part around it. The other cells are water.\nThen B7 and D7 are ship parts, since this 2 needs a ship part in every open cell around it.\nThen E5 and E6 are water cells, since ships may not touch at a corner. This cell is water.\nThen A4 is a ship part, since this 3 needs a ship part in every open cell around it.\nNow a rule is broken at F5: This 3 already has its 3 ship parts around it. The other cells are water.\nThat is not possible, so D4 must be a water cell.",
      set: [[30,2]] },
    // 36
    { hint: "This 3 needs a ship part in every open cell around it.",
      set: [[31,1]] },
    // 37
    { hint: "Suppose E6 is a ship part.\nThen D7 is a water cell, since ships may not touch at a corner. This cell is water.\nThen D6 and B7 are ship parts, since this 2 needs a ship part in every open cell around it.\nThen E5 is a water cell, since ships may not touch at a corner. This cell is water.\nThen B4 is a water cell, since this 1 already has its 1 ship part around it. The other cells are water.\nThen A4 is a ship part, since this 3 needs a ship part in every open cell around it.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be a water cell.",
      set: [[49,2]] },
    // 38
    { hint: "Suppose H1 is a ship part.\nThen G2 is a water cell, since this 1 already has its 1 ship part around it. The other cells are water.\nThen I2 is a water cell, since this 1 already has its 1 ship part around it. The other cells are water.\nThen H3 and I3 are ship parts, since this 3 needs a ship part in every open cell around it.\nThen I4, G5, H5 and I5 are water cells, since this 2 already has its 2 ship parts around it. The other cells are water.\nThen E5 and G6 are ship parts, since this 3 needs a ship part in every open cell around it.\nThen D6 is a water cell, since ships may not touch at a corner. This cell is water.\nThen B4 is a ship part, since this 1 needs a ship part in every open cell around it.\nThen B7 and D7 are ship parts, since this 2 needs a ship part in every open cell around it.\nThen A4 is a water cell, since this 3 already has its 3 ship parts around it. The other cells are water.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H1 must be a water cell.",
      set: [[7,2]] },
    // 39
    { hint: "This 1 needs a ship part in every open cell around it.",
      set: [[15,1]] },
    // 40
    { hint: "This 1 needs a ship part in every open cell around it.",
      set: [[17,1]] },
    // 41
    { hint: "This 1 already has its 1 ship part around it. The other cells are water.",
      set: [[25,2]] },
    // 42
    { hint: "This 3 needs a ship part in every open cell around it.",
      set: [[26,1]] },
    // 43
    { hint: "Suppose H5 is a ship part.\nThen I4, G5 and I5 are water cells, since this 2 already has its 2 ship parts around it. The other cells are water.\nThen E5 and G6 are ship parts, since this 3 needs a ship part in every open cell around it.\nThen D6 is a water cell, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at H5 and G6: Ships may not touch at a corner. This cell is water.\nThat is not possible, so H5 must be a water cell.",
      set: [[43,2]] },
    // 44
    { hint: "Suppose I4 is a ship part.\nThen G5 and I5 are water cells, since this 2 already has its 2 ship parts around it. The other cells are water.\nThen E5 and G6 are ship parts, since this 3 needs a ship part in every open cell around it.\nThen D6 is a water cell, since ships may not touch at a corner. This cell is water.\nThen B4 is a ship part, since this 1 needs a ship part in every open cell around it.\nThen B7 and D7 are ship parts, since this 2 needs a ship part in every open cell around it.\nThen A4 is a water cell, since this 3 already has its 3 ship parts around it. The other cells are water.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I4 must be a water cell.",
      set: [[35,2]] },
    // 45
    { hint: "Suppose E5 is a ship part.\nThen D6 is a water cell, since ships may not touch at a corner. This cell is water.\nThen B4 is a ship part, since this 1 needs a ship part in every open cell around it.\nThen B7 and D7 are ship parts, since this 2 needs a ship part in every open cell around it.\nThen A4 is a water cell, since this 3 already has its 3 ship parts around it. The other cells are water.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a water cell.",
      set: [[40,2]] },
    // 46
    { hint: "This 3 needs a ship part in every open cell around it.",
      set: [[42,1],[51,1]] },
    // 47
    { hint: "This 2 already has its 2 ship parts around it. The other cells are water.",
      set: [[44,2]] },
    // 48
    { hint: "Suppose B7 is a water cell.\nThen D6 and D7 are ship parts, since this 2 needs a ship part in every open cell around it.\nThen B4 is a water cell, since this 1 already has its 1 ship part around it. The other cells are water.\nThen A4 is a ship part, since this 3 needs a ship part in every open cell around it.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B7 must be a ship part.",
      set: [[55,1]] },
    // 49
    { hint: "Suppose A4 is a ship part.\nThen B4 is a water cell, since this 3 already has its 3 ship parts around it. The other cells are water.\nThen D6 is a ship part, since this 1 needs a ship part in every open cell around it.\nThen D7 is a water cell, since this 2 already has its 2 ship parts around it. The other cells are water.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a water cell.",
      set: [[27,2]] },
    // 50
    { hint: "This 3 needs a ship part in every open cell around it.",
      set: [[28,1]] },
    // 51
    { hint: "This 1 already has its 1 ship part around it. The other cells are water.",
      set: [[48,2]] },
    // 52
    { hint: "This 2 needs a ship part in every open cell around it.",
      set: [[57,1]] },
    // 53
    { hint: "Suppose G8 is a water cell.\nThen F9 is a ship part, since this 2 needs a ship part in every open cell around it.\nThen I8 and I9 are ship parts, since this 2 needs a ship part in every open cell around it.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G8 must be a ship part.",
      set: [[69,1]] },
    // 54
    { hint: "This 2 already has its 2 ship parts around it. The other cells are water.",
      set: [[77,2]] },
    // 55
    { hint: "Suppose I6 is a ship part.\nThen I7 and I8 are water cells, since this 4 already has its 4 ship parts around it. The other cells are water.\nThen I9 is a ship part, since this 2 needs a ship part in every open cell around it.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I6 must be a water cell.",
      set: [[53,2]] },
    // 56
    { hint: "Suppose I7 is a ship part.\nThen I8 is a water cell, since this 4 already has its 4 ship parts around it. The other cells are water.\nThen I9 is a ship part, since this 2 needs a ship part in every open cell around it.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I7 must be a water cell.",
      set: [[62,2]] },
    // 57
    { hint: "This 4 needs a ship part in every open cell around it.",
      set: [[71,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
