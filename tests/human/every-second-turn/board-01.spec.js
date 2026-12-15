// Every Second Turn, board 01 (size 2), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('every-second-turn', 1, {
  size: 2,
  id: 'eyJ2IjoxLCJnIjoiZXZlcnktc2Vjb25kLXR1cm4iLCJkIjp7Im4iOjQsIm8iOiIxMDEwMDAwMDAxMDAwMDAxIiwiZSI6IiJ9fQ',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[0,1],[12,1]] },
    // 2
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[2,1],[15,1]] },
    // 3
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[9,1],[20,1]] },
    // 4
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[11,1],[23,1]] },
    // 5
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[1,2]] },
    // 6
    { hint: "The line must go on, and this is its only way out.",
      set: [[13,1]] },
    // 7
    { hint: "The line must go on, and this is its only way out.",
      set: [[14,1]] },
    // 8
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[3,2]] },
    // 9
    { hint: "The line must go on, and this is its only way out.",
      set: [[16,1]] },
    // 10
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[6,2]] },
    // 11
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[5,2]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[19,1]] },
    // 13
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[8,2]] },
    // 14
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[4,2]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[17,1]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
    // 17
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[21,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[7,1]] },
    // 19
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[22,2]] },
    // 20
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
