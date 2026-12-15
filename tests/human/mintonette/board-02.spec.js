// Mintonette, board 02 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mintonette', 2, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoibWludG9uZXR0ZSIsImQiOnsibiI6NiwiZyI6Ii4uLjAwLi40MC4uLi4uLi4yLjAwMy4wLjAwLi4wMC4wLi4uLiJ9fQ',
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
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[25,1],[54,1]] },
    // 5
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[20,2],[48,2]] },
    // 6
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[26,2],[55,2]] },
    // 7
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[27,1],[56,1]] },
    // 8
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[29,1],[59,1]] },
    // 9
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[24,2],[53,2]] },
    // 10
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[19,1],[47,1]] },
    // 11
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[18,2],[46,2],[52,2]] },
    // 12
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 13
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[8,1]] },
    // 14
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 17
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[13,2],[14,2]] },
    // 18
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[1,1]] },
    // 19
    { hint: "This cell already has two lines.",
      set: [[31,2]] },
    // 20
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 21
    { hint: "This cell already has two lines.",
      set: [[32,2]] },
    // 22
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[33,2]] },
    // 23
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 25
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[37,1]] },
    // 26
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[7,1]] },
    // 27
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[38,2]] },
    // 28
    { hint: "This cell already has two lines.",
      set: [[39,2]] },
    // 29
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[12,1],[45,1]] },
    // 30
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[16,2]] },
    // 31
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[17,2]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
    // 33
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[22,2]] },
    // 34
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[43,2]] },
    // 35
    { hint: "No simple step is left. Here is one line.",
      set: [[11,1]] },
    // 36
    { hint: "This cell already has two lines.",
      set: [[10,2]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 38
    { hint: "This cell already has two lines.",
      set: [[44,2]] },
    // 39
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[15,2]] },
    // 40
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[49,1]] },
    // 41
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[50,1]] },
    // 42
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[21,2]] },
    // 43
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[23,1]] },
    // 44
    { hint: "This cell already has two lines.",
      set: [[57,2]] },
    // 45
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[58,2]] },
    // 46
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
