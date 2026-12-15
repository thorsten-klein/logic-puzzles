// Minesweeper Battleships, board 01 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('minesweeper-battleships', 1, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibWluZXN3ZWVwZXItYmF0dGxlc2hpcHMiLCJkIjp7Im4iOjYsImciOiIwLi4uMi4uLjMuLjIuLi4uLi4uMS4uLjMuMi4uLi4uMS4uLi4ifX0',
  steps: [
    // 1
    { hint: "This 0 already has its 0 ship parts around it. The other cells are water.",
      set: [[1,2],[6,2],[7,2]] },
    // 2
    { hint: "Suppose E2 is a ship part.\nThen D1, F1, D3 and F3 are water cells, since ships may not touch at a corner. This cell is water.\nThen D2 is a ship part, since this 2 needs a ship part in every open cell around it.\nThen E3 is a ship part, since this 2 needs a ship part in every open cell around it.\nThen C1 and C3 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at D2 and E3: Ships may not touch at a corner. This cell is water.\nThat is not possible, so E2 must be a water cell.",
      set: [[10,2]] },
    // 3
    { hint: "Suppose F1 is a water cell.\nThen D1 and D2 are ship parts, since this 2 needs a ship part in every open cell around it.\nThen E3 and F3 are ship parts, since this 2 needs a ship part in every open cell around it.\nThen C1 and C3 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at D2 and E3: Ships may not touch at a corner. This cell is water.\nThat is not possible, so F1 must be a ship part.",
      set: [[5,1]] },
    // 4
    { hint: "Suppose A3 is a ship part.\nThen B3, C3, A4, C4, A5 and C5 are water cells, since this 1 already has its 1 ship part around it. The other cells are water.\nThen A6 and C6 are ship parts, since this 2 needs a ship part in every open cell around it.\nNow a rule is broken at B6: This 1 already has its 1 ship part around it. The other cells are water.\nThat is not possible, so A3 must be a water cell.",
      set: [[12,2]] },
    // 5
    { hint: "Suppose B3 is a ship part.\nThen C3, A4, C4, A5 and C5 are water cells, since this 1 already has its 1 ship part around it. The other cells are water.\nThen A6 and C6 are ship parts, since this 2 needs a ship part in every open cell around it.\nNow a rule is broken at B6: This 1 already has its 1 ship part around it. The other cells are water.\nThat is not possible, so B3 must be a water cell.",
      set: [[13,2]] },
    // 6
    { hint: "Suppose D1 is a water cell.\nThen D2 is a ship part, since this 2 needs a ship part in every open cell around it.\nThen C1, C3 and E3 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at C2: This 3 already has its 3 ship parts around it. The other cells are water.\nThat is not possible, so D1 must be a ship part.",
      set: [[3,1]] },
    // 7
    { hint: "This 2 already has its 2 ship parts around it. The other cells are water.",
      set: [[9,2]] },
    // 8
    { hint: "Suppose C3 is a ship part.\nThen A4, C4, A5 and C5 are water cells, since this 1 already has its 1 ship part around it. The other cells are water.\nThen A6 and C6 are ship parts, since this 2 needs a ship part in every open cell around it.\nNow a rule is broken at B6: This 1 already has its 1 ship part around it. The other cells are water.\nThat is not possible, so C3 must be a water cell.",
      set: [[14,2]] },
    // 9
    { hint: "This 3 needs a ship part in every open cell around it.",
      set: [[2,1],[15,1]] },
    // 10
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[20,2]] },
    // 11
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[22,2]] },
    // 12
    { hint: "Suppose D4 is a ship part.\nThen E3, C5 and E5 are water cells, since ships may not touch at a corner. This cell is water.\nThen F3 is a ship part, since this 2 needs a ship part in every open cell around it.\nNow a rule is broken at F4: This 3 already has its 3 ship parts around it. The other cells are water.\nThat is not possible, so D4 must be a water cell.",
      set: [[21,2]] },
    // 13
    { hint: "Suppose A5 is a ship part.\nThen A4 and C5 are water cells, since this 1 already has its 1 ship part around it. The other cells are water.\nThen A6 and C6 are water cells, since this 1 already has its 1 ship part around it. The other cells are water.\nNow a rule is broken at B5: This 2 already has its 2 ship parts around it. The other cells are water.\nThat is not possible, so A5 must be a water cell.",
      set: [[24,2]] },
    // 14
    { hint: "Suppose A4 is a water cell.\nThen C5 is a ship part, since this 1 needs a ship part in every open cell around it.\nThen A6 and C6 are water cells, since this 1 already has its 1 ship part around it. The other cells are water.\nThen D6 is a water cell, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at B5: This 2 already has its 2 ship parts around it. The other cells are water.\nThat is not possible, so A4 must be a ship part.",
      set: [[18,1]] },
    // 15
    { hint: "This 1 already has its 1 ship part around it. The other cells are water.",
      set: [[26,2]] },
    // 16
    { hint: "Suppose E5 is a water cell.\nThen E3, F3 and F5 are ship parts, since this 3 needs a ship part in every open cell around it.\nThen E6 is a water cell, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at F2: This 2 already has its 2 ship parts around it. The other cells are water.\nThat is not possible, so E5 must be a ship part.",
      set: [[28,1]] },
    // 17
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[33,2]] },
    // 18
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[35,2]] },
    // 19
    { hint: "Suppose F5 is a water cell.\nThen E3 and F3 are ship parts, since this 3 needs a ship part in every open cell around it.\nNow a rule is broken at F2: This 2 already has its 2 ship parts around it. The other cells are water.\nThat is not possible, so F5 must be a ship part.",
      set: [[29,1]] },
    // 20
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[34,2]] },
    // 21
    { hint: "Suppose E3 is a water cell.\nThen F3 is a ship part, since this 2 needs a ship part in every open cell around it.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a ship part.",
      set: [[16,1]] },
    // 22
    { hint: "This 2 already has its 2 ship parts around it. The other cells are water.",
      set: [[17,2]] },
    // 23
    { hint: "Suppose D5 is a water cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a ship part.",
      set: [[27,1]] },
    // 24
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[32,2]] },
    // 25
    { hint: "This 2 needs a ship part in every open cell around it.",
      set: [[30,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
