// Purenrupu, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('purenrupu', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoicHVyZW5ydXB1IiwiZCI6eyJyIjo2LCJjIjo2LCJiIjoiMTAwMTExMDAwMDExMDAwMDAxMDAwMDAwMDAwMDAwMDAwMTAwIn19',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[25,1],[54,1]] },
    // 2
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[29,1],[59,1]] },
    // 3
    { hint: "The loop never enters a black cell.",
      set: [[0,2],[30,2]] },
    // 4
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[1,1],[31,1]] },
    // 5
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[5,1],[36,1]] },
    // 6
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[6,2],[37,2]] },
    // 7
    { hint: "The loop never enters a black cell.",
      set: [[2,2],[3,2],[33,2]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[32,1]] },
    // 9
    { hint: "The loop never enters a black cell.",
      set: [[4,2],[34,2]] },
    // 10
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[35,2]] },
    // 11
    { hint: "The loop never enters a black cell.",
      set: [[8,2],[9,2],[40,2]] },
    // 12
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[7,1],[39,1]] },
    // 13
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[38,2]] },
    // 14
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[41,2]] },
    // 15
    { hint: "The loop never enters a black cell.",
      set: [[14,2],[47,2]] },
    // 16
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[13,1],[46,1]] },
    // 17
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[12,2],[45,2]] },
    // 18
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[11,1],[44,1]] },
    // 19
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[19,1],[53,1]] },
    // 20
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[18,2],[52,2]] },
    // 21
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[17,1],[51,1]] },
    // 22
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[16,2],[50,2]] },
    // 23
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[24,2]] },
    // 24
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[23,1],[58,1]] },
    // 25
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[22,2],[57,2]] },
    // 26
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[21,1],[56,1]] },
    // 27
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[28,2]] },
    // 28
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[27,2]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 30
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[55,2]] },
    // 31
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[10,2]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 34
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[15,2]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
