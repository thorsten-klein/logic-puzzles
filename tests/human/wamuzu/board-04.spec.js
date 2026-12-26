// Wamuzu, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('wamuzu', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoid2FtdXp1IiwiZCI6eyJuIjo2LCJlIjoiMTEwMTExMDAwMTEwMTExMTAxMDAwMDAwMTExMDExMDEwMTEwIn19',
  steps: [
    // 1
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[25,1],[54,1]] },
    // 2
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[20,2],[48,2]] },
    // 3
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[15,1],[42,1]] },
    // 4
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[10,2],[36,2]] },
    // 5
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[5,1],[30,1]] },
    // 6
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[0,2]] },
    // 7
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[26,2],[55,2]] },
    // 8
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[27,1],[56,1]] },
    // 9
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[21,2],[22,2],[50,2]] },
    // 10
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[49,1]] },
    // 11
    { hint: "This cell already has two lines.",
      set: [[16,2],[43,2]] },
    // 12
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[17,1],[44,1]] },
    // 13
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[11,2],[12,2],[38,2]] },
    // 14
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[37,1]] },
    // 15
    { hint: "This cell already has two lines.",
      set: [[6,2],[31,2]] },
    // 16
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[1,1]] },
    // 17
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[7,1],[32,1]] },
    // 18
    { hint: "This cell already has two lines.",
      set: [[2,2]] },
    // 19
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[8,2],[33,2],[39,2]] },
    // 20
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[3,1]] },
    // 21
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[4,2],[34,2]] },
    // 22
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[35,1]] },
    // 23
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[28,2],[57,2]] },
    // 24
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[23,1],[51,1]] },
    // 25
    { hint: "This cell already has two lines.",
      set: [[18,2],[45,2]] },
    // 26
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[13,1]] },
    // 27
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[24,2],[52,2],[58,2]] },
    // 28
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[19,1],[46,1]] },
    // 29
    { hint: "This cell already has two lines.",
      set: [[14,2],[40,2]] },
    // 30
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[9,1]] },
    // 31
    { hint: "This cell already has two lines.",
      set: [[41,2]] },
    // 32
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[47,1]] },
    // 33
    { hint: "This cell already has two lines.",
      set: [[53,2]] },
    // 34
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[59,1]] },
    // 35
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[29,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
