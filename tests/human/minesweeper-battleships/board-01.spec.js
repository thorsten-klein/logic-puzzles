// Minesweeper Battleships, board 01 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('minesweeper-battleships', 1, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibWluZXN3ZWVwZXItYmF0dGxlc2hpcHMiLCJkIjp7Im4iOjYsImciOiIuLi4uMS4uLi4zMzEuLi4uMi4yLjIuLi4yLi4uLi4uLjIyLi4ifX0',
  steps: [
    // 1
    { hint: "Suppose D1 is a water cell.\nThen F1, D3 and F3 are ship parts, since this 3 needs a ship part in every open cell around it.\nNow a rule is broken at F2: This 1 already has its 1 ship part around it. The other cells are water. So D1 is a ship part.",
      set: [[3,1]] },
    // 2
    { hint: "This 1 already has its 1 ship part around it. The other cells are water.",
      set: [[5,2]] },
    // 3
    { hint: "This 3 needs a ship part in every open cell around it.",
      set: [[15,1],[17,1]] },
    // 4
    { hint: "This 2 already has its 2 ship parts around it. The other cells are water.",
      set: [[21,2],[22,2],[23,2]] },
    // 5
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[8,2]] },
    // 6
    { hint: "Suppose B3 is a ship part.\nThen C3, B4, B5, C5 and D5 are water cells, since this 2 already has its 2 ship parts around it. The other cells are water.\nNow a rule is broken at C6: This 2 needs a ship part in every open cell around it. So B3 is a water cell.",
      set: [[13,2]] },
    // 7
    { hint: "Suppose A3 is a water cell.\nThen B4 and B5 are ship parts, since this 2 needs a ship part in every open cell around it.\nNow a rule is broken at C4: This 2 already has its 2 ship parts around it. The other cells are water. So A3 is a ship part.",
      set: [[12,1]] },
    // 8
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[7,2]] },
    // 9
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[19,2]] },
    // 10
    { hint: "This 2 needs a ship part in every open cell around it.",
      set: [[25,1]] },
    // 11
    { hint: "This 2 already has its 2 ship parts around it. The other cells are water.",
      set: [[14,2],[26,2],[27,2]] },
    // 12
    { hint: "This 3 needs a ship part in every open cell around it.",
      set: [[2,1]] },
    // 13
    { hint: "This 2 needs a ship part in every open cell around it.",
      set: [[31,1]] },
    // 14
    { hint: "This 2 already has its 2 ship parts around it. The other cells are water.",
      set: [[30,2]] },
    // 15
    { hint: "This 2 needs a ship part in every open cell around it.",
      set: [[28,1],[34,1]] },
    // 16
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[35,2]] },
    // 17
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[29,2]] },
    // 18
    { hint: "Suppose B1 is a water cell.\nNow there are too many ships of 2 cells. So B1 is a ship part.",
      set: [[1,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
