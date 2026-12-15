// Mid-Loop, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mid-loop', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibWlkLWxvb3AiLCJkIjp7Im4iOjUsImMiOiIwMDEwMDAwMDAwMDEwMDEwMDAxMDAwMDAwIiwiZSI6IjIxLDI1In19',
  steps: [
    // 1
    { hint: "The loop passes every dot.",
      set: [[21,1]] },
    // 2
    { hint: "The loop passes every dot.",
      set: [[25,1]] },
    // 3
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[0,2]] },
    // 4
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[20,2]] },
    // 5
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 6
    { hint: "The line must go on, and this is its only way out.",
      set: [[4,1]] },
    // 7
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[5,2],[26,2]] },
    // 8
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 9
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[22,2]] },
    // 10
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[3,2]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 12
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[24,2]] },
    // 13
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 14
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[27,2]] },
    // 15
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[7,1]] },
    // 16
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[28,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[29,1]] },
    // 18
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[8,1]] },
    // 19
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[30,2]] },
    // 20
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[9,1]] },
    // 21
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2]] },
    // 22
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[32,1]] },
    // 24
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[11,2]] },
    // 25
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[33,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[34,1]] },
    // 27
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[12,2]] },
    // 28
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[35,2]] },
    // 29
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[16,2]] },
    // 30
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[13,2]] },
    // 31
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[36,2]] },
    // 32
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[17,2]] },
    // 33
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[14,1]] },
    // 34
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[37,2]] },
    // 35
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[18,2]] },
    // 36
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[15,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
