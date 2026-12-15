// Mid-Loop, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mid-loop', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibWlkLWxvb3AiLCJkIjp7Im4iOjcsImMiOiIwMDAwMDAwMDAwMDEwMDEwMDAwMDAwMDAwMDAwMDAwMDAwMDAxMDAwMDAwMDEwMDAwIiwiZSI6IjEsMTUsMjQsMjcsMzMsNTQsNTgsNzQifX0',
  steps: [
    // 1
    { hint: "The loop passes every dot.",
      set: [[1,1]] },
    // 2
    { hint: "The loop passes every dot.",
      set: [[15,1]] },
    // 3
    { hint: "The loop passes every dot.",
      set: [[24,1]] },
    // 4
    { hint: "The loop passes every dot.",
      set: [[27,1]] },
    // 5
    { hint: "The loop passes every dot.",
      set: [[33,1]] },
    // 6
    { hint: "The loop passes every dot.",
      set: [[54,1]] },
    // 7
    { hint: "The loop passes every dot.",
      set: [[58,1]] },
    // 8
    { hint: "The loop passes every dot.",
      set: [[74,1]] },
    // 9
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[28,2],[67,2]] },
    // 10
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[34,2],[81,2]] },
    // 11
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[73,2]] },
    // 12
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[12,2]] },
    // 13
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[49,1],[56,1]] },
    // 14
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[25,2]] },
    // 15
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[26,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[66,1]] },
    // 17
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[32,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[80,1]] },
    // 19
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[37,1]] },
    // 20
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[38,1]] },
    // 21
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[79,2]] },
    // 22
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[39,2]] },
    // 23
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[40,2]] },
    // 24
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[36,2]] },
    // 25
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[77,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[78,1]] },
    // 27
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[18,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[63,1]] },
    // 29
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[70,2]] },
    // 30
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[30,2]] },
    // 31
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[0,1]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 33
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[43,2]] },
    // 34
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[6,2]] },
    // 35
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 36
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[44,2]] },
    // 37
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[3,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 39
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[31,2]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[71,1]] },
    // 41
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[64,2]] },
    // 42
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[72,2]] },
    // 43
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[65,2]] },
    // 44
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[51,2]] },
    // 45
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[52,2]] },
    // 46
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[13,2]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[14,1]] },
    // 48
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[59,2]] },
    // 49
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[16,1]] },
    // 50
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[53,2],[60,2]] },
    // 51
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[17,2],[61,2]] },
    // 52
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[4,2]] },
    // 53
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[46,2]] },
    // 54
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[9,1],[10,1]] },
    // 55
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[8,2]] },
    // 56
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[7,2]] },
    // 57
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[50,2]] },
    // 58
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[11,2],[47,2]] },
    // 59
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[5,2]] },
    // 60
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[48,2]] },
    // 61
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[55,2]] },
    // 62
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[57,2]] },
    // 63
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[62,2]] },
    // 64
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[19,2]] },
    // 65
    { hint: "The line must go on, and this is its only way out.",
      set: [[20,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
