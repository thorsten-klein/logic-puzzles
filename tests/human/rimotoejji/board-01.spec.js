// Rimotoejji, board 01 (size 2), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('rimotoejji', 1, {
  size: 2,
  id: 'eyJ2IjoxLCJnIjoicmltb3RvZWpqaSIsImQiOnsibiI6NCwiYyI6IjAwNTAwMDA1MCJ9fQ',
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
    { hint: "Suppose C2–D2 gets a line.\nThen C1–C2 gets a cross: a line here would close a small loop too early. The loop must be one single ring.\nNow the clue in row 1, column 3 can no longer be right. So C2–D2 gets a cross.",
      set: [[5,2]] },
    // 6
    { hint: "The line must go on, and this is its only way out.",
      set: [[19,1]] },
    // 7
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[8,2]] },
    // 8
    { hint: "Suppose B1–B2 gets a line.\nNow the clue in row 1, column 3 can no longer be right. So B1–B2 gets a cross.",
      set: [[13,2]] },
    // 9
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 10
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[14,2]] },
    // 11
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[4,1],[18,1]] },
    // 12
    { hint: "Suppose B3–C3 gets a cross.\nNow the clue in row 3, column 2 can no longer be right. So B3–C3 gets a line.",
      set: [[7,1]] },
    // 13
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[22,2]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[10,1]] },
    // 15
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[21,2]] },
    // 16
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[16,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 18
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[17,2]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
