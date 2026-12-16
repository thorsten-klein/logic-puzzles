// Mintonette, board 03 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mintonette', 3, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoibWludG9uZXR0ZSIsImQiOnsibiI6NiwiZyI6IjAuMC4uLjIuMzAuMC4uLjAyMC4yLi4wLi4yLi4uLi4uLjAwLiJ9fQ',
  steps: [
    // 1
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[4,1],[35,1]] },
    // 2
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[9,2],[41,2]] },
    // 3
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[25,1],[54,1]] },
    // 4
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[29,1],[59,1]] },
    // 5
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[28,2],[58,2]] },
    // 6
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[0,1]] },
    // 7
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[30,2]] },
    // 8
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[1,2]] },
    // 9
    { hint: "The line must go on, and this is its only way out.",
      set: [[31,1]] },
    // 10
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 11
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[32,2]] },
    // 12
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[3,1]] },
    // 13
    { hint: "This cell already has two lines.",
      set: [[33,2]] },
    // 14
    { hint: "This cell already has two lines.",
      set: [[34,2]] },
    // 15
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[8,1],[40,1]] },
    // 16
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[7,2],[39,2]] },
    // 17
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[13,2],[14,2],[46,2]] },
    // 18
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[47,1]] },
    // 19
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 20
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[36,1]] },
    // 21
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 23
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 25
    { hint: "This cell already has two lines.",
      set: [[20,2]] },
    // 26
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[16,2]] },
    // 27
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[18,2]] },
    // 28
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[23,1]] },
    // 29
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[26,1]] },
    // 30
    { hint: "This cell already has two lines.",
      set: [[55,2]] },
    // 31
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[12,2]] },
    // 32
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[45,1]] },
    // 33
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 35
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[38,1]] },
    // 36
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[11,2]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 39
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[49,2]] },
    // 40
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[21,1]] },
    // 41
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[17,1]] },
    // 42
    { hint: "This cell already has two lines.",
      set: [[50,2]] },
    // 43
    { hint: "This cell already has two lines.",
      set: [[51,2]] },
    // 44
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[22,1]] },
    // 45
    { hint: "This cell already has two lines.",
      set: [[56,2]] },
    // 46
    { hint: "This cell already has two lines.",
      set: [[57,2]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 48
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[19,2]] },
    // 49
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[52,1]] },
    // 50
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
