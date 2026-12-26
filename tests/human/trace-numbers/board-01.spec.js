// Trace Numbers, board 01 (size 2), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('trace-numbers', 1, {
  size: 2,
  id: 'eyJ2IjoxLCJnIjoidHJhY2UtbnVtYmVycyIsImQiOnsibiI6NCwiZyI6Ii4xMy4yLi4uLjEyMi4zMzEifX0',
  steps: [
    // 1
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[0,1],[12,1]] },
    // 2
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[1,2],[13,2]] },
    // 3
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[2,1],[15,1]] },
    // 4
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[14,2]] },
    // 5
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[9,1],[20,1]] },
    // 6
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[10,2],[21,2]] },
    // 7
    { hint: "Suppose A3–B3 gets a line.\nNow the line from the cell at B3 meets the numbers in the wrong order. So A3–B3 gets a cross.",
      set: [[6,2]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[16,1]] },
    // 9
    { hint: "This cell already has two lines.",
      set: [[3,2]] },
    // 10
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[4,1],[17,1]] },
    // 11
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[7,2]] },
    // 12
    { hint: "Suppose C2–D2 gets a line.\nNow the line from the cell at B3 meets the numbers in the wrong order. So C2–D2 gets a cross.",
      set: [[5,2]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[19,1]] },
    // 15
    { hint: "Suppose C3–D3 gets a line.\nNow the line from the cell at B3 meets the numbers in the wrong order. So C3–D3 gets a cross.",
      set: [[8,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[22,1]] },
    // 17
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
