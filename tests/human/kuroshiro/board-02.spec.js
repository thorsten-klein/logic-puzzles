// Kuroshiro, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kuroshiro', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoia3Vyb3NoaXJvIiwiZCI6eyJuIjo2LCJtIjoiMDAwMDAwMDIwMDAwMDAwMDAwMTAwMDAwMDAxMDAwMDIwMDAwIn19',
  steps: [
    // 1
    { hint: "The loop goes straight through the circle at A4, and one side of this line is blocked.",
      set: [[15,2]] },
    // 2
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[42,1],[48,1]] },
    // 3
    { hint: "The loop goes straight through the circle at B6, and one side of this line is blocked.",
      set: [[55,2]] },
    // 4
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[25,1],[26,1]] },
    // 5
    { hint: "The line must go on, and this is its only way out.",
      set: [[54,1]] },
    // 6
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[20,2]] },
    // 7
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 9
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[0,2]] },
    // 10
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[30,2]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
    // 12
    { hint: "The loop goes straight through the circle at B2.",
      set: [[6,1]] },
    // 13
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2],[37,2]] },
    // 14
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[1,2]] },
    // 15
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[2,2]] },
    // 16
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[32,2]] },
    // 17
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[21,2]] },
    // 18
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[49,2]] },
    // 19
    { hint: "The loop goes straight through the circle at C5, and one side of this line is blocked.",
      set: [[22,2]] },
    // 20
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[50,1],[56,1]] },
    // 21
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[27,2]] },
    // 22
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[11,2]] },
    // 23
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[43,2]] },
    // 24
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[16,2]] },
    // 25
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[17,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 27
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[3,2]] },
    // 28
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[33,2]] },
    // 29
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[4,2]] },
    // 30
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[34,2]] },
    // 31
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[35,2]] },
    // 32
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 33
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
