// Country Road, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('country-road', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiY291bnRyeS1yb2FkIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMDEwMTAxMDMwMzAzMDEwMTAxMDMwMzAzMDEwMjAyMDIwNDA0MDEwMjAyMDIwNTA0MDAwMDAwMDIwNTA2MDcwNzA3MDYwNjA2IiwibiI6Ii0xLDIsMyw0LC0xLC0xLDIsMSJ9fQ',
  steps: [
    // 1
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[0,2]] },
    // 2
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[30,2]] },
    // 3
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[1,2]] },
    // 4
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[31,2]] },
    // 5
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 6
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[36,2]] },
    // 7
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[25,2]] },
    // 8
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[54,2]] },
    // 9
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[20,1],[48,1]] },
    // 10
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[2,2]] },
    // 11
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[32,2]] },
    // 12
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[3,1],[33,1]] },
    // 13
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[4,2]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[34,1]] },
    // 15
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[35,2]] },
    // 16
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[8,2]] },
    // 17
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 18
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[37,2]] },
    // 19
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 20
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[38,2]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 22
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 24
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[41,2]] },
    // 25
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[14,1],[47,1]] },
    // 26
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[13,2],[46,2]] },
    // 27
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[10,1]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 29
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[15,2]] },
    // 30
    { hint: "The loop already enters and leaves this region. It crosses no more of its border.",
      set: [[18,2],[22,2],[23,2],[49,2],[50,2],[57,2]] },
    // 31
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[51,2]] },
    // 32
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[21,1],[56,1]] },
    // 33
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[55,2]] },
    // 34
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[26,2]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 37
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[11,1]] },
    // 38
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[43,2]] },
    // 39
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[16,2]] },
    // 40
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[12,1]] },
    // 41
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[44,2]] },
    // 42
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[45,2]] },
    // 43
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[17,2]] },
    // 44
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[19,1],[52,1]] },
    // 45
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[53,2]] },
    // 46
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[24,2]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[58,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
