// Geradeweg, board 06 (size 6, Special rule: the loop visits every cell), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('geradeweg', 6, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZ2VyYWRld2VnIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiLi4uLi4uMy4uLi4uLi4uLi4uLi4uLi4uLi4uLjQuLi4uMy4uIiwiZiI6MX19',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[0,1],[30,1]] },
    // 2
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[4,1],[35,1]] },
    // 3
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[25,1],[54,1]] },
    // 4
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[29,1],[59,1]] },
    // 5
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 6
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 7
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 9
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[15,1]] },
    // 10
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[48,2]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[20,1]] },
    // 12
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[55,2]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 14
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[27,1]] },
    // 15
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[56,2]] },
    // 16
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[24,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 18
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[28,2]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[57,1]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[58,1]] },
    // 21
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[19,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 23
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[21,1]] },
    // 24
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[49,2]] },
    // 25
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[22,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 27
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[17,2]] },
    // 28
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[23,2]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 31
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 32
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 34
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[14,2]] },
    // 35
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[8,1]] },
    // 36
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[3,1]] },
    // 37
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[33,2]] },
    // 38
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[34,2]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 40
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[7,1]] },
    // 41
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[39,2]] },
    // 42
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[1,1]] },
    // 43
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2]] },
    // 44
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[32,2]] },
    // 45
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[6,1],[37,1]] },
    // 46
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[38,2]] },
    // 47
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[11,1]] },
    // 48
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[43,2]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[16,1]] },
    // 50
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[44,2]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[12,1]] },
    // 52
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[13,2]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 54
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
