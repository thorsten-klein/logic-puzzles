// Wamuzu, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('wamuzu', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoid2FtdXp1IiwiZCI6eyJuIjo2LCJlIjoiMTAxMDExMTEwMDEwMDExMTExMTAwMTEwMTAwMTAxMDEwMTAwIn19',
  steps: [
    // 1
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[25,1],[54,1]] },
    // 2
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[20,2],[48,2]] },
    // 3
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[26,2],[55,2]] },
    // 4
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[21,1],[49,1]] },
    // 5
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[27,1],[56,1]] },
    // 6
    { hint: "This cell already has two lines.",
      set: [[22,2],[50,2]] },
    // 7
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[28,2],[57,2]] },
    // 8
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[29,1],[58,1]] },
    // 9
    { hint: "The line must go on, and this is its only way out.",
      set: [[59,1]] },
    // 10
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[24,2],[53,2]] },
    // 11
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[19,1],[47,1]] },
    // 12
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[14,2],[41,2]] },
    // 13
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[9,1],[35,1]] },
    // 14
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[4,2]] },
    // 15
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[8,2],[34,2],[40,2]] },
    // 16
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[3,1]] },
    // 17
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[18,2],[46,2],[52,2]] },
    // 18
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[13,1]] },
    // 19
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[12,2],[39,2],[45,2]] },
    // 20
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[7,1],[33,1]] },
    // 21
    { hint: "This cell already has two lines.",
      set: [[2,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 23
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[51,2]] },
    // 24
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[17,1]] },
    // 25
    { hint: "A line turns in every cell, so it can not go straight on here.",
      set: [[6,2]] },
    // 26
    { hint: "A line turns in every cell, so it can not go straight on here.",
      set: [[43,2]] },
    // 27
    { hint: "A line turns in every cell, so it can not go straight on here.",
      set: [[16,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[15,1]] },
    // 29
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[42,2]] },
    // 30
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[10,1],[36,1]] },
    // 31
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[5,2],[30,2]] },
    // 32
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[0,1]] },
    // 33
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[11,2],[37,2]] },
    // 34
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[31,1]] },
    // 35
    { hint: "This cell already has two lines.",
      set: [[1,2]] },
    // 36
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[32,1]] },
    // 37
    { hint: "This cell already has two lines.",
      set: [[38,2]] },
    // 38
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[44,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
