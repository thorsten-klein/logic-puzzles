// Wamuzu, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('wamuzu', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoid2FtdXp1IiwiZCI6eyJuIjo1LCJlIjoiMTExMTAwMTExMDEwMDExMTAwMTExMTEwMCJ9fQ',
  steps: [
    // 1
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[3,1],[24,1]] },
    // 2
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[2,2],[23,2]] },
    // 3
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[19,1],[39,1]] },
    // 4
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[15,2],[34,2]] },
    // 5
    { hint: "A line turns in every cell, so it can not go straight on here.",
      set: [[29,2]] },
    // 6
    { hint: "The line must go on, and this is its only way out.",
      set: [[7,1]] },
    // 7
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[6,2],[28,2]] },
    // 8
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[11,1]] },
    // 9
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[10,2],[33,2]] },
    // 10
    { hint: "A line turns in every cell, so it can not go straight on here.",
      set: [[18,2]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
    // 12
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[14,2]] },
    // 13
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[0,2]] },
    // 14
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[20,1]] },
    // 15
    { hint: "A line turns in every cell, so it can not go straight on here.",
      set: [[25,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[4,1]] },
    // 17
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[5,2],[21,2],[26,2]] },
    // 18
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[1,1]] },
    // 19
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[22,2]] },
    // 20
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[27,1]] },
    // 21
    { hint: "A line turns in every cell, so it can not go straight on here.",
      set: [[32,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[9,1]] },
    // 23
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[13,1],[37,1]] },
    // 24
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[17,2]] },
    // 25
    { hint: "A line turns in every cell, so it can not go straight on here.",
      set: [[8,2]] },
    // 26
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[30,1]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[31,1]] },
    // 28
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[12,2],[35,2]] },
    // 29
    { hint: "This cell already has two lines.",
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
