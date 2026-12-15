// Trace Numbers, board 04 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('trace-numbers', 4, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoidHJhY2UtbnVtYmVycyIsImQiOnsibiI6NiwiZyI6Ii4xMjEyMTI0LjQuNC4uMzMzMzMuMi4uLi4xNC4uMi4uNDEuLiJ9fQ',
  steps: [
    // 1
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[0,1],[30,1]] },
    // 2
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[1,2],[31,2]] },
    // 3
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[2,1],[32,1]] },
    // 4
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[3,2],[33,2]] },
    // 5
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[4,1],[34,1]] },
    // 6
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[35,2]] },
    // 7
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[25,1],[54,1]] },
    // 8
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[29,1],[59,1]] },
    // 9
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 11
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 12
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[37,1]] },
    // 13
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
    // 15
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[8,2]] },
    // 16
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[39,1]] },
    // 17
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 19
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[41,1]] },
    // 20
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 22
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[12,2]] },
    // 23
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[11,1]] },
    // 24
    { hint: "This cell already has two lines.",
      set: [[43,2]] },
    // 25
    { hint: "This cell already has two lines.",
      set: [[44,2]] },
    // 26
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[13,2]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 28
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[14,2]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 31
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 33
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[16,1],[49,1]] },
    // 34
    { hint: "This cell already has two lines.",
      set: [[20,2]] },
    // 35
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[21,2],[55,2]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 37
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[27,2],[56,2]] },
    // 38
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[17,1]] },
    // 39
    { hint: "This cell already has two lines.",
      set: [[50,2]] },
    // 40
    { hint: "This cell already has two lines.",
      set: [[18,2],[51,2]] },
    // 41
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[22,1]] },
    // 42
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[19,2]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 45
    { hint: "This cell already has two lines.",
      set: [[24,2]] },
    // 46
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[23,1]] },
    // 47
    { hint: "This cell already has two lines.",
      set: [[57,2]] },
    // 48
    { hint: "This cell already has two lines.",
      set: [[58,2]] },
    // 49
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[28,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
