// Arukone, board 06 (size 3, Special rule: cells may stay empty), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('arukone', 6, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoiYXJ1a29uZSIsImQiOnsibiI6NiwiZyI6IjEuLjEuLjIuLjQuMy4uLi43Li40LjYzLjI3Li4uLjUuLi41NiIsImYiOjF9fQ',
  steps: [
    // 1
    { hint: "A line here would join two different numbers.",
      set: [[18,2]] },
    // 2
    { hint: "A line here would join two different numbers.",
      set: [[20,2]] },
    // 3
    { hint: "A line here would join two different numbers.",
      set: [[29,2]] },
    // 4
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[59,1]] },
    // 5
    { hint: "A line here would join two different numbers.",
      set: [[30,2]] },
    // 6
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[0,1]] },
    // 7
    { hint: "A line here would join two different numbers.",
      set: [[33,2]] },
    // 8
    { hint: "A line here would join two different numbers.",
      set: [[46,2]] },
    // 9
    { hint: "A line here would join two different numbers.",
      set: [[49,2]] },
    // 10
    { hint: "A line here would join two different numbers.",
      set: [[54,2]] },
    // 11
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[48,1]] },
    // 12
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[25,1]] },
    // 13
    { hint: "A line here would join two different numbers.",
      set: [[15,2]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 15
    { hint: "A line here would join two different numbers.",
      set: [[55,2]] },
    // 16
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[21,1]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 18
    { hint: "A line here would join two different numbers.",
      set: [[56,2]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 20
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[4,2]] },
    // 21
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[35,2]] },
    // 22
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 23
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[3,2]] },
    // 24
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[34,2]] },
    // 25
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 26
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[36,1]] },
    // 27
    { hint: "This cell already has two lines.",
      set: [[10,2]] },
    // 28
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[8,2]] },
    // 29
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 30
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[40,2]] },
    // 31
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[41,1]] },
    // 32
    { hint: "A line here would join two different numbers.",
      set: [[14,2]] },
    // 33
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[13,1]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 35
    { hint: "A line here would join two different numbers.",
      set: [[39,2]] },
    // 36
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[7,1]] },
    // 37
    { hint: "A line here would join two different numbers.",
      set: [[32,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 39
    { hint: "This cell already has two lines.",
      set: [[31,2]] },
    // 40
    { hint: "A line here would join two different numbers.",
      set: [[45,2]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[12,1]] },
    // 42
    { hint: "A line here would join two different numbers.",
      set: [[38,2]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 45
    { hint: "A line here would join two different numbers.",
      set: [[11,2]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 48
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[16,2]] },
    // 49
    { hint: "A line here would join two different numbers.",
      set: [[17,2]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 51
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[51,1]] },
    // 52
    { hint: "This cell already has two lines.",
      set: [[22,2]] },
    // 53
    { hint: "A line here would join two different numbers.",
      set: [[53,2]] },
    // 54
    { hint: "The line must go on, and this is its only way out.",
      set: [[19,1]] },
    // 55
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[52,2]] },
    // 56
    { hint: "The line must go on, and this is its only way out.",
      set: [[24,1]] },
    // 57
    { hint: "A line here would join two different numbers.",
      set: [[57,2]] },
    // 58
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 59
    { hint: "This cell already has two lines.",
      set: [[58,2]] },
    // 60
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
