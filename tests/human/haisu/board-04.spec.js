// Haisu, board 04 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('haisu', 4, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoiaGFpc3UiLCJkIjp7Im4iOjYsInMiOjEzLCJ0IjoxNCwiZyI6IjAzMDQwNDA0MDQwMTAzMDMwNDA0MDIwMTAzMDMwNTA1MDUwMTAzMDYwMDAwMDUwMTA2MDYwMDAwMDUwNTA2MDYwMDAwMDUwNSIsImMiOiItMSwtMSwtMSwtMSwtMSwtMSwtMSIsImUiOiIyMDAwMDAwMjIwMDEwMDAwMDAwMjIwMDAwMDAwMDAwMDAxMDAifX0',
  steps: [
    // 1
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[0,1],[30,1]] },
    // 2
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[4,1],[35,1]] },
    // 3
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[25,1],[54,1]] },
    // 4
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[29,1],[59,1]] },
    // 5
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[37,2]] },
    // 6
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 7
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[6,1]] },
    // 8
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[42,1]] },
    // 9
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[43,2]] },
    // 10
    { hint: "No simple step is left. Here is one line.",
      set: [[1,1]] },
    // 11
    { hint: "This cell already has two lines.",
      set: [[31,2]] },
    // 12
    { hint: "This cell already has two lines.",
      set: [[32,2]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
    // 14
    { hint: "This cell already has two lines.",
      set: [[36,2]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[10,1]] },
    // 16
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[11,2]] },
    // 17
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 19
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[16,1],[49,1]] },
    // 20
    { hint: "This cell already has two lines.",
      set: [[20,2]] },
    // 21
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[21,1]] },
    // 22
    { hint: "This cell already has two lines.",
      set: [[55,2]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 24
    { hint: "A line here would close a loop. Lines run from end to end.",
      set: [[50,2]] },
    // 25
    { hint: "No simple step is left. Here is one line.",
      set: [[3,1]] },
    // 26
    { hint: "This cell already has two lines.",
      set: [[33,2]] },
    // 27
    { hint: "This cell already has two lines.",
      set: [[34,2]] },
    // 28
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[47,1]] },
    // 29
    { hint: "No simple step is left. Here is one line.",
      set: [[7,1]] },
    // 30
    { hint: "This cell already has two lines.",
      set: [[38,2]] },
    // 31
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[40,1]] },
    // 32
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[46,2]] },
    // 33
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[52,1]] },
    // 34
    { hint: "No simple step is left. Here is one line.",
      set: [[8,1]] },
    // 35
    { hint: "This cell already has two lines.",
      set: [[39,2]] },
    // 36
    { hint: "This cell already has two lines.",
      set: [[9,2]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 38
    { hint: "This cell already has two lines.",
      set: [[14,2]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[13,1]] },
    // 40
    { hint: "No simple step is left. Here is one line.",
      set: [[12,1]] },
    // 41
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[44,2]] },
    // 42
    { hint: "This cell already has two lines.",
      set: [[45,2]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[17,1]] },
    // 44
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[18,1]] },
    // 45
    { hint: "This cell already has two lines.",
      set: [[51,2]] },
    // 46
    { hint: "This cell already has two lines.",
      set: [[19,2]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 48
    { hint: "This cell already has two lines.",
      set: [[24,2]] },
    // 49
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[22,1]] },
    // 50
    { hint: "This cell already has two lines.",
      set: [[56,2]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 52
    { hint: "A line here would close a loop. Lines run from end to end.",
      set: [[23,2]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[57,1]] },
    // 54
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
