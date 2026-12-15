// Haisu, board 05 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('haisu', 5, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoiaGFpc3UiLCJkIjp7Im4iOjYsInMiOjE1LCJ0IjoxNiwiZyI6IjAxMDEwMTAwMDMwMzA2MDYwNjAwMDMwMzA2MDYwNjA2MDMwNDA1MDUwMjA2MDYwNDA1MDIwMjA2MDYwNDAyMDIwMjA2MDYwNCIsImMiOiItMSwtMSwtMSwtMSwtMSwtMSwtMSIsImUiOiIwMDAwMDAwMDAyMDAwMDAwMDAwMDAwMDAwMDE1MDAwMDAwMDAifX0',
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
      set: [[39,2]] },
    // 6
    { hint: "No simple step is left. Here is one line.",
      set: [[2,1]] },
    // 7
    { hint: "No simple step is left. Here is one line.",
      set: [[3,1]] },
    // 8
    { hint: "This cell already has two lines.",
      set: [[33,2]] },
    // 9
    { hint: "This cell already has two lines.",
      set: [[34,2]] },
    // 10
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[7,1],[8,1]] },
    // 11
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[13,2]] },
    // 12
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[46,2]] },
    // 13
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[47,1]] },
    // 14
    { hint: "No simple step is left. Here is one line.",
      set: [[12,1]] },
    // 15
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[45,2]] },
    // 16
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[38,2]] },
    // 17
    { hint: "No simple step is left. Here is one line.",
      set: [[18,1]] },
    // 18
    { hint: "No simple step is left. Here is one line.",
      set: [[19,1]] },
    // 19
    { hint: "This cell already has two lines.",
      set: [[52,2]] },
    // 20
    { hint: "This cell already has two lines.",
      set: [[53,2]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[24,1]] },
    // 22
    { hint: "A line here would close a loop. Lines run from end to end.",
      set: [[58,2]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 25
    { hint: "A line here would close a loop. Lines run from end to end.",
      set: [[57,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 27
    { hint: "No simple step is left. Here is one line.",
      set: [[21,1]] },
    // 28
    { hint: "No simple step is left. Here is one line.",
      set: [[26,1]] },
    // 29
    { hint: "This cell already has two lines.",
      set: [[55,2]] },
    // 30
    { hint: "This cell already has two lines.",
      set: [[56,2]] },
    // 31
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[42,1]] },
    // 32
    { hint: "No simple step is left. Here is one line.",
      set: [[31,1]] },
    // 33
    { hint: "This cell already has two lines.",
      set: [[1,2]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[32,1]] },
    // 35
    { hint: "This cell already has two lines.",
      set: [[6,2]] },
    // 36
    { hint: "A line here would close a loop. Lines run from end to end.",
      set: [[5,2]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 39
    { hint: "This cell already has two lines.",
      set: [[10,2]] },
    // 40
    { hint: "A line here would close a loop. Lines run from end to end.",
      set: [[9,2]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 43
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[14,2]] },
    // 44
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 46
    { hint: "This cell already has two lines.",
      set: [[20,2]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 48
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[11,2]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 51
    { hint: "This cell already has two lines.",
      set: [[16,2]] },
    // 52
    { hint: "A line here would close a loop. Lines run from end to end.",
      set: [[22,2]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 54
    { hint: "This cell already has two lines.",
      set: [[17,2]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
