// Haisu, board 02 (size 2), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('haisu', 2, {
  size: 2,
  id: 'eyJ2IjoxLCJnIjoiaGFpc3UiLCJkIjp7Im4iOjQsInMiOjcsInQiOjExLCJnIjoiMDEwMTAxMDIwMTAxMDEwMjAxMDAwMDAwMDEwMTAwMDAiLCJjIjoiLTEsLTEsLTEiLCJlIjoiMDAwMDAxMDAwMDAyMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[0,1],[12,1]] },
    // 2
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[2,1],[15,1]] },
    // 3
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[5,2],[19,2]] },
    // 4
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[9,1],[20,1]] },
    // 5
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[11,1],[23,1]] },
    // 6
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[8,2]] },
    // 7
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[4,1]] },
    // 8
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[1,1]] },
    // 9
    { hint: "This cell already has two lines.",
      set: [[13,2]] },
    // 10
    { hint: "This cell already has two lines.",
      set: [[14,2]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
    // 12
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[3,1]] },
    // 13
    { hint: "This cell already has two lines.",
      set: [[16,2]] },
    // 14
    { hint: "This cell already has two lines.",
      set: [[17,2]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
    // 16
    { hint: "A line here would close a loop. Lines run from end to end.",
      set: [[21,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[7,1]] },
    // 18
    { hint: "This cell already has two lines.",
      set: [[22,2]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[10,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
