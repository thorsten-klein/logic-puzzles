// Minesweeper Battleships, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('minesweeper-battleships', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoibWluZXN3ZWVwZXItYmF0dGxlc2hpcHMiLCJkIjp7Im4iOjgsImciOiIuLi4uLjMyLi4uMi4uLi4uLi4uLi4uLjEuLjMxLi4uLjIuLi4uLjIuLi40Li4uLjAxMS4xLi4uMi4uLi4uLi4uIn19',
  steps: [
    // 1
    { hint: "This 0 already has its 0 ship parts around it. The other cells are water.",
      set: [[39,2],[46,2],[54,2]] },
    // 2
    { hint: "This 2 needs a ship part in every open cell around it.",
      set: [[62,1],[63,1]] },
    // 3
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[53,2]] },
    // 4
    { hint: "Suppose E2 is a water cell.\nThen E1, F2 and G2 are ship parts, since this 3 needs a ship part in every open cell around it.\nNow a rule is broken at E1 and F2: Ships may not touch at a corner. This cell is water. So E2 is a ship part.",
      set: [[12,1]] },
    // 5
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[3,2]] },
    // 6
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[19,2]] },
    // 7
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[21,2]] },
    // 8
    { hint: "Suppose G2 is a water cell.\nThen E1 and F2 are ship parts, since this 3 needs a ship part in every open cell around it.\nNow a rule is broken at E1 and F2: Ships may not touch at a corner. This cell is water. So G2 is a ship part.",
      set: [[14,1]] },
    // 9
    { hint: "This 1 already has its 1 ship part around it. The other cells are water.",
      set: [[15,2],[22,2],[30,2],[31,2]] },
    // 10
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[7,2]] },
    // 11
    { hint: "This 2 needs a ship part in every open cell around it.",
      set: [[13,1]] },
    // 12
    { hint: "This 3 already has its 3 ship parts around it. The other cells are water.",
      set: [[4,2]] },
    // 13
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[20,2]] },
    // 14
    { hint: "Suppose C7 is a ship part.\nThen A6, B6, A8, B8 and C8 are water cells, since this 1 already has its 1 ship part around it. The other cells are water.\nNow a rule is broken at A7: This 1 needs a ship part in every open cell around it. So C7 is a water cell.",
      set: [[50,2]] },
    // 15
    { hint: "Suppose C3 is a ship part.\nThen E4, C5, D5 and E5 are water cells, since this 1 already has its 1 ship part around it. The other cells are water.\nNow a rule is broken at C6: This 4 needs a ship part in every open cell around it. So C3 is a water cell.",
      set: [[18,2]] },
    // 16
    { hint: "Suppose E4 is a ship part.\nThen C5, D5 and E5 are water cells, since this 1 already has its 1 ship part around it. The other cells are water.\nNow a rule is broken at C6: This 4 needs a ship part in every open cell around it. So E4 is a water cell.",
      set: [[28,2]] },
    // 17
    { hint: "Suppose B5 is a water cell.\nThen C5, D5, B6 and D6 are ship parts, since this 4 needs a ship part in every open cell around it.\nNow a rule is broken at D4: This 1 already has its 1 ship part around it. The other cells are water. So B5 is a ship part.",
      set: [[33,1]] },
    // 18
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[24,2]] },
    // 19
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[40,2]] },
    // 20
    { hint: "Suppose D5 is a water cell.\nThen C5, B6 and D6 are ship parts, since this 4 needs a ship part in every open cell around it.\nNow a rule is broken at C5 and B6: Ships may not touch at a corner. This cell is water. So D5 is a ship part.",
      set: [[35,1]] },
    // 21
    { hint: "This 1 already has its 1 ship part around it. The other cells are water.",
      set: [[34,2],[36,2]] },
    // 22
    { hint: "This 4 needs a ship part in every open cell around it.",
      set: [[41,1],[43,1]] },
    // 23
    { hint: "This 2 already has its 2 ship parts around it. The other cells are water.",
      set: [[25,2]] },
    // 24
    { hint: "This 3 needs a ship part in every open cell around it.",
      set: [[17,1]] },
    // 25
    { hint: "This 1 already has its 1 ship part around it. The other cells are water.",
      set: [[56,2],[57,2]] },
    // 26
    { hint: "This 1 already has its 1 ship part around it. The other cells are water.",
      set: [[58,2]] },
    // 27
    { hint: "This 1 already has its 1 ship part around it. The other cells are water.",
      set: [[44,2],[52,2],[59,2],[60,2]] },
    // 28
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[8,2]] },
    // 29
    { hint: "Suppose A3 is a ship part.\nNow there are too many ships of 2 cells. So A3 is a water cell.",
      set: [[16,2]] },
    // 30
    { hint: "Suppose F8 is a water cell.\nNow there are too many ships of 2 cells. So F8 is a ship part.",
      set: [[61,1]] },
    // 31
    { hint: "Suppose D2 is a water cell.\nNow there are too many ships of 3 cells. So D2 is a ship part.",
      set: [[11,1]] },
    // 32
    { hint: "This 2 already has its 2 ship parts around it. The other cells are water.",
      set: [[1,2],[2,2],[9,2]] },
    // 33
    { hint: "Suppose F4 is a water cell.\nThen F5 and F6 are ship parts, since this 2 needs a ship part in every open cell around it.\nNow there are too many ships of 2 cells. So F4 is a ship part.",
      set: [[29,1]] },
    // 34
    { hint: "Suppose F5 is a ship part.\nThen F6 is a water cell, since this 2 already has its 2 ship parts around it. The other cells are water.\nNow there are too many ships of 2 cells. So F5 is a water cell.",
      set: [[37,2]] },
    // 35
    { hint: "This 2 needs a ship part in every open cell around it.",
      set: [[45,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
