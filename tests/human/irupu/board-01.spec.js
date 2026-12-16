// Irupu, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('irupu', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiaXJ1cHUiLCJkIjp7Im4iOjUsIm0iOiIwMTAwMDAwMDAwMTAwMDAwMTAxMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[3,2],[24,2]] },
    // 2
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[5,2],[6,2],[22,2],[27,2]] },
    // 3
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[7,2],[29,2]] },
    // 4
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[11,2],[34,2]] },
    // 5
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[17,2],[18,2],[37,2]] },
    // 6
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[19,2],[39,2]] },
    // 7
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[15,2]] },
    // 8
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[38,2]] },
    // 9
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[14,1],[33,1]] },
    // 10
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[1,1]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 14
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[10,2]] },
    // 15
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 16
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[32,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[13,1]] },
    // 18
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[16,2],[36,2]] },
    // 19
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[35,2]] },
    // 20
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[12,1]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
    // 22
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2]] },
    // 23
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[4,2]] },
    // 24
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[0,1]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[20,1]] },
    // 26
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[21,2]] },
    // 27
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
