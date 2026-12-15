// Moonsun, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('moonsun', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibW9vbnN1biIsImQiOnsibiI6NSwiZyI6IjAwMDMwMzAzMDMwMDAxMDEwMjAyMDAwMDAxMDIwMjAxMDEwMTAyMDIwMTAxMDEwMjAyIiwibSI6IjEwMDIwMDIwMTAxMDAwMTAxMDAyMDEyMDAifX0',
  steps: [
    // 1
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[0,1]] },
    // 2
    { hint: "The line must go on, and this is its only way out.",
      set: [[20,1]] },
    // 3
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[1,1]] },
    // 4
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[21,2]] },
    // 5
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[17,2]] },
    // 6
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[16,2]] },
    // 7
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[35,2]] },
    // 8
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[36,2]] },
    // 9
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 10
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[22,2]] },
    // 11
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[12,2]] },
    // 12
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[30,2]] },
    // 13
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[4,2]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[25,1]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[8,1]] },
    // 16
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[5,1]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 18
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[9,2],[31,2]] },
    // 19
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[13,2]] },
    // 20
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[18,1]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 22
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 24
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[32,1]] },
    // 26
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[14,2]] },
    // 27
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 28
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[19,2]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[33,1]] },
    // 31
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[39,2]] },
    // 32
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[34,2]] },
    // 33
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[11,1]] },
    // 34
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[28,2]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[29,1]] },
    // 36
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[3,2]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 38
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[24,2]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[7,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
