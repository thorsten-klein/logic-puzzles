// Minesweeper Battleships, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('minesweeper-battleships', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoibWluZXN3ZWVwZXItYmF0dGxlc2hpcHMiLCJkIjp7Im4iOjEwLCJnIjoiLjEuLi4uLjMuLi4uMi4uMi4uLjMxLjIuLi4uNC4zLjMuMi4uLjIuLi4zLi4uLi4uLi4xLi4uLjIuLi4uLi4uMy4zLi4uLi4uMi4uMi4uMTAuLi4uNDMxLi4wLi4uLi4uLi4uLiJ9fQ',
  steps: [
    // 1
    { hint: "This 0 already has its 0 ship parts around it. The other cells are water.",
      set: [[68,2],[69,2],[88,2]] },
    // 2
    { hint: "This 0 already has its 0 ship parts around it. The other cells are water.",
      set: [[98,2],[99,2]] },
    // 3
    { hint: "Suppose I1 is a water cell.\nThen J1, I2 and I3 are ship parts, since this 3 needs a ship part in every open cell around it.\nNow a rule is broken at J1 and I2: Ships may not touch at a corner. This cell is water.\nThat is not possible, so I1 must be a ship part.",
      set: [[8,1]] },
    // 4
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[17,2]] },
    // 5
    { hint: "Suppose I3 is a water cell.\nThen J1 and I2 are ship parts, since this 3 needs a ship part in every open cell around it.\nThen I4 and J4 are ship parts, since this 3 needs a ship part in every open cell around it.\nNow a rule is broken at J1 and I2: Ships may not touch at a corner. This cell is water.\nThat is not possible, so I3 must be a ship part.",
      set: [[28,1]] },
    // 6
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[39,2]] },
    // 7
    { hint: "This 3 needs a ship part in every open cell around it.",
      set: [[18,1],[38,1]] },
    // 8
    { hint: "This 3 already has its 3 ship parts around it. The other cells are water.",
      set: [[9,2]] },
    // 9
    { hint: "This 2 already has its 2 ship parts around it. The other cells are water.",
      set: [[26,2],[36,2],[46,2],[47,2],[48,2]] },
    // 10
    { hint: "This 4 needs a ship part in every open cell around it.",
      set: [[16,1]] },
    // 11
    { hint: "This 3 already has its 3 ship parts around it. The other cells are water.",
      set: [[6,2]] },
    // 12
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[5,2]] },
    // 13
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[25,2]] },
    // 14
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[49,2]] },
    // 15
    { hint: "Suppose G8 is a ship part.\nThen H8, H9, F10, G10 and H10 are water cells, since this 1 already has its 1 ship part around it. The other cells are water.\nThen H7 is a water cell, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at I8: This 1 already has its 1 ship part around it. The other cells are water.\nThat is not possible, so G8 must be a water cell.",
      set: [[76,2]] },
    // 16
    { hint: "Suppose E10 is a water cell.\nThen E8, F10 and G10 are ship parts, since this 3 needs a ship part in every open cell around it.\nNow a rule is broken at G9: This 1 already has its 1 ship part around it. The other cells are water.\nThat is not possible, so E10 must be a ship part.",
      set: [[94,1]] },
    // 17
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[83,2]] },
    // 18
    { hint: "Suppose C9 is a ship part.\nThen B8, D8, B10 and D10 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at E9: This 4 already has its 4 ship parts around it. The other cells are water.\nThat is not possible, so C9 must be a water cell.",
      set: [[82,2]] },
    // 19
    { hint: "Suppose F5 is a ship part.\nThen E4, E6 and G6 are water cells, since ships may not touch at a corner. This cell is water.\nThen E7, G7 and E8 are ship parts, since this 3 needs a ship part in every open cell around it.\nNow a rule is broken at F8: This 2 already has its 2 ship parts around it. The other cells are water.\nThat is not possible, so F5 must be a water cell.",
      set: [[45,2]] },
    // 20
    { hint: "Suppose E8 is a water cell.\nThen E7 and G7 are ship parts, since this 2 needs a ship part in every open cell around it.\nThen D8, D10 and F10 are ship parts, since this 4 needs a ship part in every open cell around it.\nThen G10 is a ship part, since this 3 needs a ship part in every open cell around it.\nNow a rule is broken at G9: This 1 already has its 1 ship part around it. The other cells are water.\nThat is not possible, so E8 must be a ship part.",
      set: [[74,1]] },
    // 21
    { hint: "Suppose H9 is a ship part.\nThen H7 and H8 are water cells, since this 1 already has its 1 ship part around it. The other cells are water.\nThen F10, G10 and H10 are water cells, since this 1 already has its 1 ship part around it. The other cells are water.\nThen D8 and D10 are ship parts, since this 4 needs a ship part in every open cell around it.\nNow a rule is broken at F9: This 3 already has its 3 ship parts around it. The other cells are water.\nThat is not possible, so H9 must be a water cell.",
      set: [[87,2]] },
    // 22
    { hint: "Suppose H10 is a ship part.\nThen H8, F10 and G10 are water cells, since this 1 already has its 1 ship part around it. The other cells are water.\nThen H7 is a ship part, since this 1 needs a ship part in every open cell around it.\nThen D8 and D10 are ship parts, since this 4 needs a ship part in every open cell around it.\nNow a rule is broken at F9: This 3 already has its 3 ship parts around it. The other cells are water.\nThat is not possible, so H10 must be a water cell.",
      set: [[97,2]] },
    // 23
    { hint: "Suppose H7 is a water cell.\nThen H8 is a ship part, since this 1 needs a ship part in every open cell around it.\nThen F10 and G10 are water cells, since this 1 already has its 1 ship part around it. The other cells are water.\nThen G7 is a water cell, since ships may not touch at a corner. This cell is water.\nThen E7 is a ship part, since this 2 needs a ship part in every open cell around it.\nThen D8 and D10 are ship parts, since this 4 needs a ship part in every open cell around it.\nNow a rule is broken at F9: This 3 already has its 3 ship parts around it. The other cells are water.\nThat is not possible, so H7 must be a ship part.",
      set: [[67,1]] },
    // 24
    { hint: "This 1 already has its 1 ship part around it. The other cells are water.",
      set: [[77,2]] },
    // 25
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[56,2]] },
    // 26
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[58,2]] },
    // 27
    { hint: "Suppose E6 is a water cell.\nThen E7 and G7 are ship parts, since this 3 needs a ship part in every open cell around it.\nNow a rule is broken at F8: This 2 already has its 2 ship parts around it. The other cells are water.\nThat is not possible, so E6 must be a ship part.",
      set: [[54,1]] },
    // 28
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[43,2]] },
    // 29
    { hint: "Suppose E5 is a ship part.\nThen E7 and G7 are water cells, since this 2 already has its 2 ship parts around it. The other cells are water.\nNow a rule is broken at F7: This 3 already has its 3 ship parts around it. The other cells are water.\nThat is not possible, so E5 must be a water cell.",
      set: [[44,2]] },
    // 30
    { hint: "Suppose B6 is a ship part.\nThen A5, A7 and B7 are water cells, since this 1 already has its 1 ship part around it. The other cells are water.\nThen C5 and C7 are water cells, since ships may not touch at a corner. This cell is water.\nThen B3, A4 and C4 are ship parts, since this 3 needs a ship part in every open cell around it.\nThen C6 is a water cell, since this 3 already has its 3 ship parts around it. The other cells are water.\nThen A2 is a water cell, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at B3 and A4: Ships may not touch at a corner. This cell is water.\nThat is not possible, so B6 must be a water cell.",
      set: [[51,2]] },
    // 31
    { hint: "Suppose A2 is a ship part.\nThen A1, C1 and B2 are water cells, since this 1 already has its 1 ship part around it. The other cells are water.\nThen B3 and A4 are water cells, since this 1 already has its 1 ship part around it. The other cells are water.\nThen C4, A5 and C5 are ship parts, since this 3 needs a ship part in every open cell around it.\nThen D3, E3 and E4 are water cells, since this 2 already has its 2 ship parts around it. The other cells are water.\nThen C6 is a water cell, since this 3 already has its 3 ship parts around it. The other cells are water.\nThen A7 and B7 are water cells, since this 1 already has its 1 ship part around it. The other cells are water.\nThen D6 is a water cell, since ships may not touch at a corner. This cell is water.\nThen D1 and D2 are ship parts, since this 2 needs a ship part in every open cell around it.\nThen E2 and E1 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at F2: This 2 already has its 2 ship parts around it. The other cells are water.\nThat is not possible, so A2 must be a water cell.",
      set: [[10,2]] },
    // 32
    { hint: "Suppose B7 is a ship part.\nThen A5 and A7 are water cells, since this 1 already has its 1 ship part around it. The other cells are water.\nThen C6 and A8 are water cells, since ships may not touch at a corner. This cell is water.\nThen A4, C4 and C5 are ship parts, since this 3 needs a ship part in every open cell around it.\nThen B3, D3 and D6 are water cells, since ships may not touch at a corner. This cell is water.\nThen B2 is a water cell, since this 1 already has its 1 ship part around it. The other cells are water.\nThen D2 is a ship part, since this 2 needs a ship part in every open cell around it.\nThen E3 and E4 are water cells, since this 2 already has its 2 ship parts around it. The other cells are water.\nThen C1 and E1 are water cells, since ships may not touch at a corner. This cell is water.\nThen A1 is a ship part, since this 1 needs a ship part in every open cell around it.\nThen D1 is a ship part, since this 2 needs a ship part in every open cell around it.\nThen E2 is a ship part, since this 2 needs a ship part in every open cell around it.\nNow a rule is broken at D1 and E2: Ships may not touch at a corner. This cell is water.\nThat is not possible, so B7 must be a water cell.",
      set: [[61,2]] },
    // 33
    { hint: "Suppose B3 is a ship part.\nThen B2 and A4 are water cells, since this 1 already has its 1 ship part around it. The other cells are water.\nThen C4 is a water cell, since ships may not touch at a corner. This cell is water.\nThen A5 and C5 are ship parts, since this 3 needs a ship part in every open cell around it.\nThen C6 is a ship part, since this 3 needs a ship part in every open cell around it.\nThen A7 is a water cell, since this 1 already has its 1 ship part around it. The other cells are water.\nThen D6, C7, E7 and D8 are water cells, since this 3 already has its 3 ship parts around it. The other cells are water.\nThen G7 is a ship part, since this 3 needs a ship part in every open cell around it.\nThen B8 and B9 are ship parts, since this 2 needs a ship part in every open cell around it.\nThen D10 and F10 are ship parts, since this 4 needs a ship part in every open cell around it.\nThen G10 is a water cell, since this 3 already has its 3 ship parts around it. The other cells are water.\nThen H6, A8, A9, A10 and C10 are water cells, since ships may not touch at a corner. This cell is water.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a water cell.",
      set: [[21,2]] },
    // 34
    { hint: "Suppose D2 is a ship part.\nThen C1, E1 and E3 are water cells, since ships may not touch at a corner. This cell is water.\nThen E2 is a ship part, since this 2 needs a ship part in every open cell around it.\nThen D1 and D3 are water cells, since ships may not touch at a corner. This cell is water.\nThen B2 is a ship part, since this 2 needs a ship part in every open cell around it.\nThen A4 is a water cell, since this 1 already has its 1 ship part around it. The other cells are water.\nThen C4 is a water cell, since this 2 already has its 2 ship parts around it. The other cells are water.\nNow a rule is broken at B4: This 3 already has its 3 ship parts around it. The other cells are water.\nThat is not possible, so D2 must be a water cell.",
      set: [[13,2]] },
    // 35
    { hint: "Suppose B2 is a water cell.\nThen A4 is a ship part, since this 1 needs a ship part in every open cell around it.\nThen D3 and C4 are ship parts, since this 2 needs a ship part in every open cell around it.\nThen E3, E4 and C5 are water cells, since this 2 already has its 2 ship parts around it. The other cells are water.\nThen E2 is a water cell, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at D3 and C4: Ships may not touch at a corner. This cell is water.\nThat is not possible, so B2 must be a ship part.",
      set: [[11,1]] },
    // 36
    { hint: "This 1 already has its 1 ship part around it. The other cells are water.",
      set: [[0,2],[2,2]] },
    // 37
    { hint: "This 1 already has its 1 ship part around it. The other cells are water.",
      set: [[30,2]] },
    // 38
    { hint: "This 3 needs a ship part in every open cell around it.",
      set: [[32,1],[40,1],[42,1]] },
    // 39
    { hint: "This 2 already has its 2 ship parts around it. The other cells are water.",
      set: [[23,2]] },
    // 40
    { hint: "This 2 needs a ship part in every open cell around it.",
      set: [[3,1]] },
    // 41
    { hint: "This 2 already has its 2 ship parts around it. The other cells are water.",
      set: [[24,2],[34,2]] },
    // 42
    { hint: "This 3 already has its 3 ship parts around it. The other cells are water.",
      set: [[52,2]] },
    // 43
    { hint: "This 1 already has its 1 ship part around it. The other cells are water.",
      set: [[60,2]] },
    // 44
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[14,2]] },
    // 45
    { hint: "This 2 needs a ship part in every open cell around it.",
      set: [[4,1]] },
    // 46
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[53,2]] },
    // 47
    { hint: "Suppose D8 is a ship part.\nThen C7 and E7 are water cells, since this 3 already has its 3 ship parts around it. The other cells are water.\nThen G7 is a ship part, since this 3 needs a ship part in every open cell around it.\nThen H6 is a water cell, since ships may not touch at a corner. This cell is water.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D8 must be a water cell.",
      set: [[73,2]] },
    // 48
    { hint: "This 4 needs a ship part in every open cell around it.",
      set: [[93,1],[95,1]] },
    // 49
    { hint: "This 3 already has its 3 ship parts around it. The other cells are water.",
      set: [[96,2]] },
    // 50
    { hint: "Suppose B9 is a water cell.\nThen C7 and B8 are ship parts, since this 2 needs a ship part in every open cell around it.\nNow a rule is broken at C7 and B8: Ships may not touch at a corner. This cell is water.\nThat is not possible, so B9 must be a ship part.",
      set: [[81,1]] },
    // 51
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[70,2]] },
    // 52
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[90,2]] },
    // 53
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[92,2]] },
    // 54
    { hint: "Suppose C7 is a ship part.\nThen E7 is a water cell, since this 3 already has its 3 ship parts around it. The other cells are water.\nThen G7 is a ship part, since this 3 needs a ship part in every open cell around it.\nThen B8 is a water cell, since this 2 already has its 2 ship parts around it. The other cells are water.\nThen H6 is a water cell, since ships may not touch at a corner. This cell is water.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C7 must be a water cell.",
      set: [[62,2]] },
    // 55
    { hint: "This 3 needs a ship part in every open cell around it.",
      set: [[64,1]] },
    // 56
    { hint: "This 2 already has its 2 ship parts around it. The other cells are water.",
      set: [[66,2]] },
    // 57
    { hint: "This 2 needs a ship part in every open cell around it.",
      set: [[71,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
