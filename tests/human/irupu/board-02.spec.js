// Irupu, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('irupu', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiaXJ1cHUiLCJkIjp7Im4iOjYsIm0iOiIwMDAxMDAwMDAwMDAxMDAwMDAwMDExMDAwMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[0,1]] },
    // 2
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
    // 3
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[1,1]] },
    // 4
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2]] },
    // 5
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 6
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[32,2]] },
    // 7
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[15,1]] },
    // 8
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[16,1]] },
    // 9
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[43,2],[49,2]] },
    // 10
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[17,1]] },
    // 11
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[44,2],[50,2]] },
    // 12
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[33,1]] },
    // 13
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[3,2]] },
    // 14
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[4,2]] },
    // 15
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[34,2]] },
    // 16
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[35,2]] },
    // 17
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 19
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 20
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[37,2]] },
    // 21
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 22
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[38,2]] },
    // 23
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 24
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[41,2]] },
    // 25
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[8,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 27
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[40,2]] },
    // 28
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 30
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[11,2]] },
    // 31
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[12,2]] },
    // 32
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[48,2]] },
    // 33
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[13,2]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
