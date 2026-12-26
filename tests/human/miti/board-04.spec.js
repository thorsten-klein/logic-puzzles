// Miti, board 04 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('miti', 4, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibWl0aSIsImQiOnsibiI6MTAsImQiOiIwMDAwMDAxMDAwMDAwMDEwMDAwMDAwMTAwMDAwMDAwMDAwMDAwMDAwMDAxMDAwMDAxMDAwMDAwMDAwMDAxMDAwMDAwMDAwMDAwMDAwMDAxMDAwMDAxMDAwMDAwMDAwMTAwMDEwMDAwMDAwMDAwMDAwMTAwMDEwMDAwIn19',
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
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[5,2]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[95,1]] },
    // 15
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[6,1],[96,1]] },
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
      set: [[10,1]] },
    // 20
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[11,2]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[102,1]] },
    // 22
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[12,1],[103,1]] },
    // 23
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[16,1]] },
    // 24
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[100,2]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[9,1]] },
    // 26
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[101,2]] },
    // 27
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[18,1],[110,1]] },
    // 28
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[109,1]] },
    // 29
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[17,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[108,1]] },
    // 31
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[119,1]] },
    // 32
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[26,2]] },
    // 33
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[35,2],[118,2]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[25,1]] },
    // 35
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[34,1],[128,1]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[129,1]] },
    // 37
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[120,1]] },
    // 38
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[27,2]] },
    // 39
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[130,1]] },
    // 40
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[36,2]] },
    // 41
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[121,1]] },
    // 42
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[139,1]] },
    // 43
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[44,2]] },
    // 44
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[140,1]] },
    // 45
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[45,2]] },
    // 46
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[131,1]] },
    // 47
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[37,2]] },
    // 48
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[149,1]] },
    // 49
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[53,2]] },
    // 50
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[138,1]] },
    // 51
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[43,2]] },
    // 52
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[150,1]] },
    // 53
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[54,2]] },
    // 54
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[141,1]] },
    // 55
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[46,2]] },
    // 56
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[132,1]] },
    // 57
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[63,2],[151,2]] },
    // 58
    { hint: "The line must go on, and this is its only way out.",
      set: [[55,1]] },
    // 59
    { hint: "The line must go on, and this is its only way out.",
      set: [[160,1]] },
    // 60
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[64,1],[161,1]] },
    // 61
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[72,2]] },
    // 62
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[159,1]] },
    // 63
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[62,2]] },
    // 64
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[148,1]] },
    // 65
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[52,2]] },
    // 66
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[137,1]] },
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
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[82,2]] },
    // 71
    { hint: "The line must go on, and this is its only way out.",
      set: [[171,1]] },
    // 72
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[73,2]] },
    // 73
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[83,1],[172,1]] },
    // 74
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[84,1]] },
    // 75
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[173,2]] },
    // 76
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[85,1]] },
    // 77
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[174,2]] },
    // 78
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[75,1]] },
    // 79
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[86,2]] },
    // 80
    { hint: "The line must go on, and this is its only way out.",
      set: [[175,1]] },
    // 81
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[87,1],[176,1]] },
    // 82
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[88,1]] },
    // 83
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[177,2]] },
    // 84
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[178,2]] },
    // 85
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[79,1]] },
    // 86
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[168,2]] },
    // 87
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[78,2]] },
    // 88
    { hint: "The line must go on, and this is its only way out.",
      set: [[167,1]] },
    // 89
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[107,2]] },
    // 90
    { hint: "The line must go on, and this is its only way out.",
      set: [[15,1]] },
    // 91
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[14,2],[106,2]] },
    // 92
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[23,1],[105,1]] },
    // 93
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[13,2]] },
    // 94
    { hint: "The line must go on, and this is its only way out.",
      set: [[104,1]] },
    // 95
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[22,2],[115,2]] },
    // 96
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[24,1]] },
    // 97
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[116,2]] },
    // 98
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[117,2]] },
    // 99
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[31,1],[114,1]] },
    // 100
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[21,2]] },
    // 101
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[30,2],[124,2]] },
    // 102
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[113,1]] },
    // 103
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[20,2]] },
    // 104
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[32,1]] },
    // 105
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[125,2]] },
    // 106
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[33,1]] },
    // 107
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[126,2]] },
    // 108
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[127,2]] },
    // 109
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 110
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[40,1]] },
    // 111
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[41,1]] },
    // 112
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[135,2]] },
    // 113
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[136,2]] },
    // 114
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[49,2],[134,2]] },
    // 115
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 116
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[48,1],[144,1]] },
    // 117
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[50,1],[145,1]] },
    // 118
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[123,2]] },
    // 119
    { hint: "The line must go on, and this is its only way out.",
      set: [[29,1]] },
    // 120
    { hint: "Suppose F8–G8 gets a line.\nThen F9–G9, F8–F9 and G8–G9 get a cross: three walls meet at this dot, so the road crosses no more borders here.\nNow the line can not go on from the cell at G9. So F8–G8 gets a cross.",
      set: [[68,2]] },
    // 121
    { hint: "Suppose G7–H7 gets a line.\nThen G8–H8, G7–G8 and H7–H8 get a cross: three walls meet at this dot, so the road crosses no more borders here.\nNow the loop can no longer pass through the cell at G8. So G7–H7 gets a cross.",
      set: [[60,2]] },
    // 122
    { hint: "Suppose G6–G7 gets a cross.\nThen G6–H6 and H6–H7 get a line: at most two walls meet at a point without a dot, so the road must cross the open borders here.\nNow the cell at H6 has more than two lines. So G6–G7 gets a line.",
      set: [[146,1]] },
    // 123
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[51,2]] },
    // 124
    { hint: "The line must go on, and this is its only way out.",
      set: [[147,1]] },
    // 125
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[59,2]] },
    // 126
    { hint: "The line must go on, and this is its only way out.",
      set: [[156,1]] },
    // 127
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[155,1]] },
    // 128
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[58,2]] },
    // 129
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[69,2],[157,2]] },
    // 130
    { hint: "The line must go on, and this is its only way out.",
      set: [[61,1]] },
    // 131
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[158,2]] },
    // 132
    { hint: "The line must go on, and this is its only way out.",
      set: [[166,1]] },
    // 133
    { hint: "The line must go on, and this is its only way out.",
      set: [[70,1]] },
    // 134
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[77,2]] },
    // 135
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[165,2]] },
    // 136
    { hint: "The line must go on, and this is its only way out.",
      set: [[67,1]] },
    // 137
    { hint: "The line must go on, and this is its only way out.",
      set: [[76,1]] },
    // 138
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[164,2]] },
    // 139
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[74,2]] },
    // 140
    { hint: "The line must go on, and this is its only way out.",
      set: [[162,1]] },
    // 141
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[65,2],[152,2]] },
    // 142
    { hint: "The line must go on, and this is its only way out.",
      set: [[163,1]] },
    // 143
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[56,1],[153,1]] },
    // 144
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[142,2]] },
    // 145
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 146
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[133,2],[143,2]] },
    // 147
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
    // 148
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[122,2]] },
    // 149
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[57,2]] },
    // 150
    { hint: "The line must go on, and this is its only way out.",
      set: [[154,1]] },
    // 151
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[66,2]] },
    // 152
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[28,1]] },
    // 153
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[111,2]] },
    // 154
    { hint: "The line must go on, and this is its only way out.",
      set: [[19,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
