// EntryExit, board 05 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('entryexit', 5, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZW50cnlleGl0IiwiZCI6eyJuIjoxMCwiZyI6IjAzMDMwNDA0MDQwNDA1MDUwNTA1MDMwMzA0MGcwZjA3MDcwNzA2MDUwMzAzMDQwZzBmMDcwODA4MDYwNTAyMGgwZzBnMGYwZjBmMDgwNjA2MDIwaDBpMGkwaTBqMGYwODA4MDkwMTAwMGwwbDBsMGowZTBlMGUwOTAxMDAwYjBjMGswajBqMGswZTA5MDEwMDBiMGMwazBrMGswazBkMDkwMTAwMGIwYzBjMGQwZDBkMGQwOTAxMDAwYjBhMGEwYTBhMGEwYTA5In19',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[0,1],[90,1]] },
    // 2
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[8,1],[99,1]] },
    // 3
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[81,1],[170,1]] },
    // 4
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[89,1],[179,1]] },
    // 5
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 6
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[3,1]] },
    // 7
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[93,2]] },
    // 8
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[4,1]] },
    // 9
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[94,2]] },
    // 10
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[5,1]] },
    // 11
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[95,2]] },
    // 12
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[1,2]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[91,1]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[92,1]] },
    // 15
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[9,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[100,1]] },
    // 17
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[6,1]] },
    // 18
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[96,2]] },
    // 19
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[7,1]] },
    // 20
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[97,2]] },
    // 21
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[98,2]] },
    // 22
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[101,1]] },
    // 24
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[18,2]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[110,1]] },
    // 26
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[11,2]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[102,1]] },
    // 28
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[12,1],[103,1]] },
    // 29
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[13,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[104,1]] },
    // 31
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[14,1],[105,1]] },
    // 32
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[21,2]] },
    // 33
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[15,1]] },
    // 34
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[106,2]] },
    // 35
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[16,1]] },
    // 36
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[107,2]] },
    // 37
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[17,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[108,1]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[109,1]] },
    // 40
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[20,2]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[113,1]] },
    // 42
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[22,2]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[114,1]] },
    // 44
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[30,2]] },
    // 45
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[23,1]] },
    // 46
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[115,2]] },
    // 47
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[24,1]] },
    // 48
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[116,2]] },
    // 49
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[25,2]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[117,1]] },
    // 51
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[26,2]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[118,1]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[119,1]] },
    // 54
    { hint: "This region is already entered and left once. The loop crosses no more of its border.",
      set: [[34,2],[128,2],[129,2]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[35,1]] },
    // 56
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[44,1],[139,1]] },
    // 57
    { hint: "This region is already entered and left once. The loop crosses no more of its border.",
      set: [[33,2],[42,2],[137,2],[138,2]] },
    // 58
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[32,1],[126,1]] },
    // 59
    { hint: "The line must go on, and this is its only way out.",
      set: [[127,1]] },
    // 60
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 61
    { hint: "This region is already entered and left once. The loop crosses no more of its border.",
      set: [[53,2],[62,2],[71,2],[80,2]] },
    // 62
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[52,1],[148,1]] },
    // 63
    { hint: "The line must go on, and this is its only way out.",
      set: [[149,1]] },
    // 64
    { hint: "The line must go on, and this is its only way out.",
      set: [[159,1]] },
    // 65
    { hint: "The line must go on, and this is its only way out.",
      set: [[169,1]] },
    // 66
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[27,2]] },
    // 67
    { hint: "The line must go on, and this is its only way out.",
      set: [[120,1]] },
    // 68
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[29,1]] },
    // 69
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[123,2]] },
    // 70
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[31,1]] },
    // 71
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[124,2]] },
    // 72
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[125,2]] },
    // 73
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[36,2]] },
    // 74
    { hint: "The line must go on, and this is its only way out.",
      set: [[130,1]] },
    // 75
    { hint: "This region is already entered and left once. The loop crosses no more of its border.",
      set: [[45,2],[54,2],[63,2],[72,2]] },
    // 76
    { hint: "The line must go on, and this is its only way out.",
      set: [[140,1]] },
    // 77
    { hint: "The line must go on, and this is its only way out.",
      set: [[150,1]] },
    // 78
    { hint: "The line must go on, and this is its only way out.",
      set: [[160,1]] },
    // 79
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[39,1]] },
    // 80
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[51,1]] },
    // 81
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[147,2]] },
    // 82
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[50,2]] },
    // 83
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[40,1]] },
    // 84
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[134,2]] },
    // 85
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[38,1]] },
    // 86
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[133,2]] },
    // 87
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[41,2]] },
    // 88
    { hint: "The line must go on, and this is its only way out.",
      set: [[135,1]] },
    // 89
    { hint: "The line must go on, and this is its only way out.",
      set: [[136,1]] },
    // 90
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[146,2]] },
    // 91
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[48,1]] },
    // 92
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[49,2]] },
    // 93
    { hint: "The line must go on, and this is its only way out.",
      set: [[144,1]] },
    // 94
    { hint: "The line must go on, and this is its only way out.",
      set: [[145,1]] },
    // 95
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[47,1]] },
    // 96
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[143,2]] },
    // 97
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[55,2]] },
    // 98
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[141,1],[151,1]] },
    // 99
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[56,1]] },
    // 100
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[57,2]] },
    // 101
    { hint: "The line must go on, and this is its only way out.",
      set: [[153,1]] },
    // 102
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[58,2]] },
    // 103
    { hint: "The line must go on, and this is its only way out.",
      set: [[154,1]] },
    // 104
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[59,1]] },
    // 105
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[155,2]] },
    // 106
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[60,1]] },
    // 107
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[156,2]] },
    // 108
    { hint: "This region is already entered and left once. The loop crosses no more of its border.",
      set: [[61,2],[66,2],[70,2],[164,2],[165,2],[166,2],[167,2]] },
    // 109
    { hint: "The line must go on, and this is its only way out.",
      set: [[157,1]] },
    // 110
    { hint: "The line must go on, and this is its only way out.",
      set: [[158,1]] },
    // 111
    { hint: "The line must go on, and this is its only way out.",
      set: [[67,1]] },
    // 112
    { hint: "The line must go on, and this is its only way out.",
      set: [[68,1]] },
    // 113
    { hint: "The line must go on, and this is its only way out.",
      set: [[69,1]] },
    // 114
    { hint: "The line must go on, and this is its only way out.",
      set: [[168,1]] },
    // 115
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[132,2]] },
    // 116
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[19,1]] },
    // 117
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[111,2]] },
    // 118
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[112,2]] },
    // 119
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[28,1],[121,1]] },
    // 120
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[122,2]] },
    // 121
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 122
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[131,2]] },
    // 123
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
    // 124
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[142,2]] },
    // 125
    { hint: "The line must go on, and this is its only way out.",
      set: [[152,1]] },
    // 126
    { hint: "This region is already entered and left once. The loop crosses no more of its border.",
      set: [[64,2],[73,2],[82,2]] },
    // 127
    { hint: "The line must go on, and this is its only way out.",
      set: [[161,1]] },
    // 128
    { hint: "The line must go on, and this is its only way out.",
      set: [[171,1]] },
    // 129
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[83,1],[172,1]] },
    // 130
    { hint: "This region is already entered and left once. The loop crosses no more of its border.",
      set: [[173,2],[174,2],[175,2],[176,2],[177,2],[178,2]] },
    // 131
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[75,1],[76,1]] },
    // 132
    { hint: "The line must go on, and this is its only way out.",
      set: [[77,1]] },
    // 133
    { hint: "The line must go on, and this is its only way out.",
      set: [[78,1]] },
    // 134
    { hint: "The line must go on, and this is its only way out.",
      set: [[79,1]] },
    // 135
    { hint: "The line must go on, and this is its only way out.",
      set: [[84,1]] },
    // 136
    { hint: "The line must go on, and this is its only way out.",
      set: [[85,1]] },
    // 137
    { hint: "The line must go on, and this is its only way out.",
      set: [[86,1]] },
    // 138
    { hint: "The line must go on, and this is its only way out.",
      set: [[87,1]] },
    // 139
    { hint: "The line must go on, and this is its only way out.",
      set: [[88,1]] },
    // 140
    { hint: "This region is already entered and left once. The loop crosses no more of its border.",
      set: [[65,2],[74,2]] },
    // 141
    { hint: "The line must go on, and this is its only way out.",
      set: [[162,1]] },
    // 142
    { hint: "The line must go on, and this is its only way out.",
      set: [[163,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
