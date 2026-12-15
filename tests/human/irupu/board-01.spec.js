// Irupu, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('irupu', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiaXJ1cHUiLCJkIjp7Im4iOjUsIm0iOiIwMDAwMDAxMDAxMDAwMDEwMDAwMDAwMDEwIn19',
  steps: [
    // 1
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[5,1]] },
    // 2
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[6,1]] },
    // 3
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[22,2],[27,2]] },
    // 4
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[29,1]] },
    // 5
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[7,1]] },
    // 6
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[23,2],[28,2]] },
    // 7
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[24,2]] },
    // 8
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[3,2]] },
    // 9
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[2,2]] },
    // 10
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[1,2]] },
    // 11
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[17,1]] },
    // 12
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[18,1]] },
    // 13
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[37,2]] },
    // 14
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[19,1]] },
    // 15
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[38,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 17
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[0,2]] },
    // 18
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[20,2]] },
    // 19
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[21,2]] },
    // 20
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[26,1]] },
    // 21
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[4,2]] },
    // 22
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[25,2]] },
    // 23
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[8,2]] },
    // 24
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[30,2]] },
    // 25
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 26
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[31,1]] },
    // 28
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[32,2]] },
    // 29
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[11,2]] },
    // 30
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[33,2]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[34,1]] },
    // 32
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[15,2]] },
    // 33
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[14,2]] },
    // 34
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[13,2]] },
    // 35
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[12,2]] },
    // 36
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[35,2]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
