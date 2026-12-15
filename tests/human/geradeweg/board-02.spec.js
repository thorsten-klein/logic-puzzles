// Geradeweg, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('geradeweg', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZ2VyYWRld2VnIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiLi4uMi4uLi4uMjIuLi4yLjIuLi4uLi4uLiJ9fQ',
  steps: [
    // 1
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 2
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[3,1]] },
    // 3
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[23,2]] },
    // 4
    { hint: "The line must go on, and this is its only way out.",
      set: [[24,1]] },
    // 5
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[1,2]] },
    // 6
    { hint: "The line must go on, and this is its only way out.",
      set: [[22,1]] },
    // 7
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[29,1]] },
    // 9
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[11,1]] },
    // 10
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[34,2]] },
    // 11
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 12
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[28,2]] },
    // 13
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[10,1]] },
    // 14
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[33,2]] },
    // 15
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[5,1]] },
    // 16
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[27,2]] },
    // 17
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[32,1]] },
    // 19
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[8,2]] },
    // 20
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[25,1],[30,1]] },
    // 21
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[0,2]] },
    // 22
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[20,2]] },
    // 23
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[21,2]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[4,1]] },
    // 25
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[26,2]] },
    // 26
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[31,2]] },
    // 27
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[12,1]] },
    // 28
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[35,2]] },
    // 29
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[16,2]] },
    // 30
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[13,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
