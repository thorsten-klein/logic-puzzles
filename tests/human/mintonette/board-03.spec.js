// Mintonette, board 03 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mintonette', 3, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoibWludG9uZXR0ZSIsImQiOnsibiI6NiwiZyI6IjEuLi4wMDAwLi4uLjAwMTAwLjEuMS4uLi4wMDQxMDAwLi4uMCJ9fQ',
  steps: [
    // 1
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[1,1]] },
    // 2
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[21,2]] },
    // 3
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[22,2]] },
    // 4
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[23,2]] },
    // 5
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[25,2]] },
    // 6
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[54,1]] },
    // 7
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[26,1]] },
    // 8
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[55,2]] },
    // 9
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[28,1]] },
    // 10
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[29,1]] },
    // 11
    { hint: "This cell already has two lines.",
      set: [[58,2]] },
    // 12
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[59,2]] },
    // 13
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[16,2]] },
    // 14
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 15
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[0,1]] },
    // 16
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[30,2]] },
    // 17
    { hint: "This cell already has two lines.",
      set: [[31,2]] },
    // 18
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 19
    { hint: "This cell already has two lines.",
      set: [[32,2]] },
    // 20
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[3,1]] },
    // 21
    { hint: "This cell already has two lines.",
      set: [[33,2]] },
    // 22
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[4,2],[34,2]] },
    // 23
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[35,1]] },
    // 24
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 25
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[36,1]] },
    // 26
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[42,2]] },
    // 27
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[6,1]] },
    // 28
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[37,2]] },
    // 29
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[7,1]] },
    // 30
    { hint: "This cell already has two lines.",
      set: [[38,2]] },
    // 31
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[8,1]] },
    // 32
    { hint: "This cell already has two lines.",
      set: [[39,2]] },
    // 33
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[11,2]] },
    // 34
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[43,1]] },
    // 35
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[12,1]] },
    // 36
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[44,2]] },
    // 37
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[13,2],[45,2]] },
    // 38
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 39
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[48,1]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 41
    { hint: "This cell already has two lines.",
      set: [[20,2]] },
    // 42
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[17,2]] },
    // 43
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[50,1]] },
    // 44
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[18,1],[51,1]] },
    // 45
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[56,2]] },
    // 46
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[57,2]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 48
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[19,1]] },
    // 49
    { hint: "This cell already has two lines.",
      set: [[46,2],[52,2]] },
    // 50
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[24,1]] },
    // 51
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[53,2]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 53
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[9,1]] },
    // 54
    { hint: "This cell already has two lines.",
      set: [[40,2]] },
    // 55
    { hint: "This cell already has two lines.",
      set: [[41,2]] },
    // 56
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[14,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
