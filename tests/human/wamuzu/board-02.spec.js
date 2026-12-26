// Wamuzu, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('wamuzu', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoid2FtdXp1IiwiZCI6eyJuIjo1LCJlIjoiMTEwMDEwMDAwMTExMTEwMDExMTAxMTExMSIsInByZXNldCI6IjAxMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[0,2],[21,2]] },
    // 2
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[20,1]] },
    // 3
    { hint: "A line turns in every cell, so it can not go straight on here.",
      set: [[2,2]] },
    // 4
    { hint: "The line must go on, and this is its only way out.",
      set: [[22,1]] },
    // 5
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[3,1],[23,1]] },
    // 6
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[24,2]] },
    // 7
    { hint: "A line turns in every cell, so it can not go straight on here.",
      set: [[25,2]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[4,1]] },
    // 9
    { hint: "A line turns in every cell, so it can not go straight on here.",
      set: [[5,2]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 11
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[8,2],[9,2],[31,2]] },
    // 12
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[30,1]] },
    // 13
    { hint: "A line turns in every cell, so it can not go straight on here.",
      set: [[27,2]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
    // 15
    { hint: "This cell already has two lines.",
      set: [[7,2],[28,2]] },
    // 16
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[29,1]] },
    // 17
    { hint: "A line turns in every cell, so it can not go straight on here.",
      set: [[34,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[11,1]] },
    // 19
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[10,2],[33,2]] },
    // 20
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[32,1]] },
    // 21
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[13,2],[14,2],[37,2]] },
    // 22
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[15,1],[39,1]] },
    // 23
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[38,2]] },
    // 24
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[19,2]] },
    // 25
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[18,1]] },
    // 26
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[17,2]] },
    // 27
    { hint: "A line turns in every cell, so it can not go straight on here.",
      set: [[35,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[12,1]] },
    // 29
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[36,2]] },
    // 30
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[16,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
