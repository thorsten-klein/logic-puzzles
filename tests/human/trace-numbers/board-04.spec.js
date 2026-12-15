// Trace Numbers, board 04 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('trace-numbers', 4, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoidHJhY2UtbnVtYmVycyIsImQiOnsibiI6NiwiZyI6IjQuMzIuMTEuMy4uNC4yLi4yLi4uNDEuMS4zMTQzNDIuLjIuMyJ9fQ',
  steps: [
    // 1
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[25,1],[54,1]] },
    // 2
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[29,1],[59,1]] },
    // 3
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[24,2],[53,2]] },
    // 4
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[0,1]] },
    // 5
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[30,2]] },
    // 6
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[4,1]] },
    // 7
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[35,2]] },
    // 8
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[14,1]] },
    // 9
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[17,2]] },
    // 10
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[21,2]] },
    // 11
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[22,2]] },
    // 12
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[27,1]] },
    // 13
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[20,2]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 15
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[49,1],[55,1]] },
    // 16
    { hint: "This cell already has two lines.",
      set: [[26,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[56,1]] },
    // 18
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[50,2]] },
    // 19
    { hint: "A line here would close a loop. Lines run from end to end.",
      set: [[15,2]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 21
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[16,1]] },
    // 22
    { hint: "This cell already has two lines.",
      set: [[43,2]] },
    // 23
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[44,2]] },
    // 24
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[11,1]] },
    // 25
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[23,1]] },
    // 26
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[51,2],[57,2]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 28
    { hint: "This cell already has two lines.",
      set: [[58,2]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 30
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[9,1]] },
    // 31
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[41,2]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 33
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[19,2]] },
    // 34
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[3,1]] },
    // 35
    { hint: "This cell already has two lines.",
      set: [[34,2]] },
    // 36
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[1,1]] },
    // 37
    { hint: "This cell already has two lines.",
      set: [[31,2]] },
    // 38
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 39
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[36,1]] },
    // 40
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[6,1],[37,1]] },
    // 41
    { hint: "This cell already has two lines.",
      set: [[10,2]] },
    // 42
    { hint: "A line here would close a loop. Lines run from end to end.",
      set: [[38,2]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[12,1]] },
    // 44
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[8,1]] },
    // 45
    { hint: "This cell already has two lines.",
      set: [[40,2]] },
    // 46
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 47
    { hint: "This cell already has two lines.",
      set: [[32,2]] },
    // 48
    { hint: "This cell already has two lines.",
      set: [[33,2]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[7,1]] },
    // 50
    { hint: "This cell already has two lines.",
      set: [[39,2]] },
    // 51
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[13,2]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
