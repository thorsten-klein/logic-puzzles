// Shingoki, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('shingoki', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic2hpbmdva2kiLCJkIjp7InIiOjYsImMiOjYsImsiOiIuYi5iLi53Li4uLi4uLi4udy4uYi53Yi4uLi4uLi4uLndiLi4iLCJuIjoiMDIwMjAwMDAwMDAwMDAwMDAwMDMwMDQwMDAwMDAwMDAwMzAwIn19',
  steps: [
    // 1
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[0,1]] },
    // 2
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
    // 3
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[1,2]] },
    // 4
    { hint: "The line must go on, and this is its only way out.",
      set: [[31,1]] },
    // 5
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 6
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 7
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[6,1]] },
    // 8
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[37,2]] },
    // 9
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[26,1]] },
    // 10
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[27,1]] },
    // 11
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[56,2]] },
    // 12
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[25,2]] },
    // 13
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[54,2]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[55,1]] },
    // 15
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[28,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[57,1]] },
    // 17
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[33,1]] },
    // 18
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[39,2]] },
    // 19
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[38,2]] },
    // 20
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[51,2]] },
    // 21
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[17,1]] },
    // 22
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[18,1]] },
    // 23
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[45,2]] },
    // 24
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[16,2]] },
    // 25
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[15,1]] },
    // 26
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 28
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[48,2]] },
    // 29
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[20,2]] },
    // 30
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[11,2]] },
    // 31
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[43,2]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 33
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[21,2]] },
    // 34
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[19,2]] },
    // 35
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[12,2]] },
    // 36
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[44,2]] },
    // 37
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[13,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[22,1]] },
    // 40
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[23,2]] },
    // 41
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[14,2]] },
    // 42
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[40,1],[46,1]] },
    // 43
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[52,2]] },
    // 44
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 45
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[32,1]] },
    // 47
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[3,2]] },
    // 48
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[7,2]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[8,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
