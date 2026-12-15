// Irupu, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('irupu', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiaXJ1cHUiLCJkIjp7Im4iOjcsIm0iOiIwMDAxMDAxMDAwMDAwMDAwMDAwMDAwMDAwMDAxMDAwMTAwMDAwMDAwMDEwMDAxMDAwIn19',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[5,1],[48,1]] },
    // 2
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[3,1]] },
    // 3
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[4,1]] },
    // 4
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[46,2]] },
    // 5
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[47,2]] },
    // 6
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[39,1]] },
    // 7
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[40,1]] },
    // 8
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[81,2]] },
    // 9
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[41,1]] },
    // 10
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[82,2]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[83,1]] },
    // 12
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[45,1]] },
    // 13
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[2,2]] },
    // 14
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[52,1]] },
    // 15
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[8,2],[9,2]] },
    // 16
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[55,1]] },
    // 17
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[11,2]] },
    // 18
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[59,1]] },
    // 19
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[14,2],[15,2]] },
    // 20
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 21
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[53,2]] },
    // 22
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[54,2]] },
    // 23
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[62,1]] },
    // 24
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[17,2]] },
    // 25
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[16,2]] },
    // 26
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[60,2]] },
    // 27
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[61,2]] },
    // 28
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[66,1]] },
    // 29
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[20,2],[21,2]] },
    // 30
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[0,2]] },
    // 31
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[42,2]] },
    // 32
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[1,2]] },
    // 33
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[43,2]] },
    // 34
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[44,2]] },
    // 35
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 36
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[49,2]] },
    // 37
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 38
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[50,2]] },
    // 39
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[51,2]] },
    // 40
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[12,2]] },
    // 41
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[56,2]] },
    // 42
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[13,2]] },
    // 43
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[57,2]] },
    // 44
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[58,2]] },
    // 45
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[18,2]] },
    // 46
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[63,2]] },
    // 47
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[19,2]] },
    // 48
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[64,2]] },
    // 49
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[65,2]] },
    // 50
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[22,2]] },
    // 51
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[67,2]] },
    // 52
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[24,2]] },
    // 53
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[70,2]] },
    // 54
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[25,2]] },
    // 55
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[71,2]] },
    // 56
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[26,2]] },
    // 57
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[72,2]] },
    // 58
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[27,2]] },
    // 59
    { hint: "The line must go on, and this is its only way out.",
      set: [[73,1]] },
    // 60
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[23,2]] },
    // 61
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[68,2]] },
    // 62
    { hint: "The line must go on, and this is its only way out.",
      set: [[69,1]] },
    // 63
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[28,2]] },
    // 64
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[74,2]] },
    // 65
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[29,2]] },
    // 66
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[75,2]] },
    // 67
    { hint: "The line must go on, and this is its only way out.",
      set: [[76,1]] },
    // 68
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[35,2]] },
    // 69
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[34,2]] },
    // 70
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[33,2]] },
    // 71
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[30,2]] },
    // 72
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[77,2]] },
    // 73
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[36,2]] },
    // 74
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[31,2]] },
    // 75
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[78,2]] },
    // 76
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[37,2]] },
    // 77
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[32,2]] },
    // 78
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[79,2]] },
    // 79
    { hint: "The line must go on, and this is its only way out.",
      set: [[80,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
