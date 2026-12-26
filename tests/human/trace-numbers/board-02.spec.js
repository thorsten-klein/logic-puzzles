// Trace Numbers, board 02 (size 2), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('trace-numbers', 2, {
  size: 2,
  id: 'eyJ2IjoxLCJnIjoidHJhY2UtbnVtYmVycyIsImQiOnsibiI6NCwiZyI6IjE0MTQyLi4uLjMyMzM0MTIifX0',
  steps: [
    // 1
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[9,1],[20,1]] },
    // 2
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[10,2],[21,2]] },
    // 3
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[11,1],[23,1]] },
    // 4
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[22,2]] },
    // 5
    { hint: "Suppose A1–B1 gets a line.\nNow the line from the cell at A1 meets the numbers in the wrong order. So A1–B1 gets a cross.",
      set: [[0,2]] },
    // 6
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[12,1]] },
    // 7
    { hint: "Suppose B1–C1 gets a line.\nNow the line from the cell at C1 meets the numbers in the wrong order. So B1–C1 gets a cross.",
      set: [[1,2]] },
    // 8
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[13,1]] },
    // 9
    { hint: "Suppose C1–D1 gets a line.\nNow the line from the cell at C1 meets the numbers in the wrong order. So C1–D1 gets a cross.",
      set: [[2,2]] },
    // 10
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[14,1]] },
    // 11
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[15,1]] },
    // 12
    { hint: "Suppose A2–B2 gets a line.\nNow the line from the cell at A1 meets the numbers in the wrong order. So A2–B2 gets a cross.",
      set: [[3,2]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[16,1]] },
    // 14
    { hint: "This cell already has two lines.",
      set: [[6,2]] },
    // 15
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[7,1],[17,1]] },
    // 16
    { hint: "This cell already has two lines.",
      set: [[4,2]] },
    // 17
    { hint: "Suppose C2–D2 gets a line.\nNow the line from the cell at C1 meets the numbers in the wrong order. So C2–D2 gets a cross.",
      set: [[5,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
    // 19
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
