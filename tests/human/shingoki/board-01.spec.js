// Shingoki, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('shingoki', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic2hpbmdva2kiLCJkIjp7InIiOjUsImMiOjUsImsiOiIuLmIuLi4uLi4uLmIuLi4uLi5iLi5iLmIuIiwibiI6IjAwMDAwMDAwMDAwNDAwMDAwMDAwMDQwMzAifX0',
  steps: [
    // 1
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[22,1]] },
    // 2
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[36,1]] },
    // 3
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[38,1]] },
    // 4
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[33,2]] },
    // 5
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[18,1]] },
    // 6
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[19,2]] },
    // 7
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[39,2]] },
    // 8
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[16,2]] },
    // 9
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[35,2]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[17,1]] },
    // 11
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[37,2]] },
    // 12
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[12,2]] },
    // 13
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[30,2]] },
    // 14
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[13,2]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[31,1]] },
    // 16
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[8,2]] },
    // 17
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[25,2]] },
    // 18
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[0,2]] },
    // 19
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[20,2]] },
    // 20
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[4,2]] },
    // 21
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[1,2]] },
    // 22
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[21,2]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 24
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 25
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[26,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[9,1]] },
    // 27
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[3,1]] },
    // 28
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[23,2]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[24,1]] },
    // 30
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[6,1]] },
    // 31
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[27,2]] },
    // 32
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[7,2]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[29,1]] },
    // 35
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[11,2]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[10,1]] },
    // 37
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[32,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[34,1]] },
    // 39
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[14,2]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[15,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
