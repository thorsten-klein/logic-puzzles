// Purenrupu, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('purenrupu', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoicHVyZW5ydXB1IiwiZCI6eyJyIjo1LCJjIjo1LCJiIjoiMDAwMTEwMDAwMTEwMDAwMTEwMDAxMTEwMCJ9fQ',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[0,1],[20,1]] },
    // 2
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[19,1],[39,1]] },
    // 3
    { hint: "The loop never enters a black cell.",
      set: [[2,2],[3,2],[23,2]] },
    // 4
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[1,1],[22,1]] },
    // 5
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[21,2]] },
    // 6
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[24,2]] },
    // 7
    { hint: "The loop never enters a black cell.",
      set: [[7,2],[29,2]] },
    // 8
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[6,1],[28,1]] },
    // 9
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[5,2],[27,2]] },
    // 10
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[4,1],[26,1]] },
    // 11
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[25,2]] },
    // 12
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[11,1],[34,1]] },
    // 13
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[10,2],[33,2]] },
    // 14
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[9,1],[32,1]] },
    // 15
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[8,2],[31,2]] },
    // 16
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[30,2]] },
    // 17
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[15,2]] },
    // 18
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[14,1],[38,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
