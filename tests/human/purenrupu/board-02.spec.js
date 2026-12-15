// Purenrupu, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('purenrupu', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoicHVyZW5ydXB1IiwiZCI6eyJyIjo1LCJjIjo1LCJiIjoiMDAxMDAwMDAwMDAwMDAwMTAwMDAxMTAwMSJ9fQ',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[0,1],[20,1]] },
    // 2
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[3,1],[24,1]] },
    // 3
    { hint: "The loop never enters a black cell.",
      set: [[1,2],[2,2],[22,2]] },
    // 4
    { hint: "The line must go on, and this is its only way out.",
      set: [[21,1]] },
    // 5
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 6
    { hint: "The loop never enters a black cell.",
      set: [[12,2],[30,2],[35,2]] },
    // 7
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[8,1],[25,1]] },
    // 8
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[4,2]] },
    // 9
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[16,2]] },
    // 10
    { hint: "The loop never enters a black cell.",
      set: [[17,2],[36,2]] },
    // 11
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[13,1],[31,1]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[9,2],[26,2]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
    // 14
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[18,1],[37,1]] },
    // 15
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[14,2],[32,2]] },
    // 16
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[10,1],[27,1]] },
    // 17
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[6,2]] },
    // 18
    { hint: "The loop never enters a black cell.",
      set: [[19,2],[39,2]] },
    // 19
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[15,1],[34,1]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
    // 21
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[33,2]] },
    // 22
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[7,2]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[29,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
