// Geradeweg, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('geradeweg', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiZ2VyYWRld2VnIiwiZCI6eyJyIjo4LCJjIjo4LCJnIjoiLjEuLi4uLi41LjIyLi4uLi4uLi4xLi4uLi4uLi4uLi4uLi4uLjIyLi4yLi4uLi4xLi4yLjMuLi4uLi4xLi4uLiJ9fQ',
  steps: [
    // 1
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[0,1]] },
    // 2
    { hint: "The line must go on, and this is its only way out.",
      set: [[56,1]] },
    // 3
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[1,2]] },
    // 4
    { hint: "The line must go on, and this is its only way out.",
      set: [[57,1]] },
    // 5
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 6
    { hint: "The line must go on, and this is its only way out.",
      set: [[64,1]] },
    // 7
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[8,1]] },
    // 8
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[65,2]] },
    // 9
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[2,2]] },
    // 10
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[58,2]] },
    // 11
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[9,1]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[66,2]] },
    // 13
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[3,2]] },
    // 14
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[59,2]] },
    // 15
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[67,1]] },
    // 17
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[14,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 19
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[16,2]] },
    // 20
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[17,2]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[75,1]] },
    // 22
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[18,1]] },
    // 23
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[19,2]] },
    // 24
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[21,2]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[80,1]] },
    // 26
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[28,2]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[88,1]] },
    // 28
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[35,1]] },
    // 29
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[96,2]] },
    // 30
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[36,1]] },
    // 31
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[89,2],[97,2]] },
    // 32
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[37,2]] },
    // 33
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[41,1]] },
    // 34
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[40,2]] },
    // 35
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[42,2]] },
    // 36
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[104,2]] },
    // 37
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[49,2]] },
    // 38
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[43,2]] },
    // 39
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[105,2]] },
    // 40
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[50,2]] },
    // 41
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[51,1]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[106,1]] },
    // 43
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[44,2]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[98,1]] },
    // 45
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[90,2]] },
    // 46
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[52,2]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[107,1]] },
    // 48
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[45,1]] },
    // 49
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[99,2]] },
    // 50
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[46,1]] },
    // 51
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[100,2],[108,2]] },
    // 52
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[53,2]] },
    // 53
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[47,1]] },
    // 54
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[101,2],[109,2]] },
    // 55
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[54,2]] },
    // 56
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[48,2]] },
    // 57
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[55,2]] },
    // 58
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[110,2]] },
    // 59
    { hint: "The line must go on, and this is its only way out.",
      set: [[102,1]] },
    // 60
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[94,2]] },
    // 61
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[111,2]] },
    // 62
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[103,2]] },
    // 63
    { hint: "The line must go on, and this is its only way out.",
      set: [[95,1]] },
    // 64
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[33,1]] },
    // 65
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[34,1]] },
    // 66
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[86,2]] },
    // 67
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[87,2]] },
    // 68
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[32,2]] },
    // 69
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[39,2]] },
    // 70
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[93,2]] },
    // 71
    { hint: "The line must go on, and this is its only way out.",
      set: [[85,1]] },
    // 72
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[25,2]] },
    // 73
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[26,2]] },
    // 74
    { hint: "The line must go on, and this is its only way out.",
      set: [[77,1]] },
    // 75
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[69,2]] },
    // 76
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[27,2]] },
    // 77
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[78,2]] },
    // 78
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[79,2]] },
    // 79
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[20,2]] },
    // 80
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[70,2]] },
    // 81
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[71,2]] },
    // 82
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 83
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[63,2]] },
    // 84
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[13,2]] },
    // 85
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 86
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[62,2]] },
    // 87
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[12,2]] },
    // 88
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[4,2]] },
    // 89
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[60,2]] },
    // 90
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[61,2]] },
    // 91
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[11,2]] },
    // 92
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[68,2]] },
    // 93
    { hint: "The line must go on, and this is its only way out.",
      set: [[76,1]] },
    // 94
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 95
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[73,2]] },
    // 96
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[74,2]] },
    // 97
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[22,2]] },
    // 98
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[81,2]] },
    // 99
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[29,2]] },
    // 100
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[23,2]] },
    // 101
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[82,2]] },
    // 102
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[30,2]] },
    // 103
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[24,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
