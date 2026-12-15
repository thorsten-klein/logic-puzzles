// Grand Tour, board 01 (size 2), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('grand-tour', 1, {
  size: 2,
  id: 'eyJ2IjoxLCJnIjoiZ3JhbmQtdG91ciIsImQiOnsibiI6NCwiZSI6IjEwLDEzIn19',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[0,1],[12,1]] },
    // 2
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[1,2]] },
    // 3
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[2,1],[14,1]] },
    // 4
    { hint: "The line must go on, and this is its only way out.",
      set: [[15,1]] },
    // 5
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[9,1],[20,1]] },
    // 6
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[21,2]] },
    // 7
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[11,1],[23,1]] },
    // 8
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[22,2]] },
    // 9
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[3,2]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[16,1]] },
    // 11
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[6,2]] },
    // 12
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[7,1],[17,1]] },
    // 13
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[4,2]] },
    // 14
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[5,2]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[19,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
