// Miti, board 04 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('miti', 4, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibWl0aSIsImQiOnsibiI6MTAsImQiOiIwMDAwMDAwMDEwMDAwMDEwMDAwMDAwMTAwMDAwMDAwMDAwMDAwMDAwMTAwMDAwMDAxMDAwMDAwMDEwMDAwMDAwMTAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAxMDAwMDAwMDAwMDAwMDEwMTAwIn19',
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
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[3,1]] },
    // 10
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[93,2]] },
    // 11
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[4,1]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[94,2]] },
    // 13
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[5,1]] },
    // 14
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[95,2]] },
    // 15
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[6,1]] },
    // 16
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[96,2]] },
    // 17
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[7,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[97,1]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[98,1]] },
    // 20
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[10,1]] },
    // 21
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[11,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[102,1]] },
    // 23
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[12,1],[103,1]] },
    // 24
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[13,1]] },
    // 25
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[104,2]] },
    // 26
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[14,1]] },
    // 27
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[105,2]] },
    // 28
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[100,2]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[9,1]] },
    // 30
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[101,2]] },
    // 31
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[18,1],[110,1]] },
    // 32
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[22,1]] },
    // 33
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[109,1]] },
    // 34
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[17,2]] },
    // 35
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[119,1]] },
    // 36
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[26,2]] },
    // 37
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[108,1]] },
    // 38
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[16,2]] },
    // 39
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[120,1]] },
    // 40
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[27,2]] },
    // 41
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[129,1]] },
    // 42
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[35,2]] },
    // 43
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[118,1]] },
    // 44
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[25,2]] },
    // 45
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[107,1]] },
    // 46
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[15,2]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[106,1]] },
    // 48
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[130,1]] },
    // 49
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[36,2]] },
    // 50
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[121,1]] },
    // 51
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[45,2],[131,2]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[140,1]] },
    // 54
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[46,1],[141,1]] },
    // 55
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[139,1]] },
    // 56
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[44,2]] },
    // 57
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[128,1]] },
    // 58
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[34,2]] },
    // 59
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[117,1]] },
    // 60
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[24,2]] },
    // 61
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[33,2],[116,2]] },
    // 62
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 63
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[115,2]] },
    // 64
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[32,1],[126,1]] },
    // 65
    { hint: "The line must go on, and this is its only way out.",
      set: [[127,1]] },
    // 66
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[53,2],[138,2]] },
    // 67
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 68
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[42,2],[137,2]] },
    // 69
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[52,1],[148,1]] },
    // 70
    { hint: "The line must go on, and this is its only way out.",
      set: [[149,1]] },
    // 71
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[51,1],[136,1]] },
    // 72
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[41,2]] },
    // 73
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[50,2],[146,2]] },
    // 74
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[147,2]] },
    // 75
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[135,1]] },
    // 76
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[59,1],[145,1]] },
    // 77
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[49,2]] },
    // 78
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[58,2],[155,2]] },
    // 79
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[144,1]] },
    // 80
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[60,1]] },
    // 81
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[156,2]] },
    // 82
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[150,1]] },
    // 83
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[54,2]] },
    // 84
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[67,1],[154,1]] },
    // 85
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[57,2]] },
    // 86
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[66,2],[164,2]] },
    // 87
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[153,1]] },
    // 88
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[68,1]] },
    // 89
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[165,2]] },
    // 90
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[159,1]] },
    // 91
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[62,2]] },
    // 92
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[160,1]] },
    // 93
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[63,2]] },
    // 94
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[72,2]] },
    // 95
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[151,1]] },
    // 96
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[55,2]] },
    // 97
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[161,1]] },
    // 98
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[64,2]] },
    // 99
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[152,1]] },
    // 100
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[75,1],[163,1]] },
    // 101
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[65,2]] },
    // 102
    { hint: "The line must go on, and this is its only way out.",
      set: [[162,1]] },
    // 103
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[74,2],[173,2]] },
    // 104
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[83,1],[84,1]] },
    // 105
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[76,1]] },
    // 106
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[174,2]] },
    // 107
    { hint: "The line must go on, and this is its only way out.",
      set: [[85,1]] },
    // 108
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[169,1]] },
    // 109
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[71,2]] },
    // 110
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[80,2]] },
    // 111
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[158,1]] },
    // 112
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[61,2]] },
    // 113
    { hint: "The line must go on, and this is its only way out.",
      set: [[157,1]] },
    // 114
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[168,1]] },
    // 115
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[70,2]] },
    // 116
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[172,2]] },
    // 117
    { hint: "The line must go on, and this is its only way out.",
      set: [[73,1]] },
    // 118
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[171,2]] },
    // 119
    { hint: "The line must go on, and this is its only way out.",
      set: [[82,1]] },
    // 120
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[86,2]] },
    // 121
    { hint: "The line must go on, and this is its only way out.",
      set: [[175,1]] },
    // 122
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[77,2]] },
    // 123
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[87,1],[176,1]] },
    // 124
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[166,1]] },
    // 125
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[69,2]] },
    // 126
    { hint: "The line must go on, and this is its only way out.",
      set: [[167,1]] },
    // 127
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[78,2]] },
    // 128
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[88,2]] },
    // 129
    { hint: "The line must go on, and this is its only way out.",
      set: [[177,1]] },
    // 130
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[79,2]] },
    // 131
    { hint: "The line must go on, and this is its only way out.",
      set: [[178,1]] },
    // 132
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[21,2]] },
    // 133
    { hint: "The line must go on, and this is its only way out.",
      set: [[114,1]] },
    // 134
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[142,2]] },
    // 135
    { hint: "The line must go on, and this is its only way out.",
      set: [[56,1]] },
    // 136
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[143,2]] },
    // 137
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[47,1]] },
    // 138
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[132,2]] },
    // 139
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[48,1]] },
    // 140
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[133,2]] },
    // 141
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[134,2]] },
    // 142
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[38,1]] },
    // 143
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[122,2]] },
    // 144
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[39,1]] },
    // 145
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[123,2]] },
    // 146
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[29,1]] },
    // 147
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[30,2],[124,2]] },
    // 148
    { hint: "The line must go on, and this is its only way out.",
      set: [[113,1]] },
    // 149
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[20,2]] },
    // 150
    { hint: "The line must go on, and this is its only way out.",
      set: [[31,1]] },
    // 151
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[125,2]] },
    // 152
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 153
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[111,2]] },
    // 154
    { hint: "The line must go on, and this is its only way out.",
      set: [[19,1]] },
    // 155
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[112,2]] },
    // 156
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
