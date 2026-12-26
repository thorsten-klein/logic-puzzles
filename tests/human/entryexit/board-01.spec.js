// EntryExit, board 01 (size 2), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('entryexit', 1, {
  size: 2,
  id: 'eyJ2IjoxLCJnIjoiZW50cnlleGl0IiwiZCI6eyJuIjo0LCJnIjoiMDIwMjAzMDQwMTAyMDMwMDAxMDIwMzAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[0,1],[12,1]] },
    // 2
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[2,1],[15,1]] },
    // 3
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[9,1],[20,1]] },
    // 4
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[11,1],[23,1]] },
    // 5
    { hint: "This region is already entered and left once. The loop crosses no more of its border.",
      set: [[5,2],[8,2],[21,2],[22,2]] },
    // 6
    { hint: "The line must go on, and this is its only way out.",
      set: [[19,1]] },
    // 7
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[7,1],[18,1]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[10,1]] },
    // 9
    { hint: "This region is already entered and left once. The loop crosses no more of its border.",
      set: [[3,2],[6,2]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[16,1]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[17,1]] },
    // 12
    { hint: "This region is already entered and left once. The loop crosses no more of its border.",
      set: [[1,2],[4,2]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[13,1]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[14,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
