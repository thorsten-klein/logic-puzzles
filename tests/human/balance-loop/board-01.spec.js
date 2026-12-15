// Balance Loop, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('balance-loop', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiYmFsYW5jZS1sb29wIiwiZCI6eyJyIjo1LCJjIjo1LCJrIjoiLi4uLi4uLmJiLi4uLnd3Li5iLi4ud3cuLiIsIm4iOiIwMDAwMDAwMDAwMDAwMDAwMDAwMDAyMjAwIn19',
  steps: [
    // 1
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[36,1]] },
    // 2
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[31,2]] },
    // 3
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[16,2]] },
    // 4
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[35,2]] },
    // 5
    { hint: "The line must go on, and this is its only way out.",
      set: [[17,1]] },
    // 6
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[18,2]] },
    // 7
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 8
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[12,1]] },
    // 9
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
    // 10
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[13,2]] },
    // 11
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[14,1]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[32,2]] },
    // 13
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[15,1]] },
    // 14
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[33,2],[38,2]] },
    // 15
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[19,2]] },
    // 16
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[39,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[34,1]] },
    // 18
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[28,1]] },
    // 19
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 20
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[3,2]] },
    // 21
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[24,2]] },
    // 22
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[29,2]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[11,1]] },
    // 24
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[10,2]] },
    // 25
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[2,2]] },
    // 26
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[23,2]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
    // 28
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[1,2]] },
    // 29
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[22,2]] },
    // 30
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[5,1]] },
    // 31
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[27,2]] },
    // 32
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[9,2]] },
    // 33
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[0,2]] },
    // 34
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[20,2]] },
    // 35
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[21,2]] },
    // 36
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[4,1]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[25,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
