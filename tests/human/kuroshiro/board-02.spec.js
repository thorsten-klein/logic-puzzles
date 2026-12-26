// Kuroshiro, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kuroshiro', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoia3Vyb3NoaXJvIiwiZCI6eyJuIjo2LCJtIjoiMDAwMDAwMDIwMDAwMTAwMDAwMDAwMDAwMDAxMDAwMDIwMDAwIiwicHJlc2V0IjoiMDAwMDAwMDIwMDAwMDAwMDAyMDAwMjAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "The loop goes straight through the circle at A3, and one side of this line is blocked.",
      set: [[10,2]] },
    // 2
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[36,1],[42,1]] },
    // 3
    { hint: "The loop goes straight through the circle at C5, and one side of this line is blocked.",
      set: [[22,2]] },
    // 4
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[50,1],[56,1]] },
    // 5
    { hint: "The loop goes straight through the circle at B6, and one side of this line is blocked.",
      set: [[55,2]] },
    // 6
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[25,1],[26,1]] },
    // 7
    { hint: "The line must go on, and this is its only way out.",
      set: [[54,1]] },
    // 8
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[27,2]] },
    // 9
    { hint: "From the circle at B6 the loop has turned once already. It can not turn again before the next circle, so it goes straight on.",
      set: [[48,1]] },
    // 10
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[15,2]] },
    // 11
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[20,2]] },
    // 12
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[49,2]] },
    // 13
    { hint: "Suppose B4–C4 gets a line.\nNow the loop can not go straight on at the cell at B4. So B4–C4 gets a cross.",
      set: [[16,2]] },
    // 14
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[43,2]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 16
    { hint: "Suppose B3–C3 gets a line.\nNow the loop can not go straight on at the cell at B3. So B3–C3 gets a cross.",
      set: [[11,2]] },
    // 17
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[37,2]] },
    // 18
    { hint: "The loop goes straight through the circle at B2, and one side of this line is blocked.",
      set: [[31,2]] },
    // 19
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[5,1],[6,1]] },
    // 20
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[30,2]] },
    // 21
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[0,2]] },
    // 22
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[1,2]] },
    // 23
    { hint: "Suppose C1–C2 gets a line.\nNow the loop can not go straight on at the cell at C1. So C1–C2 gets a cross.",
      set: [[32,2]] },
    // 24
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[2,2]] },
    // 25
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
