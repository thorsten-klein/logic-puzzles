// Minesweeper Battleships, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('minesweeper-battleships', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoibWluZXN3ZWVwZXItYmF0dGxlc2hpcHMiLCJkIjp7Im4iOjgsImciOiIwLi4yLjEuLi4uLi4uLi4xLi4zNS4uLi4yLi4uLjEuMC4uLi4uLi4uLi4xLi4uMi4uLi4uLi4uLi4yLi4uMy4uIn19',
  steps: [
    // 1
    { hint: "This 0 already has its 0 ship parts around it. The other cells are water.",
      set: [[1,2],[8,2],[9,2]] },
    // 2
    { hint: "This 0 already has its 0 ship parts around it. The other cells are water.",
      set: [[22,2],[23,2],[30,2],[38,2],[39,2]] },
    // 3
    { hint: "Suppose F3 is a ship part.\nThen E3, E4, E5 and F5 are water cells, since this 1 already has its 1 ship part around it. The other cells are water.\nThen E2 and G2 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at D3: This 5 already has its 5 ship parts around it. The other cells are water.\nThat is not possible, so F3 must be a water cell.",
      set: [[21,2]] },
    // 4
    { hint: "Suppose E3 is a ship part.\nThen E4, E5 and F5 are water cells, since this 1 already has its 1 ship part around it. The other cells are water.\nThen D2, F2 and D4 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at D3: This 5 already has its 5 ship parts around it. The other cells are water.\nThat is not possible, so E3 must be a water cell.",
      set: [[20,2]] },
    // 5
    { hint: "Suppose B3 is a ship part.\nThen C2 and C4 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at D3: This 5 already has its 5 ship parts around it. The other cells are water.\nThat is not possible, so B3 must be a water cell.",
      set: [[17,2]] },
    // 6
    { hint: "Suppose E5 is a ship part.\nThen E4 and F5 are water cells, since this 1 already has its 1 ship part around it. The other cells are water.\nThen D4, D6 and F6 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at D3: This 5 already has its 5 ship parts around it. The other cells are water.\nThat is not possible, so E5 must be a water cell.",
      set: [[36,2]] },
    // 7
    { hint: "Suppose F6 is a ship part.\nThen E7 and G7 are water cells, since ships may not touch at a corner. This cell is water.\nThen F7, E8 and G8 are ship parts, since this 3 needs a ship part in every open cell around it.\nThen E6 and D7 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at F7 and E8: Ships may not touch at a corner. This cell is water.\nThat is not possible, so F6 must be a water cell.",
      set: [[45,2]] },
    // 8
    { hint: "Suppose C1 is a ship part.\nThen D2 is a water cell, since ships may not touch at a corner. This cell is water.\nThen C2, E2, C4, D4 and E4 are ship parts, since this 5 needs a ship part in every open cell around it.\nThen F5 is a water cell, since this 1 already has its 1 ship part around it. The other cells are water.\nThen B5, D5 and C5 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at D1: This 2 already has its 2 ship parts around it. The other cells are water.\nThat is not possible, so C1 must be a water cell.",
      set: [[2,2]] },
    // 9
    { hint: "Suppose C4 is a water cell.\nThen C2, D2, E2, D4 and E4 are ship parts, since this 5 needs a ship part in every open cell around it.\nThen F5 is a water cell, since this 1 already has its 1 ship part around it. The other cells are water.\nThen E1, C5 and D5 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at D1: This 2 already has its 2 ship parts around it. The other cells are water.\nThat is not possible, so C4 must be a ship part.",
      set: [[26,1]] },
    // 10
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[33,2]] },
    // 11
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[35,2]] },
    // 12
    { hint: "Suppose A3 is a water cell.\nThen B4 and A5 are ship parts, since this 2 needs a ship part in every open cell around it.\nNow a rule is broken at B4 and A5: Ships may not touch at a corner. This cell is water.\nThat is not possible, so A3 must be a ship part.",
      set: [[16,1]] },
    // 13
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[25,2]] },
    // 14
    { hint: "This 2 needs a ship part in every open cell around it.",
      set: [[32,1]] },
    // 15
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[41,2]] },
    // 16
    { hint: "Suppose D4 is a water cell.\nThen C2 and D2 are ship parts, since this 3 needs a ship part in every open cell around it.\nThen E2 and E4 are ship parts, since this 5 needs a ship part in every open cell around it.\nThen F5 is a water cell, since this 1 already has its 1 ship part around it. The other cells are water.\nThen E1 is a water cell, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at D1: This 2 already has its 2 ship parts around it. The other cells are water.\nThat is not possible, so D4 must be a ship part.",
      set: [[27,1]] },
    // 17
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[34,2]] },
    // 18
    { hint: "Suppose E2 is a water cell.\nThen C2, D2 and E4 are ship parts, since this 5 needs a ship part in every open cell around it.\nThen F5 is a water cell, since this 1 already has its 1 ship part around it. The other cells are water.\nThen E1 is a water cell, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at C3: This 3 already has its 3 ship parts around it. The other cells are water.\nThat is not possible, so E2 must be a ship part.",
      set: [[12,1]] },
    // 19
    { hint: "This 1 already has its 1 ship part around it. The other cells are water.",
      set: [[4,2],[6,2],[13,2],[14,2]] },
    // 20
    { hint: "This 1 needs a ship part in every open cell around it.",
      set: [[7,1]] },
    // 21
    { hint: "Suppose C2 is a ship part.\nThen D2 is a water cell, since this 2 already has its 2 ship parts around it. The other cells are water.\nThen E4 is a ship part, since this 5 needs a ship part in every open cell around it.\nThen F5 is a water cell, since this 1 already has its 1 ship part around it. The other cells are water.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a water cell.",
      set: [[10,2]] },
    // 22
    { hint: "This 2 needs a ship part in every open cell around it.",
      set: [[11,1]] },
    // 23
    { hint: "This 5 needs a ship part in every open cell around it.",
      set: [[28,1]] },
    // 24
    { hint: "This 1 already has its 1 ship part around it. The other cells are water.",
      set: [[37,2]] },
    // 25
    { hint: "Suppose G8 is a ship part.\nThen F7 and H7 are water cells, since ships may not touch at a corner. This cell is water.\nThen H6 and G7 are ship parts, since this 2 needs a ship part in every open cell around it.\nNow a rule is broken at H6 and G7: Ships may not touch at a corner. This cell is water.\nThat is not possible, so G8 must be a water cell.",
      set: [[62,2]] },
    // 26
    { hint: "Suppose E7 is a water cell.\nThen F7, G7 and E8 are ship parts, since this 3 needs a ship part in every open cell around it.\nThen E6, H6 and D7 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at F7 and E8: Ships may not touch at a corner. This cell is water.\nThat is not possible, so E7 must be a ship part.",
      set: [[52,1]] },
    // 27
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[43,2]] },
    // 28
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[59,2]] },
    // 29
    { hint: "Suppose G7 is a water cell.\nThen F7 and E8 are ship parts, since this 3 needs a ship part in every open cell around it.\nThen E6 and D7 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at F7 and E8: Ships may not touch at a corner. This cell is water.\nThat is not possible, so G7 must be a ship part.",
      set: [[54,1]] },
    // 30
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[47,2]] },
    // 31
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[63,2]] },
    // 32
    { hint: "Suppose E6 is a ship part.\nThen D7 and F7 are water cells, since ships may not touch at a corner. This cell is water.\nThen H7 is a ship part, since this 2 needs a ship part in every open cell around it.\nThen E8 is a ship part, since this 3 needs a ship part in every open cell around it.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be a water cell.",
      set: [[44,2]] },
    // 33
    { hint: "Suppose F7 is a water cell.\nThen H7 is a ship part, since this 2 needs a ship part in every open cell around it.\nThen E8 is a ship part, since this 3 needs a ship part in every open cell around it.\nThen D7 is a water cell, since ships may not touch at a corner. This cell is water.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F7 must be a ship part.",
      set: [[53,1]] },
    // 34
    { hint: "This 2 already has its 2 ship parts around it. The other cells are water.",
      set: [[55,2]] },
    // 35
    { hint: "This 3 already has its 3 ship parts around it. The other cells are water.",
      set: [[60,2]] },
    // 36
    { hint: "Suppose D7 is a water cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D7 must be a ship part.",
      set: [[51,1]] },
    // 37
    { hint: "This 1 already has its 1 ship part around it. The other cells are water.",
      set: [[49,2],[50,2]] },
    // 38
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[58,2]] },
    // 39
    { hint: "This 2 needs a ship part in every open cell around it.",
      set: [[48,1],[56,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
