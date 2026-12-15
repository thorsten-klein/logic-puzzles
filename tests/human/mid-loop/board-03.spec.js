// Mid-Loop, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mid-loop', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibWlkLWxvb3AiLCJkIjp7Im4iOjcsImMiOiIwMDAwMDAwMDEwMTAxMDAwMTAwMDAwMDAxMDAxMDAxMDAxMDAxMDAxMDAwMDAwMDAwIiwiZSI6IjE3LDM4LDQ2In19',
  steps: [
    // 1
    { hint: "The loop passes every dot.",
      set: [[17,1]] },
    // 2
    { hint: "The loop passes every dot.",
      set: [[38,1]] },
    // 3
    { hint: "The loop passes every dot.",
      set: [[46,1]] },
    // 4
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[16,2]] },
    // 5
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[23,2]] },
    // 6
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[62,1],[69,1]] },
    // 7
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[55,2]] },
    // 8
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 9
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[48,2]] },
    // 10
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[11,2]] },
    // 11
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[3,2]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[4,1]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 14
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[10,2]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[54,1]] },
    // 16
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[61,2]] },
    // 17
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[9,1]] },
    // 18
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[53,2]] },
    // 19
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[2,2]] },
    // 20
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[45,2]] },
    // 21
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[8,1]] },
    // 22
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[52,2]] },
    // 23
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 24
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 25
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[43,1],[50,1]] },
    // 26
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[29,1]] },
    // 27
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[76,2]] },
    // 28
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[22,2]] },
    // 29
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[68,2]] },
    // 30
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[28,1]] },
    // 31
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[75,2]] },
    // 32
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[27,2]] },
    // 33
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[57,2]] },
    // 34
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[0,2]] },
    // 35
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[42,2]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 38
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[49,2]] },
    // 39
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[51,2]] },
    // 40
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[12,2]] },
    // 41
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[56,2]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[13,1]] },
    // 43
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[14,1]] },
    // 44
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[58,2]] },
    // 45
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[59,1]] },
    // 47
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[60,2]] },
    // 48
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[20,2]] },
    // 49
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[21,2]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[66,1]] },
    // 51
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[67,2]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[74,1]] },
    // 53
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[26,1]] },
    // 54
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[73,2]] },
    // 55
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[19,2]] },
    // 56
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[65,2]] },
    // 57
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[25,1]] },
    // 58
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[72,2]] },
    // 59
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[24,2]] },
    // 60
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[33,2]] },
    // 61
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[32,2]] },
    // 62
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[80,2]] },
    // 63
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 64
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[31,2]] },
    // 65
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[79,2]] },
    // 66
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 67
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[18,2]] },
    // 68
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[63,2]] },
    // 69
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[64,2]] },
    // 70
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[70,2]] },
    // 71
    { hint: "The line must go on, and this is its only way out.",
      set: [[71,1]] },
    // 72
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[30,2]] },
    // 73
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[77,2]] },
    // 74
    { hint: "The line must go on, and this is its only way out.",
      set: [[78,1]] },
    // 75
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[36,2]] },
    // 76
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[34,2]] },
    // 77
    { hint: "The line must go on, and this is its only way out.",
      set: [[81,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
