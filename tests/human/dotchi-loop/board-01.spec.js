// Dotchi-Loop, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('dotchi-loop', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZG90Y2hpLWxvb3AiLCJkIjp7Im4iOjUsImciOiIwMzAzMDMwMzAzMDMwMDAzMDMwMjAwMDAwMDAxMDQwMDAwMDAwMTA0MDAwMDAwMDQwNCIsIm0iOiIwMjAwMDIwMTIyMDAwMDAwMTIyMDEwMDAwIn19',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[16,1],[35,1]] },
    // 2
    { hint: "The loop never enters a black circle.",
      set: [[0,2],[1,2],[21,2]] },
    // 3
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[20,2]] },
    // 4
    { hint: "The loop never enters a black circle.",
      set: [[4,2],[25,2]] },
    // 5
    { hint: "The loop never enters a black circle.",
      set: [[6,2],[7,2],[23,2],[28,2]] },
    // 6
    { hint: "The loop never enters a black circle.",
      set: [[24,2],[29,2]] },
    // 7
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[3,2]] },
    // 8
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[2,2]] },
    // 9
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[22,2]] },
    // 10
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[5,1],[27,1]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 12
    { hint: "The loop never enters a black circle.",
      set: [[13,2],[14,2],[32,2],[37,2]] },
    // 13
    { hint: "The loop never enters a black circle.",
      set: [[15,2],[33,2],[38,2]] },
    // 14
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[9,2]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[10,1]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[11,1]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[34,1]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[19,1]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[17,1]] },
    // 22
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[36,2]] },
    // 23
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[12,1],[31,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
