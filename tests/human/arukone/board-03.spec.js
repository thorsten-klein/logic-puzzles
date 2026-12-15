// Arukone, board 03 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('arukone', 3, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoiYXJ1a29uZSIsImQiOnsibiI6NiwiZyI6Ii4uMzIuLi40NS44Li4uLi4xLjM0NS4uLi4uNjIxODY3Li4uNyJ9fQ',
  steps: [
    // 1
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[0,1],[30,1]] },
    // 2
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[4,1],[35,1]] },
    // 3
    { hint: "A line here would join two different numbers.",
      set: [[2,2]] },
    // 4
    { hint: "A line here would join two different numbers.",
      set: [[6,2]] },
    // 5
    { hint: "A line here would join two different numbers.",
      set: [[15,2]] },
    // 6
    { hint: "A line here would join two different numbers.",
      set: [[16,2]] },
    // 7
    { hint: "A line here would join two different numbers.",
      set: [[22,2]] },
    // 8
    { hint: "A line here would join two different numbers.",
      set: [[23,2]] },
    // 9
    { hint: "A line here would join two different numbers.",
      set: [[24,2]] },
    // 10
    { hint: "A line here would join two different numbers.",
      set: [[25,2]] },
    // 11
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[54,1]] },
    // 12
    { hint: "A line here would join two different numbers.",
      set: [[32,2]] },
    // 13
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[1,1]] },
    // 14
    { hint: "This cell already has two lines.",
      set: [[31,2]] },
    // 15
    { hint: "A line here would join two different numbers.",
      set: [[5,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 17
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[37,1]] },
    // 18
    { hint: "A line here would join two different numbers.",
      set: [[10,2]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 20
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[48,2]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[20,1]] },
    // 22
    { hint: "A line here would join two different numbers.",
      set: [[40,2]] },
    // 23
    { hint: "A line here would join two different numbers.",
      set: [[49,2]] },
    // 24
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[43,1]] },
    // 25
    { hint: "This cell already has two lines.",
      set: [[11,2]] },
    // 26
    { hint: "A line here would join two different numbers.",
      set: [[50,2]] },
    // 27
    { hint: "A line here would join two different numbers.",
      set: [[55,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[21,1]] },
    // 29
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[56,2]] },
    // 30
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[26,1]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 32
    { hint: "A line here would join two different numbers.",
      set: [[57,2]] },
    // 33
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[51,1]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 35
    { hint: "A line here would join two different numbers.",
      set: [[17,2]] },
    // 36
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[44,1]] },
    // 37
    { hint: "A line here would join two different numbers.",
      set: [[58,2]] },
    // 38
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[52,1]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[29,1]] },
    // 40
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[59,2]] },
    // 41
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[53,1]] },
    // 42
    { hint: "A line here would join two different numbers.",
      set: [[18,2]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 44
    { hint: "A line here would join two different numbers.",
      set: [[12,2]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
    // 46
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[7,2]] },
    // 47
    { hint: "A line here would join two different numbers.",
      set: [[13,2]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 49
    { hint: "A line here would join two different numbers.",
      set: [[8,2]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[33,1]] },
    // 51
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[3,2]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[34,1]] },
    // 53
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[9,2]] },
    // 54
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 55
    { hint: "A line here would join two different numbers.",
      set: [[14,2]] },
    // 56
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[46,1]] },
    // 57
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
