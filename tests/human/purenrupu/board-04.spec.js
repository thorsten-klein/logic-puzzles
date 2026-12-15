// Purenrupu, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('purenrupu', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoicHVyZW5ydXB1IiwiZCI6eyJyIjo2LCJjIjo2LCJiIjoiMTAwMDAwMDAwMDAwMDAwMDAwMTAwMDAxMTEwMDAwMTExMDAwIn19',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[4,1],[35,1]] },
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
      set: [[15,2],[42,2],[48,2]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[10,1]] },
    // 9
    { hint: "The loop never enters a black cell.",
      set: [[19,2],[47,2],[53,2]] },
    // 10
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[14,1],[41,1]] },
    // 11
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[9,2]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[24,1]] },
    // 13
    { hint: "The loop never enters a black cell.",
      set: [[20,2],[54,2]] },
    // 14
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[25,2]] },
    // 15
    { hint: "The loop never enters a black cell.",
      set: [[21,2],[49,2],[55,2]] },
    // 16
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[16,1],[43,1]] },
    // 17
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[11,2]] },
    // 18
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[26,2]] },
    // 19
    { hint: "The loop never enters a black cell.",
      set: [[27,2],[56,2]] },
    // 20
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[22,1],[50,1]] },
    // 21
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[17,2],[44,2]] },
    // 22
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[12,1],[38,1]] },
    // 23
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[28,1],[57,1]] },
    // 24
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[23,2],[51,2]] },
    // 25
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[18,1],[45,1]] },
    // 26
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[13,2],[39,2]] },
    // 27
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[58,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 29
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[46,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 31
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[32,2]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[7,1]] },
    // 34
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[33,2]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 36
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[34,2]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[8,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
