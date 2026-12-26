// Arukone, board 02 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('arukone', 2, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoiYXJ1a29uZSIsImQiOnsibiI6NiwiZyI6Ijg3Li4uLi4uLi44LjIuLi4xNzM0LjIuNi4zNDEuLi4uNS41NiJ9fQ',
  steps: [
    // 1
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[4,1],[35,1]] },
    // 2
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[25,1],[54,1]] },
    // 3
    { hint: "A line here would join two different numbers.",
      set: [[0,2]] },
    // 4
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[30,1]] },
    // 5
    { hint: "A line here would join two different numbers.",
      set: [[14,2]] },
    // 6
    { hint: "A line here would join two different numbers.",
      set: [[15,2]] },
    // 7
    { hint: "A line here would join two different numbers.",
      set: [[21,2]] },
    // 8
    { hint: "A line here would join two different numbers.",
      set: [[22,2]] },
    // 9
    { hint: "A line here would join two different numbers.",
      set: [[29,2]] },
    // 10
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[59,1]] },
    // 11
    { hint: "A line here would join two different numbers.",
      set: [[36,2]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
    // 13
    { hint: "A line here would join two different numbers.",
      set: [[31,2]] },
    // 14
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[1,1]] },
    // 15
    { hint: "A line here would join two different numbers.",
      set: [[40,2]] },
    // 16
    { hint: "A line here would join two different numbers.",
      set: [[42,2]] },
    // 17
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[10,1]] },
    // 18
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[48,1]] },
    // 19
    { hint: "This cell already has two lines.",
      set: [[20,2]] },
    // 20
    { hint: "A line here would join two different numbers.",
      set: [[26,2]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[55,1]] },
    // 22
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[49,2]] },
    // 23
    { hint: "A line here would join two different numbers.",
      set: [[37,2]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
    // 25
    { hint: "A line here would join two different numbers.",
      set: [[32,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 27
    { hint: "A line here would join two different numbers.",
      set: [[43,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[11,1]] },
    // 29
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[16,1]] },
    // 30
    { hint: "A line here would join two different numbers.",
      set: [[17,2]] },
    // 31
    { hint: "A line here would join two different numbers.",
      set: [[38,2]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[7,1]] },
    // 33
    { hint: "A line here would join two different numbers.",
      set: [[33,2]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 35
    { hint: "This cell already has two lines.",
      set: [[34,2]] },
    // 36
    { hint: "A line here would join two different numbers.",
      set: [[9,2]] },
    // 37
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[8,1]] },
    // 38
    { hint: "This cell already has two lines.",
      set: [[39,2]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 40
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[47,2]] },
    // 41
    { hint: "A line here would join two different numbers.",
      set: [[44,2]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[12,1]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 44
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[56,2]] },
    // 45
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[27,1]] },
    // 46
    { hint: "A line here would join two different numbers.",
      set: [[13,2]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 48
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[46,1]] },
    // 49
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[18,2],[51,2]] },
    // 50
    { hint: "A line here would join two different numbers.",
      set: [[19,2]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 52
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[53,1]] },
    // 53
    { hint: "This cell already has two lines.",
      set: [[24,2]] },
    // 54
    { hint: "A line here would join two different numbers.",
      set: [[57,2]] },
    // 55
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[23,1]] },
    // 56
    { hint: "This cell already has two lines.",
      set: [[58,2]] },
    // 57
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
