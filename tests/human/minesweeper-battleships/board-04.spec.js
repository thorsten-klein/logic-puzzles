// Minesweeper Battleships, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('minesweeper-battleships', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoibWluZXN3ZWVwZXItYmF0dGxlc2hpcHMiLCJkIjp7Im4iOjksImciOiIuLi4yLi4uMC4uLjQ0Li4uLjEuLi4uLi4yMi4wLi4zLi4uLi4uLi4xLi4uLjEuLi4uLjQuLi4uLjMuLi4uLi4uLi4uNC4zLi4uMS4uLi4uMC4ifX0',
  steps: [
    // 1
    { hint: "This 0 already has its 0 ship parts around it. The other cells are water.",
      set: [[6,2],[8,2],[15,2],[16,2]] },
    // 2
    { hint: "This 1 needs a ship part in every open cell around it.",
      set: [[26,1]] },
    // 3
    { hint: "This 0 already has its 0 ship parts around it. The other cells are water.",
      set: [[18,2],[19,2],[28,2],[36,2],[37,2]] },
    // 4
    { hint: "This 0 already has its 0 ship parts around it. The other cells are water.",
      set: [[70,2],[71,2],[78,2],[80,2]] },
    // 5
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[34,2]] },
    // 6
    { hint: "Suppose B1 is a water cell.\nThen C1, B2, C3 and D3 are ship parts, since this 4 needs a ship part in every open cell around it.\nNow a rule is broken at C1 and B2: Ships may not touch at a corner. This cell is water. So B1 is a ship part.",
      set: [[1,1]] },
    // 7
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[9,2]] },
    // 8
    { hint: "Suppose C1 is a water cell.\nThen B2, C3 and D3 are ship parts, since this 4 needs a ship part in every open cell around it.\nNow a rule is broken at B2 and C3: Ships may not touch at a corner. This cell is water. So C1 is a ship part.",
      set: [[2,1]] },
    // 9
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[10,2]] },
    // 10
    { hint: "This 4 needs a ship part in every open cell around it.",
      set: [[20,1],[21,1]] },
    // 11
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[13,2]] },
    // 12
    { hint: "This 2 needs a ship part in every open cell around it.",
      set: [[4,1]] },
    // 13
    { hint: "This 4 already has its 4 ship parts around it. The other cells are water.",
      set: [[22,2]] },
    // 14
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[14,2]] },
    // 15
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[29,2]] },
    // 16
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[31,2]] },
    // 17
    { hint: "Suppose F4 is a water cell.\nThen F3 and G4 are ship parts, since this 2 needs a ship part in every open cell around it.\nNow a rule is broken at F3 and G4: Ships may not touch at a corner. This cell is water. So F4 is a ship part.",
      set: [[32,1]] },
    // 18
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[40,2]] },
    // 19
    { hint: "This 3 needs a ship part in every open cell around it.",
      set: [[38,1]] },
    // 20
    { hint: "This 1 already has its 1 ship part around it. The other cells are water.",
      set: [[47,2],[48,2],[49,2]] },
    // 21
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[42,2]] },
    // 22
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[46,2]] },
    // 23
    { hint: "Suppose F5 is a water cell.\nThen G6, E7, F7 and G7 are ship parts, since this 4 needs a ship part in every open cell around it.\nNow a rule is broken at G6 and F7: Ships may not touch at a corner. This cell is water. So F5 is a ship part.",
      set: [[41,1]] },
    // 24
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[33,2]] },
    // 25
    { hint: "This 2 needs a ship part in every open cell around it.",
      set: [[23,1]] },
    // 26
    { hint: "This 2 needs a ship part in every open cell around it.",
      set: [[35,1]] },
    // 27
    { hint: "This 1 already has its 1 ship part around it. The other cells are water.",
      set: [[43,2],[52,2],[53,2]] },
    // 28
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[51,2]] },
    // 29
    { hint: "This 4 needs a ship part in every open cell around it.",
      set: [[58,1],[59,1],[60,1]] },
    // 30
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[66,2]] },
    // 31
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[68,2]] },
    // 32
    { hint: "Suppose B7 is a water cell.\nThen D7, B8 and C8 are ship parts, since this 3 needs a ship part in every open cell around it.\nNow a rule is broken at D7 and C8: Ships may not touch at a corner. This cell is water. So B7 is a ship part.",
      set: [[55,1]] },
    // 33
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[45,2]] },
    // 34
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[63,2]] },
    // 35
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[65,2]] },
    // 36
    { hint: "This 3 needs a ship part in every open cell around it.",
      set: [[57,1],[64,1]] },
    // 37
    { hint: "This 1 already has its 1 ship part around it. The other cells are water.",
      set: [[72,2],[74,2]] },
    // 38
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[54,2]] },
    // 39
    { hint: "Suppose A1 is a water cell.\nNow there are too many ships of 2 cells. So A1 is a ship part.",
      set: [[0,1]] },
    // 40
    { hint: "Suppose F1 is a ship part.\nNow there are too many ships of 2 cells. So F1 is a water cell.",
      set: [[5,2]] },
    // 41
    { hint: "Suppose H7 is a ship part.\nNow there is a ship of 5 cells, longer than any in the fleet. So H7 is a water cell.",
      set: [[61,2]] },
    // 42
    { hint: "This 3 needs a ship part in every open cell around it.",
      set: [[77,1]] },
    // 43
    { hint: "This 4 already has its 4 ship parts around it. The other cells are water.",
      set: [[75,2],[76,2]] },
    // 44
    { hint: "Suppose I7 is a water cell.\nNow a ship of the fleet is missing. So I7 is a ship part.",
      set: [[62,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
