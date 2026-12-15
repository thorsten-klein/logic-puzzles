// Country Road, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('country-road', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiY291bnRyeS1yb2FkIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMDYwMDAxMDEwMjA2MDAwNjAxMDIwNjA2MDYwMTAzMDYwNjA1MDQwMzA2MDYwNTA0MDQiLCJuIjoiLTEsLTEsMiwtMSwtMSwtMSwyIn19',
  steps: [
    // 1
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[3,1]] },
    // 2
    { hint: "The line must go on, and this is its only way out.",
      set: [[24,1]] },
    // 3
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 4
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 5
    { hint: "The line must go on, and this is its only way out.",
      set: [[29,1]] },
    // 6
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 7
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[11,2]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[34,1]] },
    // 9
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 10
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[23,2]] },
    // 11
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[28,2]] },
    // 12
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[33,2]] },
    // 13
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[16,2]] },
    // 14
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[35,2]] },
    // 15
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[12,2]] },
    // 16
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[30,2]] },
    // 17
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[8,2]] },
    // 18
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[25,2]] },
    // 19
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[0,2]] },
    // 20
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[20,2]] },
    // 21
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[4,2]] },
    // 22
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[1,1],[21,1]] },
    // 23
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[22,2]] },
    // 24
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[5,1],[27,1]] },
    // 25
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[26,2]] },
    // 26
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 27
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[31,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[32,1]] },
    // 29
    { hint: "The loop already enters and leaves this region. It crosses no more of its border.",
      set: [[13,2],[17,2]] },
    // 30
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[36,2]] },
    // 31
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[18,1],[37,1]] },
    // 32
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[14,2]] },
    // 33
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[15,1],[38,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
