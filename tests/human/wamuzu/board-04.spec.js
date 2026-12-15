// Wamuzu, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('wamuzu', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoid2FtdXp1IiwiZCI6eyJuIjo2LCJlIjoiMTEwMTExMDAxMDAxMTAxMTEwMDAxMDExMDAwMTEwMTExMTExIn19',
  steps: [
    // 1
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[0,2]] },
    // 2
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[30,1]] },
    // 3
    { hint: "A line turns in every cell, so it can not go straight on here.",
      set: [[36,2]] },
    // 4
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
    // 5
    { hint: "A line turns in every cell, so it can not go straight on here.",
      set: [[6,2]] },
    // 6
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[3,2]] },
    // 7
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 8
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[8,1]] },
    // 9
    { hint: "A line turns in every cell, so it can not go straight on here.",
      set: [[9,2]] },
    // 10
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[4,2]] },
    // 11
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[34,1]] },
    // 12
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[35,1]] },
    // 13
    { hint: "This cell already has two lines.",
      set: [[40,2]] },
    // 14
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[41,2]] },
    // 15
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[14,1],[47,1]] },
    // 16
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[13,2],[46,2]] },
    // 17
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[19,2],[53,2]] },
    // 18
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[24,1],[59,1]] },
    // 19
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[23,2],[52,2],[58,2]] },
    // 20
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[18,1]] },
    // 21
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[29,2]] },
    // 22
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[28,1]] },
    // 23
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[27,2],[57,2]] },
    // 24
    { hint: "A line turns in every cell, so it can not go straight on here.",
      set: [[17,2]] },
    // 25
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 26
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[42,1]] },
    // 27
    { hint: "A line turns in every cell, so it can not go straight on here.",
      set: [[48,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[15,1]] },
    // 29
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[20,1],[54,1]] },
    // 30
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[25,2]] },
    // 31
    { hint: "A line turns in every cell, so it can not go straight on here.",
      set: [[16,2]] },
    // 32
    { hint: "A line turns in every cell, so it can not go straight on here.",
      set: [[21,2]] },
    // 33
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[1,1]] },
    // 34
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[31,2]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 36
    { hint: "A line turns in every cell, so it can not go straight on here.",
      set: [[2,2]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[32,1]] },
    // 38
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[33,1]] },
    // 39
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[38,2]] },
    // 40
    { hint: "This cell already has two lines.",
      set: [[39,2]] },
    // 41
    { hint: "A line turns in every cell, so it can not go straight on here.",
      set: [[43,2]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[11,1]] },
    // 43
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[12,2],[44,2]] },
    // 44
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[45,1]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 46
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[50,1]] },
    // 47
    { hint: "This cell already has two lines.",
      set: [[51,2]] },
    // 48
    { hint: "This cell already has two lines.",
      set: [[55,2]] },
    // 49
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[22,1]] },
    // 50
    { hint: "This cell already has two lines.",
      set: [[56,2]] },
    // 51
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[26,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
