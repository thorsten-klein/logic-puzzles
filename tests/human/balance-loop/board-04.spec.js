// Balance Loop, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('balance-loop', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiYmFsYW5jZS1sb29wIiwiZCI6eyJyIjo3LCJjIjo3LCJrIjoiLi4uLi4uLi4uLi4uLi4uLi4uLi5iLi4uLi4udy4uLi4uLi5iLncuLi53Yi4ud3diLiIsIm4iOiIwMDAwMDAwMDAwMDAwMDAwMDAwMDYwMDAwMDAyMDAwMDAwMDAwMDAwMDA0MDAwMjAwIn19',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[36,1],[77,1]] },
    // 2
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[17,1]] },
    // 3
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[76,1]] },
    // 4
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[23,1]] },
    // 5
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[22,2]] },
    // 6
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[29,1]] },
    // 7
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[69,2]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[62,1]] },
    // 9
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[55,2]] },
    // 10
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[61,2]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[68,1]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[28,2],[75,2]] },
    // 13
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[16,1]] },
    // 14
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[54,2]] },
    // 15
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[15,1]] },
    // 16
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[53,2],[60,2]] },
    // 17
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[14,1]] },
    // 18
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[52,2],[59,2]] },
    // 19
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[13,1]] },
    // 20
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[51,2],[58,2]] },
    // 21
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[12,2]] },
    // 22
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[40,1]] },
    // 23
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[35,1]] },
    // 24
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[83,2]] },
    // 25
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[41,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[82,1]] },
    // 27
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[34,2]] },
    // 28
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[39,1]] },
    // 29
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[81,2]] },
    // 30
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[38,2]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[80,1]] },
    // 32
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[30,2]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[70,1]] },
    // 34
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[24,2]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[63,1]] },
    // 36
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 37
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[48,2]] },
    // 38
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[11,2]] },
    // 39
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[4,2]] },
    // 40
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[47,2]] },
    // 41
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[10,2]] },
    // 42
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[3,2]] },
    // 43
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[46,2]] },
    // 44
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[9,2]] },
    // 45
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[2,2]] },
    // 46
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[45,2]] },
    // 47
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[8,2]] },
    // 48
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[1,2]] },
    // 49
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[44,2]] },
    // 50
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[7,2]] },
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
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[56,2]] },
    // 58
    { hint: "The line must go on, and this is its only way out.",
      set: [[57,1]] },
    // 59
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
    // 60
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[19,2],[64,2]] },
    // 61
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[32,2]] },
    // 62
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[31,1]] },
    // 63
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[25,2]] },
    // 64
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[71,2]] },
    // 65
    { hint: "The line must go on, and this is its only way out.",
      set: [[78,1]] },
    // 66
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[37,2]] },
    // 67
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[79,2]] },
    // 68
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 69
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[20,2]] },
    // 70
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[65,2]] },
    // 71
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 72
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[21,2]] },
    // 73
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[66,2]] },
    // 74
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[67,2]] },
    // 75
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[27,2]] },
    // 76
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
