// Trace Numbers, board 03 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('trace-numbers', 3, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoidHJhY2UtbnVtYmVycyIsImQiOnsibiI6NiwiZyI6Ii4uNC4zMjQuMTIzLjEuLjMuLi4uMjIuLjE0MzE0MTIuLjMuNCJ9fQ',
  steps: [
    // 1
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[0,1],[30,1]] },
    // 2
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[4,1],[35,1]] },
    // 3
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[5,2],[36,2]] },
    // 4
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[25,1],[54,1]] },
    // 5
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[20,2],[48,2]] },
    // 6
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[15,1],[42,1]] },
    // 7
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[10,2]] },
    // 8
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[22,2]] },
    // 9
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[23,2]] },
    // 10
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[24,2]] },
    // 11
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[26,1]] },
    // 12
    { hint: "This cell already has two lines.",
      set: [[55,2]] },
    // 13
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[21,1]] },
    // 14
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[49,2]] },
    // 15
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[27,1]] },
    // 16
    { hint: "This cell already has two lines.",
      set: [[56,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 18
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[28,1]] },
    // 19
    { hint: "This cell already has two lines.",
      set: [[57,2]] },
    // 20
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[51,1]] },
    // 21
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[17,2]] },
    // 22
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[29,1]] },
    // 23
    { hint: "This cell already has two lines.",
      set: [[58,2]] },
    // 24
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[52,1]] },
    // 25
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[59,2]] },
    // 26
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[53,1]] },
    // 27
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[18,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 29
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 31
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[1,2]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[31,1]] },
    // 33
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 34
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[32,2]] },
    // 35
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 37
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[8,1]] },
    // 38
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[11,1]] },
    // 39
    { hint: "This cell already has two lines.",
      set: [[43,2]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[16,1]] },
    // 41
    { hint: "This cell already has two lines.",
      set: [[44,2]] },
    // 42
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[3,1]] },
    // 43
    { hint: "This cell already has two lines.",
      set: [[33,2]] },
    // 44
    { hint: "This cell already has two lines.",
      set: [[34,2]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 46
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[7,1]] },
    // 47
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[38,2]] },
    // 48
    { hint: "This cell already has two lines.",
      set: [[39,2]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[12,1]] },
    // 50
    { hint: "This cell already has two lines.",
      set: [[13,2]] },
    // 51
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[14,2]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
