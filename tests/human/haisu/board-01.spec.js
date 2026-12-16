// Haisu, board 01 (size 2), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('haisu', 1, {
  size: 2,
  id: 'eyJ2IjoxLCJnIjoiaGFpc3UiLCJkIjp7Im4iOjQsInMiOjYsInQiOjcsImciOiIwMjAyMDIwMjAyMDIwMjAyMDEwMTAyMDIwMDAwMDIwMiIsImMiOiItMSwtMSwtMSIsImUiOiIwMDAwMDAwMzAwMDAwMDAwIn19',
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
      set: [[8,1],[23,1]] },
    // 5
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[9,1],[20,1]] },
    // 6
    { hint: "The line must go on, and this is its only way out.",
      set: [[11,1]] },
    // 7
    { hint: "A line here would close a loop. Lines run from end to end.",
      set: [[22,2]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[10,1]] },
    // 9
    { hint: "This cell already has two lines.",
      set: [[21,2]] },
    // 10
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[1,1]] },
    // 11
    { hint: "This cell already has two lines.",
      set: [[13,2]] },
    // 12
    { hint: "This cell already has two lines.",
      set: [[14,2]] },
    // 13
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[3,2]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[16,1]] },
    // 15
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[4,1],[17,1]] },
    // 16
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[18,2]] },
    // 17
    { hint: "This cell already has two lines.",
      set: [[6,2]] },
    // 18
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
