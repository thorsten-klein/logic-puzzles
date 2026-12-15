// Country Road, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('country-road', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiY291bnRyeS1yb2FkIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMDUwNTAwMDAwMDAyMDQwMDAwMDAwMDAyMDQwNDAwMDEwMjAyMDMwNDA0MDEwMTAyMDMwMzAzMDMwMzAzMDMwMzAzMDMwMzAzIiwibiI6IjUsMywzLDQsLTEsLTEifX0',
  steps: [
    // 1
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[0,1]] },
    // 2
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
    // 3
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 4
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 5
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[10,1]] },
    // 6
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[42,2]] },
    // 7
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[11,2]] },
    // 8
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[37,2]] },
    // 9
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 10
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[1,1]] },
    // 11
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2]] },
    // 12
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[6,2]] },
    // 13
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[4,2]] },
    // 14
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[35,2]] },
    // 15
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[3,1],[34,1]] },
    // 16
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 17
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[32,2]] },
    // 18
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[33,2]] },
    // 19
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 20
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[38,2]] },
    // 21
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 22
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[41,2]] },
    // 23
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[8,1]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 25
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[40,2]] },
    // 26
    { hint: "The loop already enters and leaves this region. It crosses no more of its border.",
      set: [[12,2],[44,2]] },
    // 27
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[13,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 29
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[14,1]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 32
    { hint: "The loop already enters and leaves this region. It crosses no more of its border.",
      set: [[17,2],[19,2],[51,2],[52,2]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 35
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[16,1],[50,1]] },
    // 36
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[15,2],[49,2]] },
    // 37
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[48,2]] },
    // 38
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[20,2]] },
    // 39
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[54,2]] },
    // 40
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[25,2]] },
    // 41
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[21,2]] },
    // 42
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[55,2]] },
    // 43
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[26,2]] },
    // 44
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[22,1]] },
    // 45
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[56,2]] },
    // 46
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[27,2]] },
    // 47
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[23,1]] },
    // 48
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[57,2]] },
    // 49
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[28,2]] },
    // 50
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[24,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
