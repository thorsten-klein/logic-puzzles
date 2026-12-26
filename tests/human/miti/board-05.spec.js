// Miti, board 05 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('miti', 5, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibWl0aSIsImQiOnsibiI6MTAsImQiOiIwMDEwMDAwMDAwMDAwMDAwMTAwMDAwMDAwMDAwMDAwMDAwMTAwMDAwMDAxMDAwMDAxMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMTAwMDEwMDAwMDAwMTAwMDAwMDAwMDEwMDAwMDEwMDAwMDAwMDAwMDAwMDAwIn19',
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
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[1,2]] },
    // 6
    { hint: "The line must go on, and this is its only way out.",
      set: [[91,1]] },
    // 7
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[2,1],[92,1]] },
    // 8
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[3,1]] },
    // 9
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[93,2]] },
    // 10
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[4,1]] },
    // 11
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[94,2]] },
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
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[7,1]] },
    // 17
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[97,2]] },
    // 18
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[98,2]] },
    // 19
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[12,1]] },
    // 20
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[13,2]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[104,1]] },
    // 22
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[14,1],[105,1]] },
    // 23
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[15,1]] },
    // 24
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[106,2]] },
    // 25
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[16,1]] },
    // 26
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[107,2]] },
    // 27
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[100,1]] },
    // 28
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[9,2]] },
    // 29
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[24,1]] },
    // 30
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[109,1]] },
    // 31
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[17,2]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[108,1]] },
    // 33
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[110,1]] },
    // 34
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[18,2]] },
    // 35
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[101,1]] },
    // 36
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[10,2]] },
    // 37
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[27,2],[111,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[19,1]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[120,1]] },
    // 40
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[28,1],[121,1]] },
    // 41
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[119,1]] },
    // 42
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[26,2]] },
    // 43
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[35,2],[118,2]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[25,1]] },
    // 45
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[117,2]] },
    // 46
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[34,1],[128,1]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[129,1]] },
    // 48
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[130,1]] },
    // 49
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[36,2]] },
    // 50
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[139,1]] },
    // 51
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[44,2]] },
    // 52
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[140,1]] },
    // 53
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[45,2]] },
    // 54
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[131,1]] },
    // 55
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[37,2]] },
    // 56
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[149,2]] },
    // 57
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 58
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[62,1],[159,1]] },
    // 59
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[150,1]] },
    // 60
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[54,2]] },
    // 61
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[141,1]] },
    // 62
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[46,2]] },
    // 63
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[132,1]] },
    // 64
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[160,2]] },
    // 65
    { hint: "The line must go on, and this is its only way out.",
      set: [[63,1]] },
    // 66
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 67
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[169,2]] },
    // 68
    { hint: "The line must go on, and this is its only way out.",
      set: [[71,1]] },
    // 69
    { hint: "The line must go on, and this is its only way out.",
      set: [[80,1]] },
    // 70
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[82,1]] },
    // 71
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[171,2]] },
    // 72
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[83,1]] },
    // 73
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[172,2]] },
    // 74
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[73,1]] },
    // 75
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[161,2]] },
    // 76
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[84,1]] },
    // 77
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[173,2]] },
    // 78
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[74,1]] },
    // 79
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[162,2]] },
    // 80
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[64,1]] },
    // 81
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[151,2]] },
    // 82
    { hint: "The line must go on, and this is its only way out.",
      set: [[55,1]] },
    // 83
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[85,1]] },
    // 84
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[174,2]] },
    // 85
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[75,1]] },
    // 86
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[163,2]] },
    // 87
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[65,1]] },
    // 88
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[152,2]] },
    // 89
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[56,2],[153,2]] },
    // 90
    { hint: "The line must go on, and this is its only way out.",
      set: [[142,1]] },
    // 91
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[47,2]] },
    // 92
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[57,1],[143,1]] },
    // 93
    { hint: "The line must go on, and this is its only way out.",
      set: [[66,1]] },
    // 94
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[76,2],[175,2]] },
    // 95
    { hint: "The line must go on, and this is its only way out.",
      set: [[164,1]] },
    // 96
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[67,2],[154,2]] },
    // 97
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[77,1],[165,1]] },
    // 98
    { hint: "The line must go on, and this is its only way out.",
      set: [[86,1]] },
    // 99
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[58,1],[155,1]] },
    // 100
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[144,2]] },
    // 101
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[59,2],[145,2]] },
    // 102
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[68,2]] },
    // 103
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[49,1]] },
    // 104
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[50,1],[146,1]] },
    // 105
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[135,2]] },
    // 106
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[51,2],[136,2]] },
    // 107
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[41,1]] },
    // 108
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[42,1],[137,1]] },
    // 109
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[126,2]] },
    // 110
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[43,2],[127,2]] },
    // 111
    { hint: "The line must go on, and this is its only way out.",
      set: [[33,1]] },
    // 112
    { hint: "The line must go on, and this is its only way out.",
      set: [[138,1]] },
    // 113
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[52,2],[148,2]] },
    // 114
    { hint: "The line must go on, and this is its only way out.",
      set: [[147,1]] },
    // 115
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[61,1]] },
    // 116
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[60,2],[157,2]] },
    // 117
    { hint: "The line must go on, and this is its only way out.",
      set: [[156,1]] },
    // 118
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[158,2]] },
    // 119
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[69,1]] },
    // 120
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[166,2]] },
    // 121
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[70,1]] },
    // 122
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[167,2]] },
    // 123
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[168,2]] },
    // 124
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[78,1]] },
    // 125
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[176,2]] },
    // 126
    { hint: "The line must go on, and this is its only way out.",
      set: [[87,1]] },
    // 127
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[79,1]] },
    // 128
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[177,2]] },
    // 129
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[178,2]] },
    // 130
    { hint: "The line must go on, and this is its only way out.",
      set: [[88,1]] },
    // 131
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[23,2]] },
    // 132
    { hint: "The line must go on, and this is its only way out.",
      set: [[116,1]] },
    // 133
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[32,2]] },
    // 134
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[115,1]] },
    // 135
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[22,2]] },
    // 136
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[125,1]] },
    // 137
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2]] },
    // 138
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[40,2]] },
    // 139
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[114,1]] },
    // 140
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[21,2]] },
    // 141
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[124,1]] },
    // 142
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[30,2]] },
    // 143
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[113,1]] },
    // 144
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[39,2],[123,2]] },
    // 145
    { hint: "The line must go on, and this is its only way out.",
      set: [[29,1]] },
    // 146
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[112,2],[122,2]] },
    // 147
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
    // 148
    { hint: "The line must go on, and this is its only way out.",
      set: [[133,1]] },
    // 149
    { hint: "The line must go on, and this is its only way out.",
      set: [[134,1]] },
    // 150
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[48,2]] },
    // 151
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[11,2]] },
    // 152
    { hint: "The line must go on, and this is its only way out.",
      set: [[102,1]] },
    // 153
    { hint: "The line must go on, and this is its only way out.",
      set: [[103,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
