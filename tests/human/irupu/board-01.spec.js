// Irupu, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('irupu', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiaXJ1cHUiLCJkIjp7Im4iOjUsIm0iOiIwMDAwMDEwMDEwMDAwMDAwMDAwMDEwMDEwIn19',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[16,1],[35,1]] },
    // 2
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[0,2],[1,2],[21,2]] },
    // 3
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[20,2]] },
    // 4
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[4,1],[25,1]] },
    // 5
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[2,2],[22,2]] },
    // 6
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[3,2],[24,2]] },
    // 7
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[23,2]] },
    // 8
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[8,2],[9,2],[26,2],[31,2]] },
    // 9
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
    // 11
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[12,2]] },
    // 12
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[10,2],[27,2],[32,2]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
    // 14
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[11,2],[29,2],[34,2]] },
    // 15
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[7,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[33,1]] },
    // 18
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[13,2],[36,2]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[17,1]] },
    // 20
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[14,2],[37,2]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
    // 22
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[15,2],[39,2]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
