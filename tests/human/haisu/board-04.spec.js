// Haisu, board 04 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('haisu', 4, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoiaGFpc3UiLCJkIjp7Im4iOjYsInMiOjMsInQiOjksImciOiIwNTA2MDYwMjAyMDIwNTA2MDQwNDAyMDIwNTA1MDQwNDA0MDQwMTA0MDQwNDA0MDQwMTAxMDAwNDA0MDQwMzAwMDAwMDA0MDQiLCJjIjoiLTEsLTEsLTEsLTEsLTEsLTEsLTEiLCJlIjoiMDAwMDAwMDA0NDAyMTAwMDAwMDAwMDEwMDAwMTAwMDIwMDAwIn19',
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
      set: [[3,2]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[34,1]] },
    // 9
    { hint: "A line here would close a loop. Lines run from end to end.",
      set: [[9,2]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 11
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 12
    { hint: "This cell already has two lines.",
      set: [[32,2]] },
    // 13
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[33,2]] },
    // 14
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[6,1]] },
    // 15
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 18
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 20
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[15,1]] },
    // 21
    { hint: "This cell already has two lines.",
      set: [[48,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[20,1]] },
    // 23
    { hint: "A line here would close a loop. Lines run from end to end.",
      set: [[55,2]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 25
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[7,1]] },
    // 26
    { hint: "This cell already has two lines.",
      set: [[38,2]] },
    // 27
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[8,2],[39,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 29
    { hint: "A line here would close a loop. Lines run from end to end.",
      set: [[14,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 31
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[11,1]] },
    // 32
    { hint: "This cell already has two lines.",
      set: [[43,2]] },
    // 33
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[16,1]] },
    // 34
    { hint: "This cell already has two lines.",
      set: [[49,2]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[21,1]] },
    // 36
    { hint: "A line here would close a loop. Lines run from end to end.",
      set: [[56,2]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 38
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[12,1]] },
    // 39
    { hint: "This cell already has two lines.",
      set: [[44,2]] },
    // 40
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[28,1]] },
    // 41
    { hint: "This cell already has two lines.",
      set: [[57,2]] },
    // 42
    { hint: "This cell already has two lines.",
      set: [[58,2]] },
    // 43
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[13,1]] },
    // 44
    { hint: "This cell already has two lines.",
      set: [[45,2]] },
    // 45
    { hint: "This cell already has two lines.",
      set: [[46,2]] },
    // 46
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[17,1]] },
    // 47
    { hint: "This cell already has two lines.",
      set: [[50,2]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[22,1]] },
    // 49
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[18,1]] },
    // 50
    { hint: "This cell already has two lines.",
      set: [[51,2]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 52
    { hint: "A line here would close a loop. Lines run from end to end.",
      set: [[24,2]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 54
    { hint: "This cell already has two lines.",
      set: [[19,2]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
