// Kuroshiro, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kuroshiro', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoia3Vyb3NoaXJvIiwiZCI6eyJuIjo1LCJtIjoiMDAwMjAwMDEwMTAwMDAwMDAwMDAwMDAyMCJ9fQ',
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
      set: [[7,2]] },
    // 6
    { hint: "The line must go on, and this is its only way out.",
      set: [[29,1]] },
    // 7
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[18,1]] },
    // 8
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[19,1]] },
    // 9
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[38,2]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 11
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[11,2]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[34,1]] },
    // 13
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[15,2]] },
    // 14
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[22,1]] },
    // 15
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[1,2]] },
    // 16
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 17
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 19
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[28,2]] },
    // 20
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 21
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[33,2]] },
    // 22
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[14,2]] },
    // 23
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[32,1]] },
    // 24
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[9,2]] },
    // 25
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[0,2]] },
    // 26
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[20,2]] },
    // 27
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[21,2]] },
    // 28
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[4,2]] },
    // 29
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[25,2]] },
    // 30
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[26,2]] },
    // 31
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[8,2]] },
    // 32
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[30,2]] },
    // 33
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[31,2]] },
    // 34
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[12,2]] },
    // 35
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[35,2]] },
    // 36
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[16,2]] },
    // 37
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[13,2]] },
    // 38
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[36,2]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
