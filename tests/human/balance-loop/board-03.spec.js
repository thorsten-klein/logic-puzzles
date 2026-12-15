// Balance Loop, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('balance-loop', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiYmFsYW5jZS1sb29wIiwiZCI6eyJyIjo3LCJjIjo3LCJrIjoiYndiLi4uLmIuLncuLi4uLi5iLi5iLndiLi53LmJ3Yi4uLmIuLi53Yi4uLi5idy4uLiIsIm4iOiI2MDAwMDAwNDAwMDAwMDAwMDQwMDAwMDAwMDAwNTAwMDAwMzAwMDAwMDAwMDAyMDAwIn19',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[0,1],[42,1]] },
    // 2
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[44,1]] },
    // 3
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 4
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 5
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[12,2]] },
    // 6
    { hint: "The line must go on, and this is its only way out.",
      set: [[56,1]] },
    // 7
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[18,2]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[63,1]] },
    // 9
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[24,1]] },
    // 10
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[70,2]] },
    // 11
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[1,1]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[43,2]] },
    // 13
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[2,2]] },
    // 14
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[19,1]] },
    // 15
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[25,2]] },
    // 16
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[72,1]] },
    // 17
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[31,2]] },
    // 18
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[32,2]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[79,1]] },
    // 20
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[33,1]] },
    // 21
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[30,2]] },
    // 22
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[77,2]] },
    // 23
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[36,2]] },
    // 24
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[37,2]] },
    // 25
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[78,2]] },
    // 26
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[71,2]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[64,1]] },
    // 28
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[57,2]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
    // 30
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[20,2]] },
    // 31
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[26,2]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[65,1]] },
    // 33
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[58,2]] },
    // 34
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[51,2]] },
    // 35
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[81,2]] },
    // 36
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[39,2]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[80,1]] },
    // 38
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[73,2]] },
    // 39
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[40,2]] },
    // 40
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[34,2]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[74,1]] },
    // 42
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[27,2]] },
    // 43
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[66,2]] },
    // 44
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[28,2]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[67,1]] },
    // 46
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[41,2]] },
    // 47
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[82,2]] },
    // 48
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[83,2]] },
    // 49
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[69,1]] },
    // 50
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[17,1]] },
    // 51
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[29,1]] },
    // 52
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[76,2]] },
    // 53
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[35,2]] },
    // 54
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[75,2]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[68,1]] },
    // 56
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[23,2]] },
    // 57
    { hint: "The line must go on, and this is its only way out.",
      set: [[62,1]] },
    // 58
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[55,2]] },
    // 59
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[61,2]] },
    // 60
    { hint: "The line must go on, and this is its only way out.",
      set: [[22,1]] },
    // 61
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[21,2],[60,2]] },
    // 62
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[59,2]] },
    // 63
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[52,1]] },
    // 64
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[3,2]] },
    // 65
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[45,2]] },
    // 66
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 67
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[50,2]] },
    // 68
    { hint: "The line must go on, and this is its only way out.",
      set: [[8,1]] },
    // 69
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[9,2]] },
    // 70
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[13,2]] },
    // 71
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[14,2]] },
    // 72
    { hint: "The line must go on, and this is its only way out.",
      set: [[15,1]] },
    // 73
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[4,2]] },
    // 74
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[46,2]] },
    // 75
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 76
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[47,2]] },
    // 77
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[48,2]] },
    // 78
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[11,2]] },
    // 79
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 80
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[53,2]] },
    // 81
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[54,2]] },
    // 82
    { hint: "The line must go on, and this is its only way out.",
      set: [[16,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
