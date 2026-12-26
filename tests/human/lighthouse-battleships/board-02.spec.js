// Lighthouse Battleships, board 02 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('lighthouse-battleships', 2, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibGlnaHRob3VzZS1iYXR0bGVzaGlwcyIsImQiOnsibiI6NywibCI6IjAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMiwyLDAsMCwwLDAsMCwzLDMsMCwwLDAsMCwwLDEsMSwwLDAsMCwzLDIsMSwwLDAsMCwwLDYsNSw0LDAsMCwwLDAiLCJnIjoiMDAwMDEwMDAwMDAwMDAxMDAwMDAwMTAwMDAxMDAwMDAwMDAwMDAwMDAwMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Ships never touch a lighthouse.",
      set: [[8,2],[9,2],[10,2],[15,2],[22,2]] },
    // 2
    { hint: "This lighthouse already sees its 1 ship cells. The rest is water.",
      set: [[18,2],[19,2],[20,2],[2,2]] },
    // 3
    { hint: "Ships never touch a lighthouse.",
      set: [[11,2],[25,2]] },
    // 4
    { hint: "This lighthouse already sees its 1 ship cells. The rest is water.",
      set: [[3,2],[38,2],[45,2]] },
    // 5
    { hint: "Ships never touch a lighthouse.",
      set: [[29,2]] },
    // 6
    { hint: "This lighthouse already sees its 2 ship cells. The rest is water.",
      set: [[27,2]] },
    // 7
    { hint: "Ships never touch a lighthouse.",
      set: [[32,2]] },
    // 8
    { hint: "This lighthouse already sees its 0 ship cells. The rest is water.",
      set: [[28,2],[33,2],[34,2]] },
    // 9
    { hint: "Ships never touch a lighthouse.",
      set: [[39,2]] },
    // 10
    { hint: "This lighthouse already sees its 2 ship cells. The rest is water.",
      set: [[40,2],[41,2],[0,2],[7,2]] },
    // 11
    { hint: "This lighthouse sees 1 ship cells; they must fill the open cells.",
      set: [[1,1]] },
    // 12
    { hint: "This lighthouse sees 5 ship cells; they must fill the open cells.",
      set: [[46,1],[47,1],[48,1]] },
    // 13
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[12,2]] },
    // 14
    { hint: "Suppose F1 is a water cell.\nNow there are too many ships of 1 cell. So F1 is a ship part.",
      set: [[5,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
