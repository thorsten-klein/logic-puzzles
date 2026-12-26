// Irupu, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('irupu', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiaXJ1cHUiLCJkIjp7Im4iOjYsIm0iOiIwMTAwMTAwMDAwMDAwMDAwMDAwMTAwMTAwMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[5,2],[30,2],[36,2]] },
    // 2
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[0,2]] },
    // 3
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[1,1],[31,1]] },
    // 4
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[6,2],[7,2],[32,2],[38,2]] },
    // 5
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 6
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 7
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[8,2],[33,2],[39,2]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 9
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[9,2],[35,2],[41,2]] },
    // 10
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[4,2]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[34,1]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 13
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[10,2],[42,2]] },
    // 14
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[11,2],[12,2],[44,2]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 16
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[13,2],[45,2]] },
    // 17
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[14,2],[47,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
    // 19
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[15,2],[48,2]] },
    // 20
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[19,2],[53,2]] },
    // 21
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[20,2],[54,2]] },
    // 22
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[25,2]] },
    // 23
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[21,2],[22,2],[50,2],[56,2]] },
    // 24
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[23,2],[51,2],[57,2]] },
    // 25
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[24,2],[59,2]] },
    // 26
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[29,2]] },
    // 27
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[26,2],[27,2]] },
    // 28
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[55,2]] },
    // 29
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[49,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[16,1]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[17,1]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
