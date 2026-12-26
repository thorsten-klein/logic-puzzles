// Lighthouse Battleships, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('lighthouse-battleships', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoibGlnaHRob3VzZS1iYXR0bGVzaGlwcyIsImQiOnsibiI6OSwibCI6IjUsMCwwLDAsMCwwLDAsMCwwLDIsMCwwLDAsMCwxLDAsMCwwLDIsMCwzLDEsNSwwLDAsMywwLDIsMCwwLDAsMCwwLDIsMywzLDQsMCwwLDAsMCwwLDQsNSw1LDMsMCwwLDAsMCwwLDMsNCw0LDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwIiwiZyI6IjAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMTIwMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Ships never touch a lighthouse.",
      set: [[1,2],[10,2]] },
    // 2
    { hint: "Ships never touch a lighthouse.",
      set: [[19,2]] },
    // 3
    { hint: "Ships never touch a lighthouse.",
      set: [[4,2],[5,2],[6,2],[13,2],[15,2],[23,2],[24,2]] },
    // 4
    { hint: "This lighthouse already sees its 0 ship cells. The rest is water.",
      set: [[11,2],[12,2],[16,2],[17,2],[32,2],[41,2],[50,2],[59,2],[68,2],[77,2]] },
    // 5
    { hint: "Ships never touch a lighthouse.",
      set: [[28,2]] },
    // 6
    { hint: "Ships never touch a lighthouse.",
      set: [[29,2],[30,2]] },
    // 7
    { hint: "Ships never touch a lighthouse.",
      set: [[31,2]] },
    // 8
    { hint: "This lighthouse already sees its 0 ship cells. The rest is water.",
      set: [[26,2],[3,2],[39,2],[48,2],[57,2],[66,2],[75,2]] },
    // 9
    { hint: "Ships never touch a lighthouse.",
      set: [[37,2]] },
    // 10
    { hint: "Ships never touch a lighthouse.",
      set: [[46,2]] },
    // 11
    { hint: "Ships never touch a lighthouse.",
      set: [[54,2],[55,2]] },
    // 12
    { hint: "This lighthouse sees 4 ship cells; they must fill the open cells.",
      set: [[2,1],[7,1],[8,1],[63,1]] },
    // 13
    { hint: "This lighthouse already sees its 2 ship cells. The rest is water.",
      set: [[62,2],[80,2]] },
    // 14
    { hint: "This lighthouse sees 3 ship cells; they must fill the open cells.",
      set: [[38,1],[40,1]] },
    // 15
    { hint: "This lighthouse already sees its 2 ship cells. The rest is water.",
      set: [[47,2],[56,2],[65,2],[74,2]] },
    // 16
    { hint: "This lighthouse sees 2 ship cells; they must fill the open cells.",
      set: [[49,1]] },
    // 17
    { hint: "Ships never touch a lighthouse.",
      set: [[60,2],[61,2]] },
    // 18
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[73,2]] },
    // 19
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[79,2]] },
    // 20
    { hint: "This lighthouse sees 2 ship cells; they must fill the open cells.",
      set: [[70,1]] },
    // 21
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[78,2]] },
    // 22
    { hint: "This lighthouse sees 1 ship cells; they must fill the open cells.",
      set: [[69,1]] },
    // 23
    { hint: "Suppose B8 is a water cell.\nNow there are too many ships of 1 cell. So B8 is a ship part.",
      set: [[64,1]] },
    // 24
    { hint: "Suppose E7 is a water cell.\nNow there are too many ships of 2 cells. So E7 is a ship part.",
      set: [[58,1]] },
    // 25
    { hint: "Suppose E8 is a water cell.\nNow there are too many ships of 3 cells. So E8 is a ship part.",
      set: [[67,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
