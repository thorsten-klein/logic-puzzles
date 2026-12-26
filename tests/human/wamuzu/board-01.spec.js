// Wamuzu, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('wamuzu', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoid2FtdXp1IiwiZCI6eyJuIjo0LCJlIjoiMTExMDAwMTExMTExMDAxMCJ9fQ',
  steps: [
    // 1
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[2,1],[15,1]] },
    // 2
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[1,2],[14,2]] },
    // 3
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[5,2],[19,2]] },
    // 4
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[9,1],[20,1]] },
    // 5
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[6,2],[16,2]] },
    // 6
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[3,1],[12,1]] },
    // 7
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[0,2]] },
    // 8
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[13,1]] },
    // 9
    { hint: "This cell already has two lines.",
      set: [[4,2],[17,2]] },
    // 10
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[18,1]] },
    // 11
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[7,2],[8,2],[22,2]] },
    // 12
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[21,1]] },
    // 13
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[23,1]] },
    // 14
    { hint: "This cell already has two lines.",
      set: [[10,2]] },
    // 15
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[11,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
