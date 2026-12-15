// Shingoki, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('shingoki', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoic2hpbmdva2kiLCJkIjp7InIiOjgsImMiOjgsImsiOiIuLi4uLi4uLi4uLi4uLi4uLncuLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLmIuLi4uYmJiLmIuLncuLmIuIiwibiI6IjAwMDAwMDAwMDAwMDAwMDAwNDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMjAwMDA1MzAwYjAwNjAwMDAifX0',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[49,1],[104,1]] },
    // 2
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[41,1]] },
    // 3
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[40,2]] },
    // 4
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[51,1]] },
    // 5
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[52,1]] },
    // 6
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[107,2]] },
    // 7
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[54,1]] },
    // 8
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[55,2]] },
    // 9
    { hint: "The line must go on, and this is its only way out.",
      set: [[110,1]] },
    // 10
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[111,2]] },
    // 11
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[47,2]] },
    // 12
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[46,1]] },
    // 13
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[45,2]] },
    // 14
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[48,1]] },
    // 15
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[102,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[94,1]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[103,1]] },
    // 18
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[95,2]] },
    // 19
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[53,1]] },
    // 20
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[108,2]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[100,1]] },
    // 22
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[109,2]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[101,1]] },
    // 24
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[39,2]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[93,1]] },
    // 26
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[32,2]] },
    // 27
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[33,1]] },
    // 28
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[85,2]] },
    // 29
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[34,2],[86,2]] },
    // 30
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[87,2]] },
    // 31
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[38,2]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[92,1]] },
    // 33
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[31,2]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[84,1]] },
    // 35
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[24,2]] },
    // 36
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[25,2]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[76,1]] },
    // 38
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[42,2]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[96,1]] },
    // 40
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[50,1]] },
    // 41
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[105,2]] },
    // 42
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[106,2]] },
    // 43
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[35,2]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[88,1]] },
    // 45
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[28,2]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[80,1]] },
    // 47
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[21,2]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 49
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[14,1]] },
    // 50
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[64,2]] },
    // 51
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[15,1]] },
    // 52
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[65,2],[73,2]] },
    // 53
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[16,1]] },
    // 54
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[66,2],[74,2]] },
    // 55
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[0,2]] },
    // 56
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[56,2]] },
    // 57
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[7,2]] },
    // 58
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[1,2]] },
    // 59
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[57,2]] },
    // 60
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[8,2]] },
    // 61
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[2,2]] },
    // 62
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[58,2]] },
    // 63
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[9,2]] },
    // 64
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[3,2]] },
    // 65
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[59,2]] },
    // 66
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[4,2]] },
    // 67
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[60,2]] },
    // 68
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 69
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[61,2]] },
    // 70
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 71
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[62,2]] },
    // 72
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[63,2]] },
    // 73
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 74
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[67,2]] },
    // 75
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[11,2]] },
    // 76
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[68,2]] },
    // 77
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[12,2]] },
    // 78
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[69,2]] },
    // 79
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[13,2]] },
    // 80
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[70,2]] },
    // 81
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[71,2]] },
    // 82
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[17,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
