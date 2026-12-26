// Minesweeper Battleships, board 02 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('minesweeper-battleships', 2, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibWluZXN3ZWVwZXItYmF0dGxlc2hpcHMiLCJkIjp7Im4iOjcsImciOiIxLi4zLi4xLi4yLi4uLjIuLi4uLi4uLi4zLi4uLi4uMS4wLi4uLi4uLi4uLjAxLi4xIn19',
  steps: [
    // 1
    { hint: "This 0 already has its 0 ship parts around it. The other cells are water.",
      set: [[25,2],[26,2],[27,2],[32,2],[34,2],[39,2],[40,2],[41,2]] },
    // 2
    { hint: "This 0 already has its 0 ship parts around it. The other cells are water.",
      set: [[36,2],[37,2],[38,2],[43,2]] },
    // 3
    { hint: "This 1 needs a ship part in every open cell around it.",
      set: [[46,1]] },
    // 4
    { hint: "This 1 needs a ship part in every open cell around it.",
      set: [[47,1]] },
    // 5
    { hint: "Suppose C1 is a water cell.\nThen E1, D2 and E2 are ship parts, since this 3 needs a ship part in every open cell around it.\nNow a rule is broken at E1 and D2: Ships may not touch at a corner. This cell is water. So C1 is a ship part.",
      set: [[2,1]] },
    // 6
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[8,2]] },
    // 7
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[10,2]] },
    // 8
    { hint: "This 3 needs a ship part in every open cell around it.",
      set: [[4,1],[11,1]] },
    // 9
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[12,2]] },
    // 10
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[5,2]] },
    // 11
    { hint: "This 1 needs a ship part in every open cell around it.",
      set: [[13,1]] },
    // 12
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[17,2]] },
    // 13
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[19,2]] },
    // 14
    { hint: "Suppose C3 is a water cell.\nThen E3, C4 and C5 are ship parts, since this 3 needs a ship part in every open cell around it.\nNow a rule is broken at D5: This 1 already has its 1 ship part around it. The other cells are water. So C3 is a ship part.",
      set: [[16,1]] },
    // 15
    { hint: "This 2 already has its 2 ship parts around it. The other cells are water.",
      set: [[1,2],[15,2]] },
    // 16
    { hint: "This 1 needs a ship part in every open cell around it.",
      set: [[7,1]] },
    // 17
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[22,2]] },
    // 18
    { hint: "This 2 needs a ship part in every open cell around it.",
      set: [[21,1]] },
    // 19
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[29,2]] },
    // 20
    { hint: "Suppose E3 is a water cell.\nThen C4 and C5 are ship parts, since this 3 needs a ship part in every open cell around it.\nNow a rule is broken at D5: This 1 already has its 1 ship part around it. The other cells are water. So E3 is a ship part.",
      set: [[18,1]] },
    // 21
    { hint: "Suppose C4 is a water cell.\nThen C5 is a ship part, since this 3 needs a ship part in every open cell around it.\nNow there are too many ships of 1 cell. So C4 is a ship part.",
      set: [[23,1]] },
    // 22
    { hint: "This 3 already has its 3 ship parts around it. The other cells are water.",
      set: [[30,2]] },
    // 23
    { hint: "Suppose G3 is a ship part.\nNow there are too many ships of 2 cells. So G3 is a water cell.",
      set: [[20,2]] },
    // 24
    { hint: "Suppose A5 is a water cell.\nNow there are too many ships of 1 cell. So A5 is a ship part.",
      set: [[28,1]] },
    // 25
    { hint: "Suppose A6 is a water cell.\nNow there are too many ships of 2 cells. So A6 is a ship part.",
      set: [[35,1]] },
    // 26
    { hint: "Suppose A7 is a water cell.\nNow there are too many ships of 3 cells. So A7 is a ship part.",
      set: [[42,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
