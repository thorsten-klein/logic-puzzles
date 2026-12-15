// Geradeweg, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('geradeweg', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZ2VyYWRld2VnIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiLi4xLi4uLjEuLi4uLi4uLi4uMS4uMjIuMS4uMi4uLjQuLi4uIn19',
  steps: [
    // 1
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[15,1]] },
    // 2
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[16,2]] },
    // 3
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[20,1]] },
    // 4
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[21,2]] },
    // 5
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[25,1]] },
    // 6
    { hint: "The line must go on, and this is its only way out.",
      set: [[54,1]] },
    // 7
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[48,2]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 9
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[55,2]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 11
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[43,2]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 13
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[10,1]] },
    // 14
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[36,2]] },
    // 15
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[0,2]] },
    // 16
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[30,2]] },
    // 17
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[5,2]] },
    // 18
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 19
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[1,2]] },
    // 20
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[31,2]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[32,1]] },
    // 22
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[6,1],[37,1]] },
    // 23
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[7,2],[38,2]] },
    // 24
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[11,2]] },
    // 25
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[3,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[33,1]] },
    // 27
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[27,1]] },
    // 28
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[56,2]] },
    // 29
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[28,1]] },
    // 30
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[57,2]] },
    // 31
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[23,1]] },
    // 32
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[24,2]] },
    // 33
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[22,1]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 35
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[51,2]] },
    // 36
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[12,2]] },
    // 37
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[44,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[17,1]] },
    // 39
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[18,1]] },
    // 40
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[45,2]] },
    // 41
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[52,2]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[58,1]] },
    // 43
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[29,2]] },
    // 44
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[59,2]] },
    // 45
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[53,2]] },
    // 46
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[19,2]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
    // 48
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[47,2]] },
    // 49
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[4,2]] },
    // 50
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[34,2]] },
    // 51
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[35,2]] },
    // 52
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[8,1]] },
    // 53
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[39,2]] },
    // 54
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[13,2]] },
    // 55
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 56
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
