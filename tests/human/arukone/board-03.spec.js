// Arukone, board 03 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('arukone', 3, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoiYXJ1a29uZSIsImQiOnsibiI6NiwiZyI6IjYuLi4uNjcxLjEyNS44NDMuLi4uLi4yLi44Li4zNS43Li4uNCJ9fQ',
  steps: [
    // 1
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[25,1],[54,1]] },
    // 2
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[26,2],[55,2]] },
    // 3
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[27,1],[56,1]] },
    // 4
    { hint: "A line here would join two different numbers.",
      set: [[5,2]] },
    // 5
    { hint: "A line here would join two different numbers.",
      set: [[8,2]] },
    // 6
    { hint: "A line here would join two different numbers.",
      set: [[9,2]] },
    // 7
    { hint: "A line here would join two different numbers.",
      set: [[11,2]] },
    // 8
    { hint: "A line here would join two different numbers.",
      set: [[12,2]] },
    // 9
    { hint: "A line here would join two different numbers.",
      set: [[20,2]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 11
    { hint: "A line here would join two different numbers.",
      set: [[24,2]] },
    // 12
    { hint: "A line here would join two different numbers.",
      set: [[30,2]] },
    // 13
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[0,1]] },
    // 14
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[36,1]] },
    // 15
    { hint: "A line here would join two different numbers.",
      set: [[10,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 17
    { hint: "This cell already has two lines.",
      set: [[15,2]] },
    // 18
    { hint: "A line here would join two different numbers.",
      set: [[31,2]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 20
    { hint: "A line here would join two different numbers.",
      set: [[35,2]] },
    // 21
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[4,1]] },
    // 22
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[41,1]] },
    // 23
    { hint: "A line here would join two different numbers.",
      set: [[34,2]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 25
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[40,1]] },
    // 26
    { hint: "A line here would join two different numbers.",
      set: [[13,2]] },
    // 27
    { hint: "A line here would join two different numbers.",
      set: [[14,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 30
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[18,2],[19,2],[52,2]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 32
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[59,2]] },
    // 33
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[29,1]] },
    // 34
    { hint: "A line here would join two different numbers.",
      set: [[33,2]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 36
    { hint: "This cell already has two lines.",
      set: [[32,2]] },
    // 37
    { hint: "A line here would join two different numbers.",
      set: [[37,2]] },
    // 38
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[6,1]] },
    // 39
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[43,1]] },
    // 40
    { hint: "A line here would join two different numbers.",
      set: [[38,2]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[7,1]] },
    // 42
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[39,2]] },
    // 43
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[44,1]] },
    // 44
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[45,1]] },
    // 45
    { hint: "A line here would join two different numbers.",
      set: [[16,2]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 47
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[21,2]] },
    // 48
    { hint: "A line here would join two different numbers.",
      set: [[17,2]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
    // 51
    { hint: "This cell already has two lines.",
      set: [[22,2]] },
    // 52
    { hint: "A line here would join two different numbers.",
      set: [[57,2]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 54
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[58,2]] },
    // 55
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
