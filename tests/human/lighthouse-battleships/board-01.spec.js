// Lighthouse Battleships, board 01 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('lighthouse-battleships', 1, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibGlnaHRob3VzZS1iYXR0bGVzaGlwcyIsImQiOnsibiI6NiwibCI6IjAsMCwwLDAsMyw0LDAsMCwwLDAsMCwyLDAsMCwwLDAsMCwzLDAsMCwwLDAsMCwwLDAsMCwwLDQsMCwwLDAsMCwwLDMsMCwwIiwiZyI6IjIwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAxMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Ships never touch a lighthouse.",
      set: [[3,2],[9,2],[10,2]] },
    // 2
    { hint: "Ships never touch a lighthouse.",
      set: [[16,2]] },
    // 3
    { hint: "Ships never touch a lighthouse.",
      set: [[22,2],[23,2]] },
    // 4
    { hint: "Ships never touch a lighthouse.",
      set: [[20,2],[21,2],[26,2],[28,2],[32,2],[34,2]] },
    // 5
    { hint: "This lighthouse sees 2 ship cells; they must fill the open cells.",
      set: [[1,1],[2,1]] },
    // 6
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[6,2]] },
    // 7
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[8,2]] },
    // 8
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[7,2]] },
    // 9
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[24,2]] },
    // 10
    { hint: "This lighthouse sees 3 ship cells; they must fill the open cells.",
      set: [[25,1],[29,1],[15,1]] },
    // 11
    { hint: "This lighthouse already sees its 3 ship cells. The rest is water.",
      set: [[35,2]] },
    // 12
    { hint: "This lighthouse already sees its 2 ship cells. The rest is water.",
      set: [[12,2],[13,2],[14,2]] },
    // 13
    { hint: "This lighthouse already sees its 2 ship cells. The rest is water.",
      set: [[30,2]] },
    // 14
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[18,2]] },
    // 15
    { hint: "Suppose B4 is a water cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a ship part.",
      set: [[19,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
