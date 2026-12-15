// Lighthouse Battleships, board 02 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('lighthouse-battleships', 2, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibGlnaHRob3VzZS1iYXR0bGVzaGlwcyIsImQiOnsibiI6NywibCI6IjQsNCwwLDAsMCwwLDAsMCwzLDAsMCwwLDAsMCwzLDMsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMywyLDAsMCwzLDUsMiw0LDMiLCJnIjoiMDAwMjAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Ships never touch a lighthouse.",
      set: [[7,2]] },
    // 2
    { hint: "Ships never touch a lighthouse.",
      set: [[2,2],[9,2]] },
    // 3
    { hint: "Ships never touch a lighthouse.",
      set: [[16,2]] },
    // 4
    { hint: "Ships never touch a lighthouse.",
      set: [[21,2],[22,2]] },
    // 5
    { hint: "Ships never touch a lighthouse.",
      set: [[23,2]] },
    // 6
    { hint: "Ships never touch a lighthouse.",
      set: [[32,2],[33,2],[34,2],[39,2]] },
    // 7
    { hint: "Ships never touch a lighthouse.",
      set: [[36,2],[37,2],[38,2],[43,2]] },
    // 8
    { hint: "This lighthouse sees 2 ship cells; they must fill the open cells.",
      set: [[42,1],[30,1]] },
    // 9
    { hint: "This lighthouse already sees its 1 ship cells. The rest is water.",
      set: [[4,2],[11,2],[18,2],[25,2]] },
    // 10
    { hint: "This lighthouse sees 3 ship cells; they must fill the open cells.",
      set: [[5,1],[6,1],[29,1]] },
    // 11
    { hint: "This lighthouse already sees its 3 ship cells. The rest is water.",
      set: [[28,2],[35,2]] },
    // 12
    { hint: "This lighthouse already sees its 1 ship cells. The rest is water.",
      set: [[13,2],[20,2],[27,2]] },
    // 13
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[12,2]] },
    // 14
    { hint: "This lighthouse sees 2 ship cells; they must fill the open cells.",
      set: [[10,1]] },
    // 15
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[24,2]] },
    // 16
    { hint: "This lighthouse sees 4 ship cells; they must fill the open cells.",
      set: [[17,1],[31,1]] },
    // 17
    { hint: "This lighthouse already sees its 2 ship cells. The rest is water.",
      set: [[19,2]] },
    // 18
    { hint: "This lighthouse sees 2 ship cells; they must fill the open cells.",
      set: [[26,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
