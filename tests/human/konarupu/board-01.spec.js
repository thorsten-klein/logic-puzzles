// Konarupu, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('konarupu', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoia29uYXJ1cHUiLCJkIjp7Im4iOjQsImciOiIzMi4uLjQuLi4uMS4wLi4yIn19',
  steps: [
    // 1
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[16,2]] },
    // 2
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[35,2]] },
    // 3
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[12,2]] },
    // 4
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[30,2]] },
    // 5
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[17,2]] },
    // 6
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[36,2]] },
    // 7
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[13,2]] },
    // 8
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[31,2]] },
    // 9
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[26,1]] },
    // 10
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 11
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[4,1]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[21,2]] },
    // 13
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[0,1]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[20,1]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 16
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[25,2]] },
    // 17
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[8,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[9,1]] },
    // 19
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[6,1]] },
    // 20
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 21
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[22,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 23
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[10,2],[32,2]] },
    // 24
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[11,2]] },
    // 25
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[14,2]] },
    // 26
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[37,2]] },
    // 27
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[18,2]] },
    // 28
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 29
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[3,1]] },
    // 30
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[23,2]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[24,1]] },
    // 32
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[29,1]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[33,1]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[34,1]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[19,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
