// Lighthouse Battleships, board 01 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('lighthouse-battleships', 1, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibGlnaHRob3VzZS1iYXR0bGVzaGlwcyIsImQiOnsibiI6NiwibCI6IjAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDQsNCwwLDAsMCwwLDAsMCwyLDAsMCwwLDIsMiwyLDAsMCwwLDMsMywzLDAsMCwwIiwiZyI6IjAwMDAwMjAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAxMCJ9fQ',
  steps: [
    // 1
    { hint: "Ships never touch a lighthouse.",
      set: [[6,2],[7,2],[18,2],[19,2]] },
    // 2
    { hint: "Ships never touch a lighthouse.",
      set: [[8,2],[14,2]] },
    // 3
    { hint: "Ships never touch a lighthouse.",
      set: [[15,2],[21,2],[27,2]] },
    // 4
    { hint: "This lighthouse sees 3 ship cells; they must fill the open cells.",
      set: [[16,1],[17,1],[0,1]] },
    // 5
    { hint: "This lighthouse sees 3 ship cells; they must fill the open cells.",
      set: [[1,1]] },
    // 6
    { hint: "This lighthouse already sees its 1 ship cells. The rest is water.",
      set: [[28,2],[29,2]] },
    // 7
    { hint: "Ships never touch a lighthouse.",
      set: [[33,2]] },
    // 8
    { hint: "This lighthouse sees 1 ship cells; they must fill the open cells.",
      set: [[2,1]] },
    // 9
    { hint: "This lighthouse already sees its 1 ship cells. The rest is water.",
      set: [[22,2],[23,2]] },
    // 10
    { hint: "This lighthouse already sees its 2 ship cells. The rest is water.",
      set: [[35,2]] },
    // 11
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[9,2]] },
    // 12
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[10,2]] },
    // 13
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[11,2]] },
    // 14
    { hint: "Suppose D1 is a ship part.\nNow there is a ship of 4 cells, longer than any in the fleet. So D1 is a water cell.",
      set: [[3,2]] },
    // 15
    { hint: "Suppose E1 is a water cell.\nNow a ship of the fleet is missing. So E1 is a ship part.",
      set: [[4,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
