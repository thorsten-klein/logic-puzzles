// Lighthouse Battleships, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('lighthouse-battleships', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoibGlnaHRob3VzZS1iYXR0bGVzaGlwcyIsImQiOnsibiI6OCwibCI6IjAsMCwwLDAsMCwwLDAsMiwwLDAsMCwwLDAsMCwwLDAsMCwwLDIsMCwwLDAsMCwyLDAsMCwyLDMsNCwwLDIsMiwwLDAsMCwwLDAsMCwyLDIsMCwwLDAsMCwwLDAsMywzLDAsMCwwLDAsMCwwLDEsMSwwLDAsMCwwLDQsMCwwLDIiLCJnIjoiMjAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAyMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Ships never touch a lighthouse.",
      set: [[6,2],[14,2],[15,2]] },
    // 2
    { hint: "Ships never touch a lighthouse.",
      set: [[9,2],[10,2],[11,2],[17,2],[19,2],[25,2]] },
    // 3
    { hint: "Ships never touch a lighthouse.",
      set: [[22,2]] },
    // 4
    { hint: "Ships never touch a lighthouse.",
      set: [[33,2],[34,2],[35,2]] },
    // 5
    { hint: "Ships never touch a lighthouse.",
      set: [[20,2],[36,2]] },
    // 6
    { hint: "Ships never touch a lighthouse.",
      set: [[21,2],[29,2],[37,2]] },
    // 7
    { hint: "This lighthouse sees 1 ship cells; they must fill the open cells.",
      set: [[16,1]] },
    // 8
    { hint: "This lighthouse already sees its 1 ship cells. The rest is water.",
      set: [[2,2],[42,2],[50,2],[58,2]] },
    // 9
    { hint: "This lighthouse sees 1 ship cells; they must fill the open cells.",
      set: [[24,1]] },
    // 10
    { hint: "This lighthouse already sees its 1 ship cells. The rest is water.",
      set: [[62,2]] },
    // 11
    { hint: "Ships never touch a lighthouse.",
      set: [[45,2]] },
    // 12
    { hint: "This lighthouse sees 1 ship cells; they must fill the open cells.",
      set: [[32,1]] },
    // 13
    { hint: "Ships never touch a lighthouse.",
      set: [[53,2]] },
    // 14
    { hint: "Ships never touch a lighthouse.",
      set: [[61,2]] },
    // 15
    { hint: "This lighthouse already sees its 0 ship cells. The rest is water.",
      set: [[48,2],[49,2],[51,2],[52,2]] },
    // 16
    { hint: "Ships never touch a lighthouse.",
      set: [[59,2]] },
    // 17
    { hint: "This lighthouse sees 1 ship cells; they must fill the open cells.",
      set: [[57,1]] },
    // 18
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[41,2]] },
    // 19
    { hint: "Suppose A6 is a ship part.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A6 must be a water cell.",
      set: [[40,2]] },
    // 20
    { hint: "This lighthouse sees 2 ship cells; they must fill the open cells.",
      set: [[43,1],[44,1]] },
    // 21
    { hint: "This lighthouse already sees its 2 ship cells. The rest is water.",
      set: [[3,2]] },
    // 22
    { hint: "Suppose A2 is a ship part.\nThen B1 is a water cell, since ships may not touch at a corner. This cell is water.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a water cell.",
      set: [[8,2]] },
    // 23
    { hint: "Suppose F1 is a ship part.\nThen B1 and E1 are water cells, since this lighthouse already sees its 1 ship cells. The rest is water.\nThen E2 is a ship part, since this lighthouse sees 3 ship cells; they must fill the open cells.\nNow a rule is broken at F1 and E2: Ships may not touch at a corner. This cell is water.\nThat is not possible, so F1 must be a water cell.",
      set: [[5,2]] },
    // 24
    { hint: "Suppose B1 is a water cell.\nThen E1 is a ship part, since this lighthouse sees 1 ship cells; they must fill the open cells.\nThen E2 is a water cell, since this lighthouse already sees its 3 ship cells. The rest is water.\nThen F2 is a water cell, since ships may not touch at a corner. This cell is water.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a ship part.",
      set: [[1,1]] },
    // 25
    { hint: "This lighthouse already sees its 1 ship cells. The rest is water.",
      set: [[4,2]] },
    // 26
    { hint: "This lighthouse sees 3 ship cells; they must fill the open cells.",
      set: [[12,1]] },
    // 27
    { hint: "Suppose F2 is a water cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F2 must be a ship part.",
      set: [[13,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
