// Mintonette, board 02 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mintonette', 2, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoibWludG9uZXR0ZSIsImQiOnsibiI6NiwiZyI6Ii4zMS4uMC4uMC4uMzIwMC4zMS4uLi4uLi4xMC4uLi4uLi4wMCJ9fQ',
  steps: [
    // 1
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[0,1],[30,1]] },
    // 2
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[1,2],[31,2]] },
    // 3
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[25,1],[54,1]] },
    // 4
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 5
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[32,2]] },
    // 6
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[3,1]] },
    // 7
    { hint: "This cell already has two lines.",
      set: [[33,2]] },
    // 8
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[4,1]] },
    // 9
    { hint: "This cell already has two lines.",
      set: [[34,2]] },
    // 10
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[35,2]] },
    // 11
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[5,1]] },
    // 12
    { hint: "This cell already has two lines.",
      set: [[36,2]] },
    // 13
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[6,1]] },
    // 14
    { hint: "This cell already has two lines.",
      set: [[37,2]] },
    // 15
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[7,2],[38,2]] },
    // 16
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[8,1],[39,1]] },
    // 17
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[9,1]] },
    // 18
    { hint: "This cell already has two lines.",
      set: [[40,2]] },
    // 19
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[41,2]] },
    // 20
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 21
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[42,1]] },
    // 22
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[14,2]] },
    // 23
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[47,1]] },
    // 24
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 26
    { hint: "This cell already has two lines.",
      set: [[20,2]] },
    // 27
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[11,2]] },
    // 28
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[43,1]] },
    // 29
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[19,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 31
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[24,2]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[59,1]] },
    // 33
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[29,2]] },
    // 34
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[26,1]] },
    // 35
    { hint: "This cell already has two lines.",
      set: [[55,2]] },
    // 36
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[23,1]] },
    // 37
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[27,1]] },
    // 38
    { hint: "This cell already has two lines.",
      set: [[56,2]] },
    // 39
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[28,1]] },
    // 40
    { hint: "This cell already has two lines.",
      set: [[57,2]] },
    // 41
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[58,2]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 43
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[12,2]] },
    // 44
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[44,1]] },
    // 45
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[16,2]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 47
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[21,2]] },
    // 48
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[17,1]] },
    // 49
    { hint: "This cell already has two lines.",
      set: [[50,2]] },
    // 50
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[22,1]] },
    // 51
    { hint: "This cell already has two lines.",
      set: [[51,2]] },
    // 52
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[13,1]] },
    // 53
    { hint: "This cell already has two lines.",
      set: [[45,2]] },
    // 54
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[46,2]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
