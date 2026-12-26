// Minesweeper Battleships, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('minesweeper-battleships', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoibWluZXN3ZWVwZXItYmF0dGxlc2hpcHMiLCJkIjp7Im4iOjEwLCJnIjoiMC4xLi4wLi4uMDIuLi4uLjExLi4uLi4uLi4uLi4uLi40Li4uLjUuLi4xMi4xLi4uLi4uLi4uLi4uNC4yLi4uLjAuLi4uLi4uMS4uLi4uMi4xLjMyLjExLi4uLjEuLi4uLjEuLiJ9fQ',
  steps: [
    // 1
    { hint: "This 0 already has its 0 ship parts around it. The other cells are water.",
      set: [[1,2],[11,2]] },
    // 2
    { hint: "This 0 already has its 0 ship parts around it. The other cells are water.",
      set: [[4,2],[6,2],[14,2],[15,2]] },
    // 3
    { hint: "This 0 already has its 0 ship parts around it. The other cells are water.",
      set: [[8,2],[18,2],[19,2]] },
    // 4
    { hint: "This 2 needs a ship part in every open cell around it.",
      set: [[20,1],[21,1]] },
    // 5
    { hint: "This 0 already has its 0 ship parts around it. The other cells are water.",
      set: [[53,2],[54,2],[55,2],[63,2],[65,2],[73,2],[74,2],[75,2]] },
    // 6
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[12,2]] },
    // 7
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[31,2]] },
    // 8
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[30,2]] },
    // 9
    { hint: "Suppose C3 is a water cell.\nThen D3, D4 and D5 are ship parts, since this 4 needs a ship part in every open cell around it.\nNow a rule is broken at E5: This 1 already has its 1 ship part around it. The other cells are water. So C3 is a ship part.",
      set: [[22,1]] },
    // 10
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[13,2]] },
    // 11
    { hint: "This 1 needs a ship part in every open cell around it.",
      set: [[3,1]] },
    // 12
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[33,2]] },
    // 13
    { hint: "This 4 needs a ship part in every open cell around it.",
      set: [[23,1],[43,1]] },
    // 14
    { hint: "This 1 already has its 1 ship part around it. The other cells are water.",
      set: [[34,2],[35,2],[45,2]] },
    // 15
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[52,2]] },
    // 16
    { hint: "This 2 needs a ship part in every open cell around it.",
      set: [[51,1]] },
    // 17
    { hint: "This 1 already has its 1 ship part around it. The other cells are water.",
      set: [[40,2],[50,2]] },
    // 18
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[60,2]] },
    // 19
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[62,2]] },
    // 20
    { hint: "Suppose E3 is a ship part.\nNow there is a ship of 5 cells, longer than any in the fleet. So E3 is a water cell.",
      set: [[24,2]] },
    // 21
    { hint: "Suppose B7 is a ship part.\nThen B8 and B9 are water cells, since this 1 already has its 1 ship part around it. The other cells are water.\nNow a rule is broken at C9: This 3 needs a ship part in every open cell around it. So B7 is a water cell.",
      set: [[61,2]] },
    // 22
    { hint: "Suppose A8 is a ship part.\nThen B8, B9 and A10 are water cells, since this 1 already has its 1 ship part around it. The other cells are water.\nNow a rule is broken at C8: This 1 needs a ship part in every open cell around it. So A8 is a water cell.",
      set: [[70,2]] },
    // 23
    { hint: "Suppose B8 is a water cell.\nThen B9, C10 and D10 are ship parts, since this 3 needs a ship part in every open cell around it.\nNow a rule is broken at B10: This 1 already has its 1 ship part around it. The other cells are water. So B8 is a ship part.",
      set: [[71,1]] },
    // 24
    { hint: "This 1 already has its 1 ship part around it. The other cells are water.",
      set: [[81,2]] },
    // 25
    { hint: "This 1 already has its 1 ship part around it. The other cells are water.",
      set: [[90,2]] },
    // 26
    { hint: "This 3 needs a ship part in every open cell around it.",
      set: [[92,1],[93,1]] },
    // 27
    { hint: "This 2 already has its 2 ship parts around it. The other cells are water.",
      set: [[84,2],[94,2]] },
    // 28
    { hint: "Suppose H1 is a ship part.\nNow there are too many ships of 1 cell. So H1 is a water cell.",
      set: [[7,2]] },
    // 29
    { hint: "Suppose F3 is a ship part.\nThen G3 and H3 are water cells, since this 1 already has its 1 ship part around it. The other cells are water.\nNow there are too many ships of 1 cell. So F3 is a water cell.",
      set: [[25,2]] },
    // 30
    { hint: "Suppose H3 is a ship part.\nThen G3 and I3 are water cells, since this 1 already has its 1 ship part around it. The other cells are water.\nNow there are too many ships of 1 cell. So H3 is a water cell.",
      set: [[27,2]] },
    // 31
    { hint: "This 1 needs a ship part in every open cell around it.",
      set: [[26,1]] },
    // 32
    { hint: "This 1 already has its 1 ship part around it. The other cells are water.",
      set: [[28,2]] },
    // 33
    { hint: "Suppose G4 is a water cell.\nNow there are too many ships of 1 cell. So G4 is a ship part.",
      set: [[36,1]] },
    // 34
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[47,2]] },
    // 35
    { hint: "This 5 needs a ship part in every open cell around it.",
      set: [[38,1],[46,1],[48,1]] },
    // 36
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[29,2]] },
    // 37
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[49,2]] },
    // 38
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[39,2]] },
    // 39
    { hint: "Suppose H8 is a ship part.\nThen G8, H9, F10 and G10 are water cells, since this 1 already has its 1 ship part around it. The other cells are water.\nNow a rule is broken at F9: This 1 needs a ship part in every open cell around it. So H8 is a water cell.",
      set: [[77,2]] },
    // 40
    { hint: "Suppose H9 is a ship part.\nThen G8, F10 and G10 are water cells, since this 1 already has its 1 ship part around it. The other cells are water.\nNow a rule is broken at F9: This 1 needs a ship part in every open cell around it. So H9 is a water cell.",
      set: [[87,2]] },
    // 41
    { hint: "Suppose F10 is a ship part.\nThen G8 and G10 are water cells, since this 1 already has its 1 ship part around it. The other cells are water.\nNow there are too many ships of 1 cell. So F10 is a water cell.",
      set: [[95,2]] },
    // 42
    { hint: "Suppose G10 is a ship part.\nNow there are too many ships of 1 cell. So G10 is a water cell.",
      set: [[96,2]] },
    // 43
    { hint: "This 1 needs a ship part in every open cell around it.",
      set: [[76,1]] },
    // 44
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[67,2]] },
    // 45
    { hint: "Suppose G7 is a water cell.\nNow there are too many ships of 1 cell. So G7 is a ship part.",
      set: [[66,1]] },
    // 46
    { hint: "Suppose G6 is a ship part.\nNow there is a ship of 6 cells, longer than any in the fleet. So G6 is a water cell.",
      set: [[56,2]] },
    // 47
    { hint: "Suppose I7 is a ship part.\nThen I6 and J7 are water cells, since this 2 already has its 2 ship parts around it. The other cells are water.\nNow there are too many ships of 1 cell. So I7 is a water cell.",
      set: [[68,2]] },
    // 48
    { hint: "This 4 needs a ship part in every open cell around it.",
      set: [[58,1]] },
    // 49
    { hint: "This 2 already has its 2 ship parts around it. The other cells are water.",
      set: [[69,2]] },
    // 50
    { hint: "Suppose J9 is a water cell.\nThen J8 and I9 are ship parts, since this 2 needs a ship part in every open cell around it.\nNow a rule is broken at J8 and I9: Ships may not touch at a corner. This cell is water. So J9 is a ship part.",
      set: [[89,1]] },
    // 51
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[98,2]] },
    // 52
    { hint: "This 1 needs a ship part in every open cell around it.",
      set: [[88,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
