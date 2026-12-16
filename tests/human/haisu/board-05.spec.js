// Haisu, board 05 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('haisu', 5, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoiaGFpc3UiLCJkIjp7Im4iOjYsInMiOjcsInQiOjgsImciOiIwNTA1MDUwMDA2MDMwNTA1MDUwMDAxMDEwNTA1MDUwNTAyMDIwNDA0MDUwNTAyMDIwNDA0MDQwNTAyMDIwNDA0MDQwNTAyMDIiLCJjIjoiLTEsLTEsLTEsLTEsLTEsLTEsLTEiLCJlIjoiMDAwMDAwMDA2MjIwNTUwMDMwMDAwMDAwMDEwMzAyMDAwMDAwIn19',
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
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[1,1]] },
    // 6
    { hint: "This cell already has two lines.",
      set: [[31,2]] },
    // 7
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 8
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[5,1]] },
    // 9
    { hint: "This cell already has two lines.",
      set: [[36,2]] },
    // 10
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[37,2]] },
    // 11
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[10,1],[42,1]] },
    // 12
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 13
    { hint: "This cell already has two lines.",
      set: [[32,2]] },
    // 14
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[3,1]] },
    // 15
    { hint: "This cell already has two lines.",
      set: [[33,2]] },
    // 16
    { hint: "This cell already has two lines.",
      set: [[34,2]] },
    // 17
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[8,1]] },
    // 18
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 21
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[14,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 23
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[19,1]] },
    // 24
    { hint: "This cell already has two lines.",
      set: [[53,2]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[24,1]] },
    // 26
    { hint: "A line here would close a loop. Lines run from end to end.",
      set: [[58,2]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 28
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[7,1]] },
    // 29
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[38,2]] },
    // 30
    { hint: "This cell already has two lines.",
      set: [[39,2]] },
    // 31
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[13,1]] },
    // 32
    { hint: "This cell already has two lines.",
      set: [[46,2]] },
    // 33
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[18,1]] },
    // 34
    { hint: "This cell already has two lines.",
      set: [[52,2]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 36
    { hint: "A line here would close a loop. Lines run from end to end.",
      set: [[57,2]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 38
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[12,1]] },
    // 39
    { hint: "This cell already has two lines.",
      set: [[45,2]] },
    // 40
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[17,1]] },
    // 41
    { hint: "This cell already has two lines.",
      set: [[51,2]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[22,1]] },
    // 43
    { hint: "A line here would close a loop. Lines run from end to end.",
      set: [[56,2]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 45
    { hint: "This cell already has two lines.",
      set: [[55,2]] },
    // 46
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[11,1]] },
    // 47
    { hint: "This cell already has two lines.",
      set: [[43,2]] },
    // 48
    { hint: "This cell already has two lines.",
      set: [[44,2]] },
    // 49
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 51
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[16,1],[49,1]] },
    // 52
    { hint: "This cell already has two lines.",
      set: [[50,2]] },
    // 53
    { hint: "This cell already has two lines.",
      set: [[20,2]] },
    // 54
    { hint: "The line must go on, and this is its only way out.",
      set: [[21,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
