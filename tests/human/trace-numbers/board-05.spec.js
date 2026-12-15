// Trace Numbers, board 05 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('trace-numbers', 5, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoidHJhY2UtbnVtYmVycyIsImQiOnsibiI6NiwiZyI6Ii4uLi4yMS4zMS4uMy4xMy4yLi4xLi4yLi4zLi4yLjIzMS4uLiJ9fQ',
  steps: [
    // 1
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[0,1],[30,1]] },
    // 2
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[25,1],[54,1]] },
    // 3
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[26,2],[55,2]] },
    // 4
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[29,1],[59,1]] },
    // 5
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[4,1]] },
    // 6
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[35,2]] },
    // 7
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 8
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[11,2]] },
    // 9
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[37,2]] },
    // 10
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 11
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[10,1]] },
    // 12
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[43,2]] },
    // 13
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[1,1]] },
    // 14
    { hint: "This cell already has two lines.",
      set: [[31,2]] },
    // 15
    { hint: "This cell already has two lines.",
      set: [[32,2]] },
    // 16
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[5,1]] },
    // 17
    { hint: "This cell already has two lines.",
      set: [[36,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 19
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[7,1]] },
    // 20
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[38,2]] },
    // 21
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[3,1]] },
    // 22
    { hint: "This cell already has two lines.",
      set: [[33,2]] },
    // 23
    { hint: "This cell already has two lines.",
      set: [[34,2]] },
    // 24
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 26
    { hint: "This cell already has two lines.",
      set: [[20,2]] },
    // 27
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[16,1]] },
    // 28
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[49,2]] },
    // 29
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[21,1]] },
    // 30
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[12,1]] },
    // 31
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[44,2]] },
    // 32
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[8,1]] },
    // 33
    { hint: "This cell already has two lines.",
      set: [[39,2]] },
    // 34
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 36
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[41,1]] },
    // 37
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[17,1]] },
    // 38
    { hint: "This cell already has two lines.",
      set: [[50,2]] },
    // 39
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[13,1]] },
    // 40
    { hint: "This cell already has two lines.",
      set: [[45,2]] },
    // 41
    { hint: "This cell already has two lines.",
      set: [[14,2],[46,2]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 43
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[19,1]] },
    // 44
    { hint: "This cell already has two lines.",
      set: [[53,2]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[24,1]] },
    // 46
    { hint: "A line here would close a loop. Lines run from end to end.",
      set: [[58,2]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 48
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[22,1]] },
    // 49
    { hint: "This cell already has two lines.",
      set: [[56,2]] },
    // 50
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[27,1]] },
    // 51
    { hint: "This cell already has two lines.",
      set: [[57,2]] },
    // 52
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[18,1]] },
    // 53
    { hint: "This cell already has two lines.",
      set: [[51,2]] },
    // 54
    { hint: "This cell already has two lines.",
      set: [[52,2]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
