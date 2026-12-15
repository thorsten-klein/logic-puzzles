// Trace Numbers, board 03 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('trace-numbers', 3, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoidHJhY2UtbnVtYmVycyIsImQiOnsibiI6NiwiZyI6IjE0NC4yLi4uMS4uMTIuMjMuNC4uMy4uMy4zMjE0Mi4zLjQxLiJ9fQ',
  steps: [
    // 1
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[4,1],[35,1]] },
    // 2
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[9,2],[41,2]] },
    // 3
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[25,1],[54,1]] },
    // 4
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[29,1],[59,1]] },
    // 5
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[28,2],[58,2]] },
    // 6
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[0,2]] },
    // 7
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[30,1]] },
    // 8
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[23,2]] },
    // 9
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[24,2]] },
    // 10
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[52,1]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 12
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[27,1]] },
    // 13
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[57,2]] },
    // 14
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[32,2]] },
    // 15
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[33,1]] },
    // 16
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 17
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[40,1]] },
    // 18
    { hint: "No simple step is left. Here is one line.",
      set: [[2,1]] },
    // 19
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[1,2]] },
    // 20
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[31,1]] },
    // 21
    { hint: "This cell already has two lines.",
      set: [[3,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[34,1]] },
    // 23
    { hint: "This cell already has two lines.",
      set: [[8,2]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 25
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 27
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 29
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[38,1]] },
    // 30
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 32
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[11,2]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 34
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[14,2]] },
    // 35
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[47,1]] },
    // 36
    { hint: "This cell already has two lines.",
      set: [[19,2]] },
    // 37
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[12,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 39
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[13,1]] },
    // 40
    { hint: "This cell already has two lines.",
      set: [[45,2]] },
    // 41
    { hint: "This cell already has two lines.",
      set: [[46,2]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
    // 43
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 45
    { hint: "This cell already has two lines.",
      set: [[20,2]] },
    // 46
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[16,2]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 48
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[17,1]] },
    // 49
    { hint: "This cell already has two lines.",
      set: [[50,2]] },
    // 50
    { hint: "This cell already has two lines.",
      set: [[51,2]] },
    // 51
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[22,1]] },
    // 52
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[21,1]] },
    // 53
    { hint: "This cell already has two lines.",
      set: [[55,2]] },
    // 54
    { hint: "This cell already has two lines.",
      set: [[56,2]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
