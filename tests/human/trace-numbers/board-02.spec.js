// Trace Numbers, board 02 (size 2), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('trace-numbers', 2, {
  size: 2,
  id: 'eyJ2IjoxLCJnIjoidHJhY2UtbnVtYmVycyIsImQiOnsibiI6NCwiZyI6Ii4zMTQuMi4zLi4uMi40MS4ifX0',
  steps: [
    // 1
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[0,1],[12,1]] },
    // 2
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[9,1],[20,1]] },
    // 3
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[10,2],[21,2]] },
    // 4
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[11,1],[23,1]] },
    // 5
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[22,2]] },
    // 6
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[1,2]] },
    // 7
    { hint: "The line must go on, and this is its only way out.",
      set: [[13,1]] },
    // 8
    { hint: "A line here would close a loop. Lines run from end to end.",
      set: [[3,2]] },
    // 9
    { hint: "The line must go on, and this is its only way out.",
      set: [[16,1]] },
    // 10
    { hint: "This cell already has two lines.",
      set: [[6,2]] },
    // 11
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[7,1],[17,1]] },
    // 12
    { hint: "This cell already has two lines.",
      set: [[4,2]] },
    // 13
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[2,2]] },
    // 14
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[14,1]] },
    // 15
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[15,1]] },
    // 16
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[19,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
