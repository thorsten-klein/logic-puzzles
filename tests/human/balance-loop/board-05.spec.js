// Balance Loop, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('balance-loop', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiYmFsYW5jZS1sb29wIiwiZCI6eyJyIjo4LCJjIjo4LCJrIjoiLi4uLi4uLi4uLi5id3cuLi5idy4uLi4uLmIuYndiLi4uYi5iYi4ud3d3Li4uLi4udy4uLi4uLmIuLi4uYmJ3YiIsIm4iOiIwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMzAzMDAwMDAwMDM0MDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0MDA0In19',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[55,1],[111,1]] },
    // 2
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[109,1]] },
    // 3
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[48,2]] },
    // 4
    { hint: "The line must go on, and this is its only way out.",
      set: [[103,1]] },
    // 5
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[34,1]] },
    // 6
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[41,2]] },
    // 7
    { hint: "The line must go on, and this is its only way out.",
      set: [[95,1]] },
    // 8
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[87,2]] },
    // 9
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[33,1]] },
    // 10
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[86,2],[94,2]] },
    // 11
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[32,1]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[85,2],[93,2]] },
    // 13
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[31,2]] },
    // 14
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[53,1]] },
    // 15
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[54,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[110,1]] },
    // 17
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[40,2]] },
    // 18
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[102,2]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 20
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[46,2],[101,2]] },
    // 21
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[39,2]] },
    // 22
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[52,1]] },
    // 23
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[108,2]] },
    // 24
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[51,1]] },
    // 25
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[107,2]] },
    // 26
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[50,1]] },
    // 27
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[106,2]] },
    // 28
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[42,1]] },
    // 29
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[35,1]] },
    // 30
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[43,2]] },
    // 31
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[36,2]] },
    // 32
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[49,2]] },
    // 33
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[104,2]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[96,1]] },
    // 35
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[88,2]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[105,1]] },
    // 37
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[97,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[89,1]] },
    // 39
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[28,2]] },
    // 40
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[80,2]] },
    // 41
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[29,1]] },
    // 42
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[81,2]] },
    // 43
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[30,1]] },
    // 44
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[82,2],[90,2]] },
    // 45
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[37,2]] },
    // 46
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[98,2]] },
    // 47
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[44,2]] },
    // 48
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[45,2]] },
    // 49
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[99,2]] },
    // 50
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[100,2]] },
    // 51
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[38,2]] },
    // 52
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[91,2]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[83,1]] },
    // 54
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[92,2]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[84,1]] },
    // 56
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[24,2]] },
    // 57
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[23,1]] },
    // 58
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[75,2]] },
    // 59
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[22,1]] },
    // 60
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[74,2]] },
    // 61
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[21,2]] },
    // 62
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[72,2]] },
    // 63
    { hint: "The line must go on, and this is its only way out.",
      set: [[73,1]] },
    // 64
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[14,2]] },
    // 65
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[64,2]] },
    // 66
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[15,1]] },
    // 67
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[65,2]] },
    // 68
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[16,1]] },
    // 69
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[66,2]] },
    // 70
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[17,2]] },
    // 71
    { hint: "The line must go on, and this is its only way out.",
      set: [[67,1]] },
    // 72
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[25,1]] },
    // 73
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[76,2]] },
    // 74
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[26,2]] },
    // 75
    { hint: "The line must go on, and this is its only way out.",
      set: [[77,1]] },
    // 76
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[18,2]] },
    // 77
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[68,2]] },
    // 78
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[11,1]] },
    // 79
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[12,2]] },
    // 80
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[19,2]] },
    // 81
    { hint: "The line must go on, and this is its only way out.",
      set: [[69,1]] },
    // 82
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[61,2]] },
    // 83
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[0,2]] },
    // 84
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[56,2]] },
    // 85
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[7,2]] },
    // 86
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[1,2]] },
    // 87
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[57,2]] },
    // 88
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[8,2]] },
    // 89
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[2,2]] },
    // 90
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[58,2]] },
    // 91
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[9,2]] },
    // 92
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[3,2]] },
    // 93
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[59,2]] },
    // 94
    { hint: "The line must go on, and this is its only way out.",
      set: [[10,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
