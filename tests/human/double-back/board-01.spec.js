// Double Back, board 01 (size 2), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('double-back', 1, {
  size: 2,
  id: 'eyJ2IjoxLCJnIjoiZG91YmxlLWJhY2siLCJkIjp7Im4iOjQsImciOiIwMDAwMDAwMTAyMDIwMTAxMDIwMjAxMDEwMjAyMDIwMSJ9fQ',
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
    { hint: "The loop must visit this region twice, and only these border crossings are left.",
      set: [[13,1],[14,1]] },
    // 6
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[1,2]] },
    // 7
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[3,2]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[16,1]] },
    // 9
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[6,2]] },
    // 10
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[5,2]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[19,1]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[8,2]] },
    // 13
    { hint: "Suppose B2–C2 gets a line.\nThen B3–C3 and C3–C4 get a cross: this region is already visited twice. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at C3. So B2–C2 gets a cross.",
      set: [[4,2]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[17,1]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
    // 16
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[21,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[7,1]] },
    // 18
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[22,2]] },
    // 19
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
