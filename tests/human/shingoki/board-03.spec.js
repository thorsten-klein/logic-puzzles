// Shingoki, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('shingoki', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoic2hpbmdva2kiLCJkIjp7InIiOjcsImMiOjcsImsiOiIuLi4uLi4uLi4uLmIuLi4uYi4uYi4uYi53Li53LmJiLmIuLmJiLncuLi4uLi5iLi5iIiwibiI6IjAwMDAwMDAwMDAwMjAwMDAwMDAzMDAwMDAwMDAwMDMwMDAwMzAwMDAwMDAwMDMwMDUifX0',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[41,1],[83,1]] },
    // 2
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[23,2]] },
    // 3
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[62,1],[69,1]] },
    // 4
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[30,1]] },
    // 5
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[31,2]] },
    // 6
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[36,2]] },
    // 7
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[77,2]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[70,1]] },
    // 9
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[24,2]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[63,1]] },
    // 11
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[18,1]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[56,2]] },
    // 13
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[19,2]] },
    // 14
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[25,1]] },
    // 15
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[26,2]] },
    // 16
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[80,1]] },
    // 17
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[32,2]] },
    // 18
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[33,2]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[73,1]] },
    // 20
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[27,1]] },
    // 21
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[66,2]] },
    // 22
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[20,1]] },
    // 23
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[21,1]] },
    // 24
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[59,2]] },
    // 25
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[28,2]] },
    // 26
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[58,1]] },
    // 27
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[65,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[79,1]] },
    // 30
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[37,2]] },
    // 31
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[78,2]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[71,1]] },
    // 33
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[64,2]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[57,1]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
    // 36
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[39,2]] },
    // 37
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[29,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[76,1]] },
    // 39
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[35,2]] },
    // 40
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[17,1]] },
    // 41
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[55,2]] },
    // 42
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[16,2]] },
    // 43
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[40,2]] },
    // 44
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[81,2]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[82,1]] },
    // 46
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[22,2]] },
    // 47
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[34,1]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[74,1]] },
    // 49
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[67,2]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[60,1]] },
    // 51
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[75,2]] },
    // 52
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[68,2]] },
    // 53
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[61,2]] },
    // 54
    { hint: "The line must go on, and this is its only way out.",
      set: [[54,1]] },
    // 55
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 56
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[48,2]] },
    // 57
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[11,2]] },
    // 58
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[4,1]] },
    // 59
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 60
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[10,2]] },
    // 61
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[3,2]] },
    // 62
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
    // 63
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[9,1]] },
    // 64
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[53,2]] },
    // 65
    { hint: "The line must go on, and this is its only way out.",
      set: [[15,1]] },
    // 66
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[14,2]] },
    // 67
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 68
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[8,2],[45,2]] },
    // 69
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[2,2]] },
    // 70
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[0,2]] },
    // 71
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[42,2]] },
    // 72
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[1,2]] },
    // 73
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[43,2]] },
    // 74
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[44,2]] },
    // 75
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 76
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[49,2]] },
    // 77
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[12,2]] },
    // 78
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 79
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[50,2]] },
    // 80
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[51,2]] },
    // 81
    { hint: "The line must go on, and this is its only way out.",
      set: [[13,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
