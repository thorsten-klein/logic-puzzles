// Dotchi-Loop, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('dotchi-loop', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZG90Y2hpLWxvb3AiLCJkIjp7Im4iOjYsImciOiIwMTAyMDIwMjAyMDIwMjAyMDIwMjAyMDYwMjAyMDIwNjA2MDYwMjAyMDMwNTA1MDAwMjA0MDMwNTA1MDAwNDA0MDQwNDA1MDAiLCJtIjoiMDAwMDIwMDEyMDAwMDIyMDIwMDAwMDEyMTAwMDAwMjAxMjAwIn19',
  steps: [
    // 1
    { hint: "The loop never enters a black circle.",
      set: [[3,2],[4,2],[34,2]] },
    // 2
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[35,2]] },
    // 3
    { hint: "The loop never enters a black circle.",
      set: [[6,2],[7,2],[32,2],[38,2]] },
    // 4
    { hint: "The loop never enters a black circle.",
      set: [[10,2],[11,2],[37,2],[43,2]] },
    // 5
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[5,1],[31,1]] },
    // 6
    { hint: "The loop never enters a black circle.",
      set: [[12,2],[44,2]] },
    // 7
    { hint: "The loop never enters a black circle.",
      set: [[13,2],[14,2],[40,2],[46,2]] },
    // 8
    { hint: "The loop never enters a black circle.",
      set: [[19,2],[47,2],[53,2]] },
    // 9
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[41,2]] },
    // 10
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[9,2]] },
    // 11
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[8,2]] },
    // 12
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[18,1],[52,1]] },
    // 13
    { hint: "The loop never enters a black circle.",
      set: [[25,2],[54,2]] },
    // 14
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[20,1],[48,1]] },
    // 15
    { hint: "The loop never enters a black circle.",
      set: [[27,2],[28,2],[57,2]] },
    // 16
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[26,1],[56,1]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[55,1]] },
    // 18
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[21,2],[49,2]] },
    // 19
    { hint: "Suppose A1–B1 gets a line.\nThen A1–A2 gets a line: the line must go on, and this is its only way out.\nNow the loop closes too early. So A1–B1 gets a cross.",
      set: [[0,2]] },
    // 20
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[30,2]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[33,1]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 28
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[15,2]] },
    // 29
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[16,2]] },
    // 30
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[17,2],[51,2]] },
    // 31
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[50,2]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[22,1]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
