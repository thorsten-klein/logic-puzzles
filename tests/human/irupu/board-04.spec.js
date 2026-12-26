// Irupu, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('irupu', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiaXJ1cHUiLCJkIjp7Im4iOjcsIm0iOiIxMDAxMDAxMDAwMDAwMDAwMDAwMDAwMDExMDAxMDAwMDAwMDAwMDAwMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[0,1],[42,1]] },
    // 2
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[5,1],[48,1]] },
    // 3
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[6,2],[7,2],[43,2],[50,2]] },
    // 4
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 5
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 6
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[9,2],[10,2],[46,2],[53,2]] },
    // 7
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[11,2],[47,2],[54,2]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[4,1]] },
    // 9
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[55,1]] },
    // 11
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[12,2],[13,2],[57,2]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[56,1]] },
    // 13
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[15,2],[16,2],[60,2]] },
    // 14
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[17,2],[61,2]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[62,1]] },
    // 16
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[24,2],[63,2],[70,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
    // 18
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[25,2],[64,2],[71,2]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[19,1]] },
    // 20
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[27,2],[28,2],[67,2],[74,2]] },
    // 21
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[29,2],[68,2],[75,2]] },
    // 22
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[30,2],[77,2]] },
    // 23
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[36,2]] },
    // 24
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[31,2],[78,2]] },
    // 25
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[37,2]] },
    // 26
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[33,2],[34,2],[81,2]] },
    // 27
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[35,2],[82,2]] },
    // 28
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[38,2],[79,2]] },
    // 29
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[39,2],[80,2]] },
    // 30
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[40,2]] },
    // 31
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[41,2]] },
    // 32
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[83,2]] },
    // 33
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[76,2]] },
    // 34
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[69,2]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[22,1]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[21,1]] },
    // 38
    { hint: "The loop has 3 cells per circle, 18 in all, and it already reaches that many. No other cell can join it.",
      set: [[8,2],[14,2],[26,2],[32,2],[44,2],[45,2],[51,2],[52,2],[58,2],[59,2],[65,2],[66,2],[72,2],[73,2]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[20,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
