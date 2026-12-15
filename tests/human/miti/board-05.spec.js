// Miti, board 05 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('miti', 5, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibWl0aSIsImQiOnsibiI6MTAsImQiOiIwMDAwMTAwMDEwMDAwMDAwMDAwMDAwMTAwMDAwMDAwMDAwMDAwMDAwMDAxMDAwMDAxMDEwMDAwMDEwMDAwMDAwMDAwMDAwMTAwMDEwMTAwMDAwMDAwMDAwMTAwMDAwMDAwMDAwMDAxMDAwMDAwMDAwMDAwMDEwMDAwIn19',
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
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[1,1]] },
    // 6
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[91,2]] },
    // 7
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[2,1]] },
    // 8
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[92,2]] },
    // 9
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[3,2]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[93,1]] },
    // 11
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[4,1],[94,1]] },
    // 12
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[5,1]] },
    // 13
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[95,2]] },
    // 14
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[6,1]] },
    // 15
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[96,2]] },
    // 16
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[7,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[97,1]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[98,1]] },
    // 19
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[10,1]] },
    // 20
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[14,1]] },
    // 21
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[100,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[9,1]] },
    // 23
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[101,2]] },
    // 24
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[18,1],[110,1]] },
    // 25
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[109,1]] },
    // 26
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[17,2]] },
    // 27
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[119,1]] },
    // 28
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[26,2]] },
    // 29
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[108,1]] },
    // 30
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[16,2]] },
    // 31
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[35,2],[118,2]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[25,1]] },
    // 33
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[34,1],[128,1]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[129,1]] },
    // 35
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[120,1]] },
    // 36
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[27,2]] },
    // 37
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[130,1]] },
    // 38
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[36,2]] },
    // 39
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[121,1]] },
    // 40
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[45,2],[131,2]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[140,1]] },
    // 43
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[46,1],[141,1]] },
    // 44
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[139,1]] },
    // 45
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[44,2]] },
    // 46
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[149,2]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 48
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[62,1],[159,1]] },
    // 49
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[150,1]] },
    // 50
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[54,2]] },
    // 51
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[160,2]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[63,1]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 54
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[169,1]] },
    // 55
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[71,2]] },
    // 56
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[80,2]] },
    // 57
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[168,1]] },
    // 58
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[82,1]] },
    // 59
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[171,2]] },
    // 60
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[83,1]] },
    // 61
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[172,2]] },
    // 62
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[73,1]] },
    // 63
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[161,2]] },
    // 64
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[74,2],[173,2]] },
    // 65
    { hint: "The line must go on, and this is its only way out.",
      set: [[162,1]] },
    // 66
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[75,1],[163,1]] },
    // 67
    { hint: "The line must go on, and this is its only way out.",
      set: [[84,1]] },
    // 68
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[85,1]] },
    // 69
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[174,2]] },
    // 70
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[86,2]] },
    // 71
    { hint: "The line must go on, and this is its only way out.",
      set: [[175,1]] },
    // 72
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[87,1],[176,1]] },
    // 73
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[88,1]] },
    // 74
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[177,2]] },
    // 75
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[178,2]] },
    // 76
    { hint: "The line must go on, and this is its only way out.",
      set: [[79,1]] },
    // 77
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[11,2]] },
    // 78
    { hint: "The line must go on, and this is its only way out.",
      set: [[102,1]] },
    // 79
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[12,2]] },
    // 80
    { hint: "The line must go on, and this is its only way out.",
      set: [[103,1]] },
    // 81
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[20,2]] },
    // 82
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[13,2]] },
    // 83
    { hint: "The line must go on, and this is its only way out.",
      set: [[104,1]] },
    // 84
    { hint: "The line must go on, and this is its only way out.",
      set: [[105,1]] },
    // 85
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[21,2]] },
    // 86
    { hint: "The line must go on, and this is its only way out.",
      set: [[113,1]] },
    // 87
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[19,1]] },
    // 88
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[111,2]] },
    // 89
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[112,2]] },
    // 90
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 91
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[29,1]] },
    // 92
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[122,2]] },
    // 93
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[30,2],[123,2]] },
    // 94
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[114,1]] },
    // 95
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[22,2]] },
    // 96
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[38,1]] },
    // 97
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[132,2]] },
    // 98
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[23,2]] },
    // 99
    { hint: "The line must go on, and this is its only way out.",
      set: [[115,1]] },
    // 100
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[32,2]] },
    // 101
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[116,1]] },
    // 102
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 103
    { hint: "The line must go on, and this is its only way out.",
      set: [[106,1]] },
    // 104
    { hint: "The line must go on, and this is its only way out.",
      set: [[107,1]] },
    // 105
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[24,2]] },
    // 106
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[117,2]] },
    // 107
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[33,1]] },
    // 108
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[126,2]] },
    // 109
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[127,2]] },
    // 110
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[42,1]] },
    // 111
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[43,1]] },
    // 112
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[137,2]] },
    // 113
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[138,2]] },
    // 114
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[52,1]] },
    // 115
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[148,2]] },
    // 116
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[61,2],[147,2]] },
    // 117
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
    // 118
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[60,1],[157,1]] },
    // 119
    { hint: "The line must go on, and this is its only way out.",
      set: [[158,1]] },
    // 120
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[70,2]] },
    // 121
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[78,2]] },
    // 122
    { hint: "The line must go on, and this is its only way out.",
      set: [[167,1]] },
    // 123
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[69,2]] },
    // 124
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[166,1]] },
    // 125
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[77,2]] },
    // 126
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[156,2]] },
    // 127
    { hint: "The line must go on, and this is its only way out.",
      set: [[68,1]] },
    // 128
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[31,1]] },
    // 129
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[124,2]] },
    // 130
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[125,2]] },
    // 131
    { hint: "Three walls meet at this dot, so the road must cross the open borders here.",
      set: [[39,1]] },
    // 132
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[133,2]] },
    // 133
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[40,1]] },
    // 134
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[134,2]] },
    // 135
    { hint: "Three walls meet at this dot, so the road must cross the open borders here.",
      set: [[41,1]] },
    // 136
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[135,2]] },
    // 137
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[136,2]] },
    // 138
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[47,1]] },
    // 139
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[142,2]] },
    // 140
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[48,1]] },
    // 141
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[143,2]] },
    // 142
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[49,1]] },
    // 143
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[144,2]] },
    // 144
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[50,1]] },
    // 145
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[145,2]] },
    // 146
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[146,2]] },
    // 147
    { hint: "The line must go on, and this is its only way out.",
      set: [[59,1]] },
    // 148
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[56,1]] },
    // 149
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[57,2]] },
    // 150
    { hint: "The line must go on, and this is its only way out.",
      set: [[153,1]] },
    // 151
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[58,1],[154,1]] },
    // 152
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[155,2]] },
    // 153
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[65,2],[66,2]] },
    // 154
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[67,2]] },
    // 155
    { hint: "The line must go on, and this is its only way out.",
      set: [[164,1]] },
    // 156
    { hint: "The line must go on, and this is its only way out.",
      set: [[165,1]] },
    // 157
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[76,2]] },
    // 158
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[151,2]] },
    // 159
    { hint: "The line must go on, and this is its only way out.",
      set: [[55,1]] },
    // 160
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[152,2]] },
    // 161
    { hint: "The line must go on, and this is its only way out.",
      set: [[64,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
