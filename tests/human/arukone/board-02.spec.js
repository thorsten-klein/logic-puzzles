// Arukone, board 02 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('arukone', 2, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoiYXJ1a29uZSIsImQiOnsibiI6NiwiZyI6Ii4uLjg3LjgzLjM0LjEyLi4uLi4uLjY3Li4yLi4uNi4xNDUuNSJ9fQ',
  steps: [
    // 1
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[0,1],[30,1]] },
    // 2
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[4,1],[35,1]] },
    // 3
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[3,2],[34,2]] },
    // 4
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[5,2],[36,2]] },
    // 5
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[25,1],[54,1]] },
    // 6
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[26,2],[55,2]] },
    // 7
    { hint: "A line here would join two different numbers.",
      set: [[8,2]] },
    // 8
    { hint: "A line here would join two different numbers.",
      set: [[9,2]] },
    // 9
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[40,1]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 11
    { hint: "A line here would join two different numbers.",
      set: [[10,2]] },
    // 12
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[42,1]] },
    // 13
    { hint: "A line here would join two different numbers.",
      set: [[14,2]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 15
    { hint: "A line here would join two different numbers.",
      set: [[18,2]] },
    // 16
    { hint: "A line here would join two different numbers.",
      set: [[20,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 18
    { hint: "This cell already has two lines.",
      set: [[15,2]] },
    // 19
    { hint: "A line here would join two different numbers.",
      set: [[27,2]] },
    // 20
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[56,1]] },
    // 21
    { hint: "A line here would join two different numbers.",
      set: [[21,2]] },
    // 22
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[49,1]] },
    // 23
    { hint: "A line here would join two different numbers.",
      set: [[31,2]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 25
    { hint: "A line here would join two different numbers.",
      set: [[33,2]] },
    // 26
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[2,1]] },
    // 27
    { hint: "This cell already has two lines.",
      set: [[32,2]] },
    // 28
    { hint: "A line here would join two different numbers.",
      set: [[37,2]] },
    // 29
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[6,1]] },
    // 30
    { hint: "A line here would join two different numbers.",
      set: [[46,2]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[13,1]] },
    // 32
    { hint: "A line here would join two different numbers.",
      set: [[39,2]] },
    // 33
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[7,1]] },
    // 34
    { hint: "This cell already has two lines.",
      set: [[38,2]] },
    // 35
    { hint: "A line here would join two different numbers.",
      set: [[45,2]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[12,1]] },
    // 37
    { hint: "A line here would join two different numbers.",
      set: [[11,2]] },
    // 38
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[43,1]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 40
    { hint: "This cell already has two lines.",
      set: [[16,2]] },
    // 41
    { hint: "A line here would join two different numbers.",
      set: [[17,2]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 43
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[51,1]] },
    // 44
    { hint: "This cell already has two lines.",
      set: [[22,2]] },
    // 45
    { hint: "A line here would join two different numbers.",
      set: [[53,2]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[19,1]] },
    // 47
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[52,2]] },
    // 48
    { hint: "A line here would join two different numbers.",
      set: [[57,2]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 50
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[28,1]] },
    // 51
    { hint: "A line here would join two different numbers.",
      set: [[58,2]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[24,1]] },
    // 53
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[59,2]] },
    // 54
    { hint: "The line must go on, and this is its only way out.",
      set: [[29,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
