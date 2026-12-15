// Trace Numbers, board 05 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('trace-numbers', 5, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoidHJhY2UtbnVtYmVycyIsImQiOnsibiI6NiwiZyI6IjMyLjIxNDQuMzIuLjExNC4zMy40MS40Li4zLjIxMjIzLi40MSJ9fQ',
  steps: [
    // 1
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[0,1],[30,1]] },
    // 2
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[5,2],[36,2]] },
    // 3
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[25,1],[54,1]] },
    // 4
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[1,2]] },
    // 5
    { hint: "The line must go on, and this is its only way out.",
      set: [[31,1]] },
    // 6
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[2,1],[32,1]] },
    // 7
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[4,2]] },
    // 8
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[35,1]] },
    // 9
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 10
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 11
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[42,1]] },
    // 12
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[11,2]] },
    // 13
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
    // 16
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[43,2]] },
    // 17
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[12,2],[44,2]] },
    // 18
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 20
    { hint: "This cell already has two lines.",
      set: [[20,2]] },
    // 21
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[16,2]] },
    // 22
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[49,1]] },
    // 23
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[21,1]] },
    // 24
    { hint: "This cell already has two lines.",
      set: [[55,2]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 26
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[17,1]] },
    // 27
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[50,2]] },
    // 28
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[18,2]] },
    // 29
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[22,1]] },
    // 30
    { hint: "This cell already has two lines.",
      set: [[56,2]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 32
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[28,1]] },
    // 33
    { hint: "This cell already has two lines.",
      set: [[57,2]] },
    // 34
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[29,2],[58,2]] },
    // 35
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[59,1]] },
    // 36
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[24,2]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 38
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 40
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[8,1]] },
    // 41
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[3,1]] },
    // 42
    { hint: "This cell already has two lines.",
      set: [[33,2]] },
    // 43
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[34,2]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 46
    { hint: "A line here would close a loop. Lines run from end to end.",
      set: [[13,2]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 48
    { hint: "This cell already has two lines.",
      set: [[51,2]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 50
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[52,2]] },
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
