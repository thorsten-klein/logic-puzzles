// Wataridori, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('wataridori', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoid2F0YXJpZG9yaSIsImQiOnsibiI6NiwiZyI6IjA0MDQwNDA0MDQwNTA0MDAwMTAxMDQwNTA0MDAwNjA2MDYwNTA0MDYwNjA2MDYwMzA0MDIwMjAyMDYwMzAyMDIwMjAyMDIwMiIsIm8iOiIuLi4wLi4uMDMuLi4uLjMuLjIuLjAuLi4xLi4uLjAwLjAzLjAifX0',
  steps: [
    // 1
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 2
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[20,2]] },
    // 3
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[25,1]] },
    // 4
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[54,2]] },
    // 5
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[48,1]] },
    // 6
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 7
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 8
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 9
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 10
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[0,1]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
    // 12
    { hint: "This cell already has two lines.",
      set: [[5,2]] },
    // 13
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[1,1]] },
    // 14
    { hint: "This cell already has two lines.",
      set: [[31,2]] },
    // 15
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[37,1]] },
    // 16
    { hint: "A line here would join two different numbers.",
      set: [[32,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 18
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[3,2],[33,2]] },
    // 19
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[7,1]] },
    // 20
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[38,2]] },
    // 21
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[4,2]] },
    // 22
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[34,2]] },
    // 23
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[35,2]] },
    // 24
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 25
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[41,2]] },
    // 26
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[11,2]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 28
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[12,1]] },
    // 29
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[44,2]] },
    // 30
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[8,1]] },
    // 31
    { hint: "This cell already has two lines.",
      set: [[39,2]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 33
    { hint: "A line here would join two different numbers.",
      set: [[14,2]] },
    // 34
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[47,1]] },
    // 35
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[19,2]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 37
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[24,2],[59,2]] },
    // 38
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[29,1]] },
    // 39
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[27,2]] },
    // 40
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[28,2]] },
    // 41
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[57,1]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[58,1]] },
    // 43
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[23,2]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 45
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[13,1]] },
    // 46
    { hint: "This cell already has two lines.",
      set: [[45,2]] },
    // 47
    { hint: "This cell already has two lines.",
      set: [[46,2]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
    // 49
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[16,2]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 51
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[17,1]] },
    // 52
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[50,2]] },
    // 53
    { hint: "This cell already has two lines.",
      set: [[51,2]] },
    // 54
    { hint: "The line must go on, and this is its only way out.",
      set: [[22,1]] },
    // 55
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[21,1]] },
    // 56
    { hint: "This cell already has two lines.",
      set: [[55,2]] },
    // 57
    { hint: "This cell already has two lines.",
      set: [[56,2]] },
    // 58
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
