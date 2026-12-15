// Konarupu, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('konarupu', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoia29uYXJ1cHUiLCJkIjp7Im4iOjUsImciOiIuLi4uLjIyLjEuLjQuLi4xLjIxLi4wLjAwIn19',
  steps: [
    // 1
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[29,2]] },
    // 2
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[59,2]] },
    // 3
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[24,2]] },
    // 4
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[53,2]] },
    // 5
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[28,2]] },
    // 6
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[58,2]] },
    // 7
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[23,2]] },
    // 8
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[52,2]] },
    // 9
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[27,2]] },
    // 10
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[57,2]] },
    // 11
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[22,2]] },
    // 12
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[51,2]] },
    // 13
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[26,2]] },
    // 14
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[56,2]] },
    // 15
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[21,2]] },
    // 16
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[50,2]] },
    // 17
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[25,2]] },
    // 18
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[54,2]] },
    // 19
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[55,2]] },
    // 20
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[20,2]] },
    // 21
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[48,2]] },
    // 22
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[49,2]] },
    // 23
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[43,1]] },
    // 24
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 25
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[42,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[16,1]] },
    // 27
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[17,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 29
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[18,1]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 31
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[11,2]] },
    // 32
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[10,1]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 34
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[37,2]] },
    // 35
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[0,1]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
    // 37
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[5,2]] },
    // 38
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[1,1]] },
    // 39
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2]] },
    // 40
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[6,2]] },
    // 41
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 42
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[32,2]] },
    // 43
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 44
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[38,2]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[12,1]] },
    // 46
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[13,2],[39,2]] },
    // 47
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[3,1]] },
    // 48
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[33,2]] },
    // 49
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[8,2]] },
    // 50
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[19,1]] },
    // 51
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[46,2]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 53
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[14,2]] },
    // 54
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[40,2]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 56
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[4,1]] },
    // 57
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[34,2]] },
    // 58
    { hint: "The line must go on, and this is its only way out.",
      set: [[35,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
