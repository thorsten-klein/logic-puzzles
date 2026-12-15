// Wamuzu, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('wamuzu', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoid2FtdXp1IiwiZCI6eyJuIjo0LCJlIjoiMTAxMTExMDAwMTEwMTExMCJ9fQ',
  steps: [
    // 1
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[11,1],[23,1]] },
    // 2
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[10,2],[22,2]] },
    // 3
    { hint: "A line turns in every cell, so it can not go straight on here.",
      set: [[19,2]] },
    // 4
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[5,1],[15,1]] },
    // 5
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[2,2]] },
    // 6
    { hint: "The line must go on, and this is its only way out.",
      set: [[8,1]] },
    // 7
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[7,2],[18,2]] },
    // 8
    { hint: "A line turns in every cell, so it can not go straight on here.",
      set: [[4,2]] },
    // 9
    { hint: "The line must go on, and this is its only way out.",
      set: [[14,1]] },
    // 10
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[1,2]] },
    // 11
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[0,1],[13,1]] },
    // 12
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[12,2]] },
    // 13
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[3,2],[17,2]] },
    // 14
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[16,1]] },
    // 15
    { hint: "A line turns in every cell, so it can not go straight on here.",
      set: [[20,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
    // 17
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[21,2]] },
    // 18
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[9,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
