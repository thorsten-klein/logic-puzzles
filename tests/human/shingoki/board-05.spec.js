// Shingoki, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('shingoki', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoic2hpbmdva2kiLCJkIjp7InIiOjksImMiOjksImsiOiIuLi4uLi5iYi4uYi4uLi4uLi4uLmJiLi4uYndiYi4uLi4uLi4uLi4uLmIuLi4uYi4uLi4uLi5iLi4uLmJiLi4uLi4uLi4uLi4uLi4uLndiLi4iLCJuIjoiMDAwMDAwNjIwMDAwMDAwMDAwMDAyMzAwMDM0NDMwMDAwMDAwMDAwMDAwMDAwMDUwMDAwMDAwNzAwMDAwMzAwMDAwMDAwMDAwMDAwMDAwMzAwIn19',
  steps: [
    // 1
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[23,2]] },
    // 2
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[89,1],[98,1]] },
    // 3
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[22,1]] },
    // 4
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[24,1]] },
    // 5
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[25,2]] },
    // 6
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[48,1]] },
    // 7
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[68,1]] },
    // 8
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[69,1]] },
    // 9
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[140,2]] },
    // 10
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[67,2]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[139,1]] },
    // 12
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[70,2]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[141,1]] },
    // 14
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[78,1]] },
    // 15
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[79,1]] },
    // 16
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[88,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[97,1]] },
    // 18
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[13,2]] },
    // 19
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[5,1]] },
    // 20
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[6,2]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[7,1]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[80,1]] },
    // 23
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[15,2]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[14,1]] },
    // 25
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[87,2]] },
    // 26
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[4,1]] },
    // 27
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[77,2]] },
    // 28
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[3,1]] },
    // 29
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[76,2]] },
    // 30
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 31
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[75,2]] },
    // 32
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[1,1]] },
    // 33
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[74,2]] },
    // 34
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[0,2]] },
    // 35
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[72,2]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[73,1]] },
    // 37
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[31,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[107,1]] },
    // 39
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[39,1]] },
    // 40
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[116,2]] },
    // 41
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[82,2]] },
    // 42
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[91,2]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[100,1]] },
    // 44
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[16,2]] },
    // 45
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[17,2]] },
    // 46
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[8,2]] },
    // 47
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[81,2]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[9,1]] },
    // 49
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[90,2]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[99,1]] },
    // 51
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[32,2]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[108,1]] },
    // 53
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[18,1]] },
    // 54
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[19,2]] },
    // 55
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[33,2]] },
    // 56
    { hint: "The line must go on, and this is its only way out.",
      set: [[109,1]] },
    // 57
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[40,2]] },
    // 58
    { hint: "The line must go on, and this is its only way out.",
      set: [[117,1]] },
    // 59
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[126,2]] },
    // 60
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[118,2]] },
    // 61
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 62
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[42,1]] },
    // 63
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[110,2],[119,2]] },
    // 64
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[43,1]] },
    // 65
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[111,2],[120,2]] },
    // 66
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[44,2]] },
    // 67
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[49,1]] },
    // 68
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[127,2]] },
    // 69
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[50,1]] },
    // 70
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[128,2]] },
    // 71
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[51,1]] },
    // 72
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[129,2]] },
    // 73
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[121,2]] },
    // 74
    { hint: "The line must go on, and this is its only way out.",
      set: [[112,1]] },
    // 75
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[52,2]] },
    // 76
    { hint: "The line must go on, and this is its only way out.",
      set: [[130,1]] },
    // 77
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[59,2],[60,2]] },
    // 78
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[53,1]] },
    // 79
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[54,2]] },
    // 80
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[56,2]] },
    // 81
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[135,2]] },
    // 82
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[64,2]] },
    // 83
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[57,2]] },
    // 84
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[136,2]] },
    // 85
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[65,2]] },
    // 86
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[58,2]] },
    // 87
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[137,2]] },
    // 88
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[138,2]] },
    // 89
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[66,2]] },
    // 90
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[84,2]] },
    // 91
    { hint: "The line must go on, and this is its only way out.",
      set: [[93,1]] },
    // 92
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 93
    { hint: "The line must go on, and this is its only way out.",
      set: [[83,1]] },
    // 94
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[11,2]] },
    // 95
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[92,2]] },
    // 96
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[26,2]] },
    // 97
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[101,2]] },
    // 98
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[34,2]] },
    // 99
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[27,2]] },
    // 100
    { hint: "The line must go on, and this is its only way out.",
      set: [[102,1]] },
    // 101
    { hint: "The line must go on, and this is its only way out.",
      set: [[35,1]] },
    // 102
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[36,2],[103,2]] },
    // 103
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[37,1]] },
    // 104
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[62,2]] },
    // 105
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[61,1]] },
    // 106
    { hint: "The line must go on, and this is its only way out.",
      set: [[131,1]] },
    // 107
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[122,2]] },
    // 108
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[132,2]] },
    // 109
    { hint: "The line must go on, and this is its only way out.",
      set: [[123,1]] },
    // 110
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[38,2]] },
    // 111
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[45,2]] },
    // 112
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[113,2]] },
    // 113
    { hint: "The line must go on, and this is its only way out.",
      set: [[104,1]] },
    // 114
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[46,2]] },
    // 115
    { hint: "The line must go on, and this is its only way out.",
      set: [[114,1]] },
    // 116
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[105,2]] },
    // 117
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[12,2]] },
    // 118
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[85,2]] },
    // 119
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[86,2]] },
    // 120
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[20,2]] },
    // 121
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[94,2]] },
    // 122
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[28,2]] },
    // 123
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[21,2]] },
    // 124
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[95,2]] },
    // 125
    { hint: "The line must go on, and this is its only way out.",
      set: [[96,1]] },
    // 126
    { hint: "The line must go on, and this is its only way out.",
      set: [[29,1]] },
    // 127
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[30,2]] },
    // 128
    { hint: "The line must go on, and this is its only way out.",
      set: [[106,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
