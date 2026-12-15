// Geradeweg, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('geradeweg', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiZ2VyYWRld2VnIiwiZCI6eyJyIjo0LCJjIjo0LCJnIjoiLi4zLi4yLi4zLi4uLi4uLiJ9fQ',
  steps: [
    // 1
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[1,1]] },
    // 2
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[16,1]] },
    // 3
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[0,1]] },
    // 4
    { hint: "The line must go on, and this is its only way out.",
      set: [[12,1]] },
    // 5
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[13,2]] },
    // 6
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[3,2]] },
    // 7
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[4,1],[17,1]] },
    // 8
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 9
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[14,2]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[15,1]] },
    // 11
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[5,1]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[18,2]] },
    // 13
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[19,2]] },
    // 14
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[20,1]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[9,1]] },
    // 17
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[21,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
