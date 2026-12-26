// Lighthouse Battleships, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('lighthouse-battleships', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoibGlnaHRob3VzZS1iYXR0bGVzaGlwcyIsImQiOnsibiI6OCwibCI6IjIsNSwyLDAsMCwwLDAsMCwyLDAsMiwwLDAsMCwwLDAsMCw1LDIsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDMsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsNCw3LDAsMCwwLDAsMCwwLDIsNSwwLDAsMCwwLDAsMCwxLDQsMCwyLDMiLCJnIjoiMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Ships never touch a lighthouse.",
      set: [[9,2]] },
    // 2
    { hint: "Ships never touch a lighthouse.",
      set: [[3,2],[11,2]] },
    // 3
    { hint: "Ships never touch a lighthouse.",
      set: [[16,2]] },
    // 4
    { hint: "Ships never touch a lighthouse.",
      set: [[19,2]] },
    // 5
    { hint: "Ships never touch a lighthouse.",
      set: [[24,2],[25,2],[26,2]] },
    // 6
    { hint: "Ships never touch a lighthouse.",
      set: [[27,2]] },
    // 7
    { hint: "Ships never touch a lighthouse.",
      set: [[21,2],[22,2],[23,2],[29,2],[31,2],[37,2],[38,2],[39,2]] },
    // 8
    { hint: "Ships never touch a lighthouse.",
      set: [[34,2],[35,2],[36,2],[42,2],[50,2]] },
    // 9
    { hint: "Ships never touch a lighthouse.",
      set: [[45,2],[53,2]] },
    // 10
    { hint: "Ships never touch a lighthouse.",
      set: [[58,2]] },
    // 11
    { hint: "This lighthouse sees 1 ship cells; they must fill the open cells.",
      set: [[20,1]] },
    // 12
    { hint: "Ships never touch a lighthouse.",
      set: [[61,2]] },
    // 13
    { hint: "This lighthouse already sees its 0 ship cells. The rest is water.",
      set: [[56,2],[57,2]] },
    // 14
    { hint: "This lighthouse sees 4 ship cells; they must fill the open cells.",
      set: [[33,1],[41,1],[49,1]] },
    // 15
    { hint: "This lighthouse already sees its 1 ship cells. The rest is water.",
      set: [[48,2],[54,2],[55,2]] },
    // 16
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[13,2]] },
    // 17
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[32,2]] },
    // 18
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[40,2]] },
    // 19
    { hint: "This lighthouse sees 3 ship cells; they must fill the open cells.",
      set: [[46,1],[47,1]] },
    // 20
    { hint: "This lighthouse already sees its 1 ship cells. The rest is water.",
      set: [[6,2],[14,2]] },
    // 21
    { hint: "This lighthouse sees 2 ship cells; they must fill the open cells.",
      set: [[28,1]] },
    // 22
    { hint: "Suppose E1 is a water cell.\nThen E2 is a ship part, since this lighthouse sees 6 ship cells; they must fill the open cells.\nNow there are too many ships of 3 cells. So E1 is a ship part.",
      set: [[4,1]] },
    // 23
    { hint: "This lighthouse already sees its 1 ship cells. The rest is water.",
      set: [[5,2],[7,2]] },
    // 24
    { hint: "This lighthouse already sees its 6 ship cells. The rest is water.",
      set: [[12,2]] },
    // 25
    { hint: "This lighthouse sees 1 ship cells; they must fill the open cells.",
      set: [[15,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
