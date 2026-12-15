// Wamuzu, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('wamuzu', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoid2FtdXp1IiwiZCI6eyJuIjo2LCJlIjoiMTEwMTExMTExMTExMDAwMDAxMDEwMTEwMTExMTExMTAwMTAxIn19',
  steps: [
    // 1
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 2
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[0,2]] },
    // 3
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[30,1]] },
    // 4
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[36,2]] },
    // 5
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[10,1],[42,1]] },
    // 6
    { hint: "A line turns in every cell, so it can not go straight on here.",
      set: [[11,2]] },
    // 7
    { hint: "A line turns in every cell, so it can not go straight on here.",
      set: [[48,2]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[15,1]] },
    // 9
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[16,2],[43,2],[49,2]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 11
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[6,2],[31,2]] },
    // 12
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[1,1]] },
    // 13
    { hint: "A line turns in every cell, so it can not go straight on here.",
      set: [[2,2]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[32,1]] },
    // 15
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[7,2],[38,2]] },
    // 16
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[12,1],[44,1]] },
    // 17
    { hint: "A line turns in every cell, so it can not go straight on here.",
      set: [[13,2]] },
    // 18
    { hint: "A line turns in every cell, so it can not go straight on here.",
      set: [[50,2]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[17,1]] },
    // 20
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[18,2],[45,2],[51,2]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 22
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[8,2],[33,2]] },
    // 23
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[3,1]] },
    // 24
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[4,2],[34,2]] },
    // 25
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[35,1]] },
    // 26
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[9,2],[41,2]] },
    // 27
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[40,1]] },
    // 28
    { hint: "A line turns in every cell, so it can not go straight on here.",
      set: [[46,2]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[14,1]] },
    // 30
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[47,2]] },
    // 31
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[19,1],[53,1]] },
    // 32
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[52,2]] },
    // 33
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[24,2],[59,2]] },
    // 34
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[29,1]] },
    // 35
    { hint: "A line turns in every cell, so it can not go straight on here.",
      set: [[28,2]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[58,1]] },
    // 37
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[23,2]] },
    // 38
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[20,2]] },
    // 39
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[54,1]] },
    // 40
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[25,2]] },
    // 41
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[26,1],[55,1]] },
    // 42
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[21,2]] },
    // 43
    { hint: "A line turns in every cell, so it can not go straight on here.",
      set: [[27,2]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[56,1]] },
    // 45
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[22,2]] },
    // 46
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[57,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
