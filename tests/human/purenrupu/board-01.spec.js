// Purenrupu, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('purenrupu', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoicHVyZW5ydXB1IiwiZCI6eyJyIjo0LCJjIjo0LCJiIjoiMDAwMTAwMDAwMDAwMDAwMSJ9fQ',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[0,1],[12,1]] },
    // 2
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[9,1],[20,1]] },
    // 3
    { hint: "The loop never enters a black cell.",
      set: [[2,2],[15,2]] },
    // 4
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[1,1],[14,1]] },
    // 5
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[13,2]] },
    // 6
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[5,1],[19,1]] },
    // 7
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[4,2],[18,2]] },
    // 8
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[3,1],[17,1]] },
    // 9
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[16,2]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
    // 11
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[7,2],[21,2]] },
    // 12
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[8,1],[22,1]] },
    // 13
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[23,2]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[10,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
