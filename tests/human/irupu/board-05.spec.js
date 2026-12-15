// Irupu, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('irupu', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiaXJ1cHUiLCJkIjp7Im4iOjgsIm0iOiIwMTEwMDAxMDAwMDAwMDAwMDAwMDAwMDEwMDAxMTAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[1,1]] },
    // 2
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[2,1]] },
    // 3
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[58,2]] },
    // 4
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[3,1]] },
    // 5
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[59,2]] },
    // 6
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[4,1]] },
    // 7
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[60,2]] },
    // 8
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[5,1]] },
    // 9
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[61,2]] },
    // 10
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[6,1]] },
    // 11
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[62,2]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[63,1]] },
    // 13
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[0,2]] },
    // 14
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[56,2]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[57,1]] },
    // 16
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[22,1]] },
    // 17
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[23,1]] },
    // 18
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[74,2],[82,2]] },
    // 19
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[24,1]] },
    // 20
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[75,2],[83,2]] },
    // 21
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[25,1]] },
    // 22
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[76,2],[84,2]] },
    // 23
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[26,1]] },
    // 24
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[77,2],[85,2]] },
    // 25
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[13,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[71,1]] },
    // 27
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[12,2]] },
    // 28
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[70,2]] },
    // 29
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[11,2]] },
    // 30
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[69,2]] },
    // 31
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 32
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[68,2]] },
    // 33
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 34
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[67,2]] },
    // 35
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[16,2]] },
    // 36
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[17,2]] },
    // 37
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[18,2]] },
    // 38
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[19,2]] },
    // 39
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[8,2]] },
    // 40
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[66,2]] },
    // 41
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[15,2]] },
    // 42
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[49,2]] },
    // 43
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[104,2]] },
    // 44
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[42,2]] },
    // 45
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[96,2]] },
    // 46
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[35,2]] },
    // 47
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[88,2]] },
    // 48
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[28,2]] },
    // 49
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[80,2]] },
    // 50
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[50,2]] },
    // 51
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[105,2]] },
    // 52
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[43,2]] },
    // 53
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[97,2]] },
    // 54
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[36,2]] },
    // 55
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[89,2]] },
    // 56
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[51,2]] },
    // 57
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[106,2]] },
    // 58
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[44,2]] },
    // 59
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[98,2]] },
    // 60
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[37,2]] },
    // 61
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[90,2]] },
    // 62
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[29,2]] },
    // 63
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[81,2]] },
    // 64
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[30,2]] },
    // 65
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[31,2]] },
    // 66
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[91,2]] },
    // 67
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[32,2]] },
    // 68
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[92,2]] },
    // 69
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[33,2]] },
    // 70
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[93,2]] },
    // 71
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[38,2]] },
    // 72
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[99,2]] },
    // 73
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[39,2]] },
    // 74
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[100,2]] },
    // 75
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[40,2]] },
    // 76
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[101,2]] },
    // 77
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[45,2]] },
    // 78
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[107,2]] },
    // 79
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[52,2]] },
    // 80
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[46,2]] },
    // 81
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[108,2]] },
    // 82
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[53,2]] },
    // 83
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[47,2]] },
    // 84
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[109,2]] },
    // 85
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[54,2]] },
    // 86
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[55,2]] },
    // 87
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[110,2]] },
    // 88
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[111,2]] },
    // 89
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[48,2]] },
    // 90
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[102,2]] },
    // 91
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[103,2]] },
    // 92
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[41,2]] },
    // 93
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[94,2]] },
    // 94
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[95,2]] },
    // 95
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[34,2]] },
    // 96
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[86,2]] },
    // 97
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[87,2]] },
    // 98
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[27,1]] },
    // 99
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[78,2]] },
    // 100
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[20,2]] },
    // 101
    { hint: "The line must go on, and this is its only way out.",
      set: [[79,1]] },
    // 102
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 103
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[64,2]] },
    // 104
    { hint: "The line must go on, and this is its only way out.",
      set: [[65,1]] },
    // 105
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[14,2]] },
    // 106
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[72,2]] },
    // 107
    { hint: "The line must go on, and this is its only way out.",
      set: [[73,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
