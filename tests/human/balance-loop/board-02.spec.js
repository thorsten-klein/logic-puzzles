// Balance Loop, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('balance-loop', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiYmFsYW5jZS1sb29wIiwiZCI6eyJyIjo2LCJjIjo2LCJrIjoiYmJiLi5idy4uLi4udy4uLi4uLi4uLi53Li4uLi4uLi4uLi4uIiwibiI6IjcwNTAwODAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[0,1],[30,1]] },
    // 2
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[4,1],[35,1]] },
    // 3
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 4
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[10,1]] },
    // 5
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[1,1]] },
    // 6
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2]] },
    // 7
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[32,2]] },
    // 8
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[3,1]] },
    // 9
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[33,2]] },
    // 10
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[34,2]] },
    // 11
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 13
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[42,2]] },
    // 14
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 15
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[37,2]] },
    // 16
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 18
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[11,1]] },
    // 19
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[43,2]] },
    // 20
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[12,2]] },
    // 21
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[14,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 23
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[19,1]] },
    // 24
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[53,2]] },
    // 25
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[18,1]] },
    // 26
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[46,2],[52,2]] },
    // 27
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[8,2]] },
    // 28
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[40,2]] },
    // 29
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[13,2]] },
    // 30
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 31
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[38,2]] },
    // 32
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[39,2]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 34
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[45,2]] },
    // 35
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 36
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[48,2]] },
    // 37
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[16,2]] },
    // 38
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[49,2]] },
    // 39
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[17,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
