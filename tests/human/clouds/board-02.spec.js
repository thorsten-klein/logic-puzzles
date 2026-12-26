// Clouds, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('clouds', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiY2xvdWRzIiwiZCI6eyJuIjo2LCJyIjoiMywzLDAsMiwyLDIiLCJjIjoiMCwzLDUsMiwyLDAifX0',
  steps: [
    // 1
    { hint: "Row 3 has no cloud cells. All its cells are sky.",
      set: [[12,2],[13,2],[14,2],[15,2],[16,2],[17,2]] },
    // 2
    { hint: "Column 1 has no cloud cells. All its cells are sky.",
      set: [[0,2],[6,2],[18,2],[24,2],[30,2]] },
    // 3
    { hint: "Column 3 needs 5 cloud cells. The open cells must all be cloud.",
      set: [[2,1],[8,1],[20,1],[26,1],[32,1]] },
    // 4
    { hint: "Column 6 has no cloud cells. All its cells are sky.",
      set: [[5,2],[11,2],[23,2],[29,2],[35,2]] },
    // 5
    { hint: "Suppose E4 is a cloud cell.\nThen D4 is a cloud cell, since a cloud is at least two cells wide and high. This cloud can only grow here.\nNow a rule is broken at C4, D4 and E4: Row 4 already has its 2 cloud cells. The rest is sky. So E4 is a sky cell.",
      set: [[22,2]] },
    // 6
    { hint: "Suppose E5 is a cloud cell.\nThen D5 is a cloud cell, since a cloud is at least two cells wide and high. This cloud can only grow here.\nNow a rule is broken at C5, D5 and E5: Row 5 already has its 2 cloud cells. The rest is sky. So E5 is a sky cell.",
      set: [[28,2]] },
    // 7
    { hint: "Suppose E6 is a cloud cell.\nThen D6 is a cloud cell, since a cloud is at least two cells wide and high. This cloud can only grow here.\nNow a rule is broken at C6, D6 and E6: Row 6 already has its 2 cloud cells. The rest is sky. So E6 is a sky cell.",
      set: [[34,2]] },
    // 8
    { hint: "Column 5 needs 2 cloud cells. The open cells must all be cloud.",
      set: [[4,1],[10,1]] },
    // 9
    { hint: "A cloud is at least two cells wide and high. This cloud can only grow here.",
      set: [[3,1]] },
    // 10
    { hint: "Row 1 already has its 3 cloud cells. The rest is sky.",
      set: [[1,2]] },
    // 11
    { hint: "Clouds are rectangles. This cell would make an L shape, so it is sky.",
      set: [[7,2]] },
    // 12
    { hint: "Row 2 needs 3 cloud cells. The open cells must all be cloud.",
      set: [[9,1]] },
    // 13
    { hint: "Column 2 needs 3 cloud cells. The open cells must all be cloud.",
      set: [[19,1],[25,1],[31,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
