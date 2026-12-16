// Haisu, board 03 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('haisu', 3, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoiaGFpc3UiLCJkIjp7Im4iOjYsInMiOjI4LCJ0IjoyOSwiZyI6IjA2MDMwMzAwMDUwNTA2MDYwMzAwMDAwNTA2MDYwMDAwMDQwNDA2MDYwNjA0MDQwMjA2MDEwMTA0MDQwMjAyMDIwMjAyMDIwMiIsImMiOiItMSwtMSwtMSwtMSwtMSwtMSwtMSIsImUiOiIwMDAzMDAwMDAwMDAyMDAwMDMwMDMwMDAwMDIwMDAwMDAwMzAifX0',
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
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[24,2],[53,2]] },
    // 6
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[19,1],[47,1]] },
    // 7
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[28,1]] },
    // 8
    { hint: "This cell already has two lines.",
      set: [[58,2]] },
    // 9
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[23,1]] },
    // 10
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[52,2]] },
    // 11
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[22,2]] },
    // 12
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[27,1]] },
    // 13
    { hint: "This cell already has two lines.",
      set: [[57,2]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
    // 15
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 17
    { hint: "This cell already has two lines.",
      set: [[14,2]] },
    // 18
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 19
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[8,1]] },
    // 20
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[17,2]] },
    // 21
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[3,1]] },
    // 22
    { hint: "This cell already has two lines.",
      set: [[33,2]] },
    // 23
    { hint: "This cell already has two lines.",
      set: [[34,2]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 25
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[7,1]] },
    // 26
    { hint: "This cell already has two lines.",
      set: [[39,2]] },
    // 27
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[1,1]] },
    // 28
    { hint: "This cell already has two lines.",
      set: [[31,2]] },
    // 29
    { hint: "This cell already has two lines.",
      set: [[32,2]] },
    // 30
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[12,1]] },
    // 31
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[6,1]] },
    // 32
    { hint: "This cell already has two lines.",
      set: [[38,2]] },
    // 33
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 36
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 38
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[13,2]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
    // 41
    { hint: "This cell already has two lines.",
      set: [[18,2]] },
    // 42
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[11,1]] },
    // 43
    { hint: "This cell already has two lines.",
      set: [[43,2]] },
    // 44
    { hint: "This cell already has two lines.",
      set: [[44,2]] },
    // 45
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[16,1],[50,1]] },
    // 46
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 49
    { hint: "This cell already has two lines.",
      set: [[20,2]] },
    // 50
    { hint: "A line here would close a loop. Lines run from end to end.",
      set: [[21,2]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[55,1]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[56,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
