// Country Road, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('country-road', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiY291bnRyeS1yb2FkIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMDIwMjAyMDIwMzAyMDMwMzAzMDMwMTAwMDAwMzAwMDEwMTAwMDAwMDAwMDAwMDAwMDAiLCJuIjoiMiwtMSwtMSwtMSJ9fQ',
  steps: [
    // 1
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[19,2]] },
    // 2
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[39,2]] },
    // 3
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 4
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[34,2]] },
    // 5
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[11,2]] },
    // 6
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[29,2]] },
    // 7
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[7,1],[24,1]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 9
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 10
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[23,2]] },
    // 11
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[1,1]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[22,2]] },
    // 13
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[0,1]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[20,1]] },
    // 15
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[21,2]] },
    // 16
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[4,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[25,1]] },
    // 18
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 19
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[26,2]] },
    // 20
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 21
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[27,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 23
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[8,2]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
    // 25
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[9,1],[31,1]] },
    // 26
    { hint: "The loop already enters and leaves this region. It crosses no more of its border.",
      set: [[13,2],[35,2],[36,2]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[12,1]] },
    // 28
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[16,2]] },
    // 29
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[17,2]] },
    // 30
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[10,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
