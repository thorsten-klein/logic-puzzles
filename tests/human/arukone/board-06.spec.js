// Arukone, board 06 (size 3, Special rule: cells may stay empty), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('arukone', 6, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoiYXJ1a29uZSIsImQiOnsibiI6NiwiZyI6Ii4uNC4uLi41Li4uNC4uMjY1MzIuLi4xLjc2MS4uLi4uLjczLiIsImYiOjF9fQ',
  steps: [
    // 1
    { hint: "A line here would join two different numbers.",
      set: [[12,2]] },
    // 2
    { hint: "A line here would join two different numbers.",
      set: [[13,2]] },
    // 3
    { hint: "A line here would join two different numbers.",
      set: [[14,2]] },
    // 4
    { hint: "A line here would join two different numbers.",
      set: [[20,2]] },
    // 5
    { hint: "A line here would join two different numbers.",
      set: [[21,2]] },
    // 6
    { hint: "A line here would join two different numbers.",
      set: [[28,2]] },
    // 7
    { hint: "A line here would join two different numbers.",
      set: [[41,2]] },
    // 8
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[47,1]] },
    // 9
    { hint: "A line here would join two different numbers.",
      set: [[19,2]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 11
    { hint: "A line here would join two different numbers.",
      set: [[46,2]] },
    // 12
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[40,1]] },
    // 13
    { hint: "A line here would join two different numbers.",
      set: [[9,2]] },
    // 14
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[35,1]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[4,1]] },
    // 16
    { hint: "A line here would join two different numbers.",
      set: [[34,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[8,1]] },
    // 19
    { hint: "A line here would join two different numbers.",
      set: [[33,2]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 21
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[1,2],[32,2]] },
    // 22
    { hint: "A line here would join two different numbers.",
      set: [[39,2]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[7,1]] },
    // 24
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[45,1]] },
    // 25
    { hint: "A line here would join two different numbers.",
      set: [[18,2]] },
    // 26
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[52,1]] },
    // 27
    { hint: "A line here would join two different numbers.",
      set: [[24,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[59,1]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[29,1]] },
    // 30
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[58,2]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 32
    { hint: "A line here would join two different numbers.",
      set: [[38,2]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
    // 34
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[5,2],[31,2],[37,2]] },
    // 35
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[0,2]] },
    // 36
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[30,2]] },
    // 37
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[36,2]] },
    // 38
    { hint: "A line here would join two different numbers.",
      set: [[48,2]] },
    // 39
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[54,1]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[25,1]] },
    // 41
    { hint: "A line here would join two different numbers.",
      set: [[51,2]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[17,1]] },
    // 43
    { hint: "A line here would join two different numbers.",
      set: [[44,2]] },
    // 44
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[11,1]] },
    // 45
    { hint: "A line here would join two different numbers.",
      set: [[50,2]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[16,1]] },
    // 47
    { hint: "A line here would join two different numbers.",
      set: [[15,2]] },
    // 48
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[42,1]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[10,1]] },
    // 50
    { hint: "This cell already has two lines.",
      set: [[43,2]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 52
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[55,2]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 54
    { hint: "A line here would join two different numbers.",
      set: [[56,2]] },
    // 55
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[22,1]] },
    // 56
    { hint: "This cell already has two lines.",
      set: [[57,2]] },
    // 57
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
