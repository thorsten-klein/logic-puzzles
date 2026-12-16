// Irupu, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('irupu', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiaXJ1cHUiLCJkIjp7Im4iOjYsIm0iOiIwMDAwMDAwMDAwMDAwMDAwMDEwMDAwMDAwMDEwMDEwMDEwMDAifX0',
  steps: [
    // 1
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[0,2],[30,2]] },
    // 2
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[1,2],[31,2]] },
    // 3
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[2,2],[32,2]] },
    // 4
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[3,2],[33,2]] },
    // 5
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[4,2],[34,2]] },
    // 6
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[35,2]] },
    // 7
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[5,2],[36,2]] },
    // 8
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[6,2],[37,2]] },
    // 9
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[7,2],[38,2]] },
    // 10
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[8,2],[39,2]] },
    // 11
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[9,2],[40,2]] },
    // 12
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[41,2]] },
    // 13
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[14,1],[47,1]] },
    // 14
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[10,2],[42,2]] },
    // 15
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[11,2],[43,2]] },
    // 16
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[15,2],[48,2]] },
    // 17
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[16,2],[49,2]] },
    // 18
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[17,2],[18,2],[45,2],[51,2]] },
    // 19
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[19,2],[46,2],[52,2]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[13,1]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[12,1]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 25
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[20,2]] },
    // 26
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[54,2]] },
    // 27
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[25,2]] },
    // 28
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[21,2],[55,2]] },
    // 29
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[26,2]] },
    // 30
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[27,1],[56,1]] },
    // 31
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[22,2]] },
    // 32
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[23,2]] },
    // 33
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[57,2]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 35
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[24,2],[58,2]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[59,1]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[29,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
