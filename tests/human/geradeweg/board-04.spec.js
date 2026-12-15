// Geradeweg, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('geradeweg', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiZ2VyYWRld2VnIiwiZCI6eyJyIjo3LCJjIjo3LCJnIjoiLi4uLi40Li4uMi4uLjYuLi4zLi4uLi4uLjIuLi4uLi4uLi4uLi4zLi4uLi4uLi4zLiJ9fQ',
  steps: [
    // 1
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[4,1]] },
    // 2
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[5,1]] },
    // 3
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[47,2]] },
    // 4
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 5
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[3,1]] },
    // 6
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[46,2]] },
    // 7
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 8
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[45,2]] },
    // 9
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[1,2]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 11
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 12
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[8,2]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
    // 14
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[11,2]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[55,1]] },
    // 16
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[17,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[62,1]] },
    // 18
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[23,2]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[69,1]] },
    // 20
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[29,2]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[76,1]] },
    // 22
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[35,2]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[83,1]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 25
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[40,1]] },
    // 26
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[82,2]] },
    // 27
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[39,1]] },
    // 28
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[81,2]] },
    // 29
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[38,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[80,1]] },
    // 31
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[32,2]] },
    // 32
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[33,2]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[73,1]] },
    // 34
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[26,2]] },
    // 35
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[27,2]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[66,1]] },
    // 37
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[58,2]] },
    // 38
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[59,2]] },
    // 39
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 40
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[52,2]] },
    // 41
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[14,1],[15,1]] },
    // 42
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[13,2]] },
    // 43
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 44
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[53,2]] },
    // 45
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[54,2]] },
    // 46
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[16,1]] },
    // 47
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[60,2]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[61,1]] },
    // 49
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[20,2]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[21,1]] },
    // 51
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[0,2]] },
    // 52
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[42,2]] },
    // 53
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[43,2]] },
    // 54
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 55
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[49,2]] },
    // 56
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[50,2]] },
    // 57
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[12,2]] },
    // 58
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[56,2]] },
    // 59
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[57,2]] },
    // 60
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[18,2]] },
    // 61
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[63,2]] },
    // 62
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[19,2]] },
    // 63
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[64,2]] },
    // 64
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[65,2]] },
    // 65
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[22,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
