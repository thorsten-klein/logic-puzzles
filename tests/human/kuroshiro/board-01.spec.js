// Kuroshiro, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kuroshiro', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoia3Vyb3NoaXJvIiwiZCI6eyJuIjo1LCJtIjoiMDAwMDAwMDAwMDAyMDAwMTAwMDEwMjAwMCJ9fQ',
  steps: [
    // 1
    { hint: "The loop goes straight through the circle at A4, and one side of this line is blocked.",
      set: [[12,2]] },
    // 2
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[30,1],[35,1]] },
    // 3
    { hint: "The line must go on, and this is its only way out.",
      set: [[16,1]] },
    // 4
    { hint: "The loop goes straight through the circle at E4, and one side of this line is blocked.",
      set: [[15,2]] },
    // 5
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[34,1],[39,1]] },
    // 6
    { hint: "The line must go on, and this is its only way out.",
      set: [[19,1]] },
    // 7
    { hint: "From the circle at E4 the loop has turned once already. It can not turn again before the next circle, so it goes straight on.",
      set: [[18,1]] },
    // 8
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[38,2]] },
    // 9
    { hint: "From the circle at E4 the loop has turned once already. It can not turn again before the next circle, so it goes straight on.",
      set: [[17,1]] },
    // 10
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[36,2]] },
    // 11
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[37,2]] },
    // 12
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[8,1]] },
    // 13
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[25,2]] },
    // 14
    { hint: "The loop goes straight through the circle at B3.",
      set: [[9,1]] },
    // 15
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[26,2],[31,2]] },
    // 16
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[13,2]] },
    // 17
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[14,2]] },
    // 18
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[32,2]] },
    // 19
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[33,2]] },
    // 20
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[10,1]] },
    // 21
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[27,2]] },
    // 22
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[0,2]] },
    // 23
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[20,2]] },
    // 24
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[4,2]] },
    // 25
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[1,2]] },
    // 26
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[21,2]] },
    // 27
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[5,2]] },
    // 28
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[2,2]] },
    // 29
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[22,2]] },
    // 30
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[6,2]] },
    // 31
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[3,2]] },
    // 32
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[23,2]] },
    // 33
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[24,2]] },
    // 34
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 35
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[28,2]] },
    // 36
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[29,2]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[11,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
