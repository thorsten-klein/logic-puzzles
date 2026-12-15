// Minesweeper Battleships, board 02 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('minesweeper-battleships', 2, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibWluZXN3ZWVwZXItYmF0dGxlc2hpcHMiLCJkIjp7Im4iOjcsImciOiIxLi4uLi4uLi4uLi4uLi4uLi4zMzIuLi4uLi4uLi40Li4uLjIuLjEuLjQuLjIuLi4uIn19',
  steps: [
    // 1
    { hint: "Suppose F6 is a ship part.\nThen E5, G5, E7 and G7 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at G6: This 4 already has its 4 ship parts around it. The other cells are water.\nThat is not possible, so F6 must be a water cell.",
      set: [[40,2]] },
    // 2
    { hint: "This 4 needs a ship part in every open cell around it.",
      set: [[33,1],[34,1],[47,1],[48,1]] },
    // 3
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[25,2]] },
    // 4
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[26,2]] },
    // 5
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[27,2]] },
    // 6
    { hint: "This 3 needs a ship part in every open cell around it.",
      set: [[11,1],[12,1],[13,1]] },
    // 7
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[3,2]] },
    // 8
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[4,2]] },
    // 9
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[5,2]] },
    // 10
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[6,2]] },
    // 11
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[17,2]] },
    // 12
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[39,2]] },
    // 13
    { hint: "Suppose C3 is a ship part.\nThen B2, D2, B4 and D4 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at E3: This 3 already has its 3 ship parts around it. The other cells are water.\nThat is not possible, so C3 must be a water cell.",
      set: [[16,2]] },
    // 14
    { hint: "Suppose C6 is a ship part.\nThen D5, E5, D7 and E7 are water cells, since this 1 already has its 1 ship part around it. The other cells are water.\nThen B5 and B7 are water cells, since ships may not touch at a corner. This cell is water.\nThen B6 is a ship part, since this 2 needs a ship part in every open cell around it.\nThen A5 and A7 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at A6: This 2 already has its 2 ship parts around it. The other cells are water.\nThat is not possible, so C6 must be a water cell.",
      set: [[37,2]] },
    // 15
    { hint: "Suppose A7 is a ship part.\nThen B6 is a water cell, since ships may not touch at a corner. This cell is water.\nThen B7 and D7 are ship parts, since this 2 needs a ship part in every open cell around it.\nThen A5 and B5 are water cells, since this 2 already has its 2 ship parts around it. The other cells are water.\nThen D5, E5 and E7 are water cells, since this 1 already has its 1 ship part around it. The other cells are water.\nNow a rule is broken at C5: This 4 already has its 4 ship parts around it. The other cells are water.\nThat is not possible, so A7 must be a water cell.",
      set: [[42,2]] },
    // 16
    { hint: "Suppose A5 is a ship part.\nThen B4 and B6 are water cells, since ships may not touch at a corner. This cell is water.\nThen C4, D4, B5 and D5 are ship parts, since this 4 needs a ship part in every open cell around it.\nThen B7 is a water cell, since this 2 already has its 2 ship parts around it. The other cells are water.\nThen E5, D7 and E7 are water cells, since this 1 already has its 1 ship part around it. The other cells are water.\nNow a rule is broken at C7: This 2 already has its 2 ship parts around it. The other cells are water.\nThat is not possible, so A5 must be a water cell.",
      set: [[28,2]] },
    // 17
    { hint: "Suppose B6 is a water cell.\nThen B5 and B7 are ship parts, since this 2 needs a ship part in every open cell around it.\nThen D7 is a ship part, since this 2 needs a ship part in every open cell around it.\nThen A4 and C4 are water cells, since ships may not touch at a corner. This cell is water.\nThen B4, D4 and D5 are ship parts, since this 4 needs a ship part in every open cell around it.\nNow a rule is broken at D6: This 1 already has its 1 ship part around it. The other cells are water.\nThat is not possible, so B6 must be a ship part.",
      set: [[36,1]] },
    // 18
    { hint: "Suppose E5 is a ship part.\nThen D5, D7 and E7 are water cells, since this 1 already has its 1 ship part around it. The other cells are water.\nThen B7 is a ship part, since this 2 needs a ship part in every open cell around it.\nThen D4 is a water cell, since ships may not touch at a corner. This cell is water.\nThen D2 is a ship part, since this 3 needs a ship part in every open cell around it.\nThen B4, C4 and B5 are ship parts, since this 4 needs a ship part in every open cell around it.\nNow a rule is broken at A6: This 2 already has its 2 ship parts around it. The other cells are water.\nThat is not possible, so E5 must be a water cell.",
      set: [[32,2]] },
    // 19
    { hint: "Suppose D5 is a ship part.\nThen D7 and E7 are water cells, since this 1 already has its 1 ship part around it. The other cells are water.\nThen B7 is a ship part, since this 2 needs a ship part in every open cell around it.\nThen C4 is a water cell, since ships may not touch at a corner. This cell is water.\nThen B5 is a water cell, since this 2 already has its 2 ship parts around it. The other cells are water.\nThen B4 and D4 are ship parts, since this 4 needs a ship part in every open cell around it.\nThen A3 is a water cell, since ships may not touch at a corner. This cell is water.\nThen D2 is a water cell, since this 3 already has its 3 ship parts around it. The other cells are water.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a water cell.",
      set: [[31,2]] },
    // 20
    { hint: "Suppose B4 is a water cell.\nThen C4, D4 and B5 are ship parts, since this 4 needs a ship part in every open cell around it.\nThen B7 is a water cell, since this 2 already has its 2 ship parts around it. The other cells are water.\nThen D7 is a ship part, since this 2 needs a ship part in every open cell around it.\nThen B3 and A4 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at C4 and B5: Ships may not touch at a corner. This cell is water.\nThat is not possible, so B4 must be a ship part.",
      set: [[22,1]] },
    // 21
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[14,2]] },
    // 22
    { hint: "Suppose C4 is a ship part.\nThen B3 and B5 are water cells, since ships may not touch at a corner. This cell is water.\nThen D4 is a ship part, since this 4 needs a ship part in every open cell around it.\nThen B7 is a ship part, since this 2 needs a ship part in every open cell around it.\nThen D7 is a water cell, since this 2 already has its 2 ship parts around it. The other cells are water.\nThen D2 is a water cell, since this 3 already has its 3 ship parts around it. The other cells are water.\nThen E7 is a ship part, since this 1 needs a ship part in every open cell around it.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a water cell.",
      set: [[23,2]] },
    // 23
    { hint: "This 4 needs a ship part in every open cell around it.",
      set: [[24,1],[29,1]] },
    // 24
    { hint: "This 3 already has its 3 ship parts around it. The other cells are water.",
      set: [[10,2]] },
    // 25
    { hint: "This 2 already has its 2 ship parts around it. The other cells are water.",
      set: [[43,2]] },
    // 26
    { hint: "This 2 needs a ship part in every open cell around it.",
      set: [[45,1]] },
    // 27
    { hint: "This 1 already has its 1 ship part around it. The other cells are water.",
      set: [[46,2]] },
    // 28
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[21,2]] },
    // 29
    { hint: "Suppose B3 is a water cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a ship part.",
      set: [[15,1]] },
    // 30
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[7,2]] },
    // 31
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[9,2]] },
    // 32
    { hint: "Suppose B1 is a water cell.\nThen B2 is a ship part, since this 1 needs a ship part in every open cell around it.\nThen C1 is a water cell, since ships may not touch at a corner. This cell is water.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a ship part.",
      set: [[1,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
