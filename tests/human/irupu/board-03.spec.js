// Irupu, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('irupu', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiaXJ1cHUiLCJkIjp7Im4iOjcsIm0iOiIwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDEwMDEwMTAwMDAwMDAwMDAwMDExMDAwMDEwIn19',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[36,1],[77,1]] },
    // 2
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[63,1]] },
    // 3
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[18,1]] },
    // 4
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[56,2]] },
    // 5
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[19,1]] },
    // 6
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[57,2],[64,2]] },
    // 7
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[20,1]] },
    // 8
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[58,2],[65,2]] },
    // 9
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[21,1]] },
    // 10
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[59,2],[66,2]] },
    // 11
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[22,1]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[60,2],[67,2]] },
    // 13
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[23,1]] },
    // 14
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[61,2],[68,2]] },
    // 15
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[37,1]] },
    // 16
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[78,2]] },
    // 17
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[38,1]] },
    // 18
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[79,2]] },
    // 19
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[39,1]] },
    // 20
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[80,2]] },
    // 21
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[40,1]] },
    // 22
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[81,2]] },
    // 23
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[41,1]] },
    // 24
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[82,2]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[83,1]] },
    // 26
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[0,2]] },
    // 27
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[42,2]] },
    // 28
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[1,2]] },
    // 29
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[43,2]] },
    // 30
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[2,2]] },
    // 31
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[44,2]] },
    // 32
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[3,2]] },
    // 33
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[45,2]] },
    // 34
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[4,2]] },
    // 35
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[46,2]] },
    // 36
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 37
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[47,2]] },
    // 38
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[48,2]] },
    // 39
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 40
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[49,2]] },
    // 41
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[12,2]] },
    // 42
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 43
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[50,2]] },
    // 44
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[13,2]] },
    // 45
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[8,2]] },
    // 46
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[51,2]] },
    // 47
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[14,2]] },
    // 48
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 49
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[52,2]] },
    // 50
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[15,2]] },
    // 51
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 52
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[53,2]] },
    // 53
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[16,2]] },
    // 54
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[11,2]] },
    // 55
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[54,2]] },
    // 56
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[55,2]] },
    // 57
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[17,2]] },
    // 58
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[62,2]] },
    // 59
    { hint: "The line must go on, and this is its only way out.",
      set: [[69,1]] },
    // 60
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[24,2]] },
    // 61
    { hint: "The line must go on, and this is its only way out.",
      set: [[70,1]] },
    // 62
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[30,2]] },
    // 63
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[25,2]] },
    // 64
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[71,2]] },
    // 65
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[31,2]] },
    // 66
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[26,2]] },
    // 67
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[72,2]] },
    // 68
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[32,2]] },
    // 69
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[27,2]] },
    // 70
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[73,2]] },
    // 71
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[33,2]] },
    // 72
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[28,2]] },
    // 73
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[74,2]] },
    // 74
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[34,2]] },
    // 75
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[29,2]] },
    // 76
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[75,2]] },
    // 77
    { hint: "The line must go on, and this is its only way out.",
      set: [[76,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
