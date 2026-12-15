// Every Second Turn, board 05 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('every-second-turn', 5, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZXZlcnktc2Vjb25kLXR1cm4iLCJkIjp7Im4iOjEwLCJvIjoiMDAwMDAxMDAwMTAxMDAwMDAxMDAwMDAxMDAwMDAwMDAwMDAwMDAxMDAwMTAwMDAwMDExMDAwMDAxMDAwMDAwMTAwMDEwMDAxMDAxMDAwMDAwMDAwMDAxMDEwMTAxMDAwMDAwMCIsImUiOiIxMjAifX0',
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
      set: [[1,1]] },
    // 6
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[91,2]] },
    // 7
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[100,1]] },
    // 9
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[10,1],[101,1]] },
    // 10
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 11
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[92,2]] },
    // 12
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[18,2]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[110,1]] },
    // 14
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[27,2]] },
    // 15
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[44,1]] },
    // 16
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[45,1]] },
    // 17
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[72,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[160,1]] },
    // 19
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[54,1]] },
    // 20
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[80,2]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[169,1]] },
    // 22
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[79,1]] },
    // 23
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[78,2]] },
    // 24
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[77,1]] },
    // 25
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[82,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[171,1]] },
    // 27
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[83,1],[172,1]] },
    // 28
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[36,2]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[130,1]] },
    // 30
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[140,2]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[150,1]] },
    // 32
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[63,2]] },
    // 33
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[3,1]] },
    // 34
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[93,2]] },
    // 35
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[4,1]] },
    // 36
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[94,2]] },
    // 37
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[95,1]] },
    // 39
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[6,1],[96,1]] },
    // 40
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[7,1]] },
    // 41
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[97,2]] },
    // 42
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[98,2]] },
    // 43
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[12,1]] },
    // 44
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[14,2]] },
    // 45
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[106,1]] },
    // 47
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[16,1],[107,1]] },
    // 48
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[23,2]] },
    // 49
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[24,2]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[116,1]] },
    // 51
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[25,2]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[117,1]] },
    // 53
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[17,2]] },
    // 54
    { hint: "The line must go on, and this is its only way out.",
      set: [[108,1]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[109,1]] },
    // 56
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[26,2]] },
    // 57
    { hint: "The line must go on, and this is its only way out.",
      set: [[118,1]] },
    // 58
    { hint: "The line must go on, and this is its only way out.",
      set: [[119,1]] },
    // 59
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[34,2]] },
    // 60
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[32,2]] },
    // 61
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[33,2]] },
    // 62
    { hint: "The line must go on, and this is its only way out.",
      set: [[126,1]] },
    // 63
    { hint: "The line must go on, and this is its only way out.",
      set: [[127,1]] },
    // 64
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[35,1]] },
    // 65
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[128,2]] },
    // 66
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[129,2]] },
    // 67
    { hint: "The line must go on, and this is its only way out.",
      set: [[139,1]] },
    // 68
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[42,2]] },
    // 69
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[41,2]] },
    // 70
    { hint: "The line must go on, and this is its only way out.",
      set: [[136,1]] },
    // 71
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[64,1]] },
    // 72
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[73,2]] },
    // 73
    { hint: "The line must go on, and this is its only way out.",
      set: [[161,1]] },
    // 74
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[151,2]] },
    // 75
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[55,1]] },
    // 76
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[141,2]] },
    // 77
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[152,2]] },
    // 78
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[56,1]] },
    // 79
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[142,2]] },
    // 80
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[57,2]] },
    // 81
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[85,1]] },
    // 82
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[86,1]] },
    // 83
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[175,2]] },
    // 84
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[87,1]] },
    // 85
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[176,2]] },
    // 86
    { hint: "The line must go on, and this is its only way out.",
      set: [[166,1]] },
    // 87
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[88,1]] },
    // 88
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[177,2]] },
    // 89
    { hint: "The line must go on, and this is its only way out.",
      set: [[167,1]] },
    // 90
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[178,2]] },
    // 91
    { hint: "The line must go on, and this is its only way out.",
      set: [[168,1]] },
    // 92
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[70,2]] },
    // 93
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[53,2]] },
    // 94
    { hint: "The line must go on, and this is its only way out.",
      set: [[149,1]] },
    // 95
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[52,1]] },
    // 96
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[43,1]] },
    // 97
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[137,2]] },
    // 98
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[138,2]] },
    // 99
    { hint: "The line must go on, and this is its only way out.",
      set: [[148,1]] },
    // 100
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[50,2]] },
    // 101
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[51,1]] },
    // 102
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[146,2]] },
    // 103
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[147,2]] },
    // 104
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[62,2]] },
    // 105
    { hint: "The line must go on, and this is its only way out.",
      set: [[159,1]] },
    // 106
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[71,2]] },
    // 107
    { hint: "The line must go on, and this is its only way out.",
      set: [[158,1]] },
    // 108
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[61,2]] },
    // 109
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[60,1],[157,1]] },
    // 110
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[69,2]] },
    // 111
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[84,1]] },
    // 112
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[173,2]] },
    // 113
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[174,2]] },
    // 114
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[75,1]] },
    // 115
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[65,2]] },
    // 116
    { hint: "The line must go on, and this is its only way out.",
      set: [[162,1]] },
    // 117
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[74,2]] },
    // 118
    { hint: "The line must go on, and this is its only way out.",
      set: [[163,1]] },
    // 119
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[66,2]] },
    // 120
    { hint: "The line must go on, and this is its only way out.",
      set: [[153,1]] },
    // 121
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[143,2]] },
    // 122
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[59,1]] },
    // 123
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[156,2]] },
    // 124
    { hint: "The line must go on, and this is its only way out.",
      set: [[68,1]] },
    // 125
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[165,2]] },
    // 126
    { hint: "The line must go on, and this is its only way out.",
      set: [[76,1]] },
    // 127
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[164,2]] },
    // 128
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[67,1],[154,1]] },
    // 129
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[155,2]] },
    // 130
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[58,2]] },
    // 131
    { hint: "The line must go on, and this is its only way out.",
      set: [[144,1]] },
    // 132
    { hint: "The line must go on, and this is its only way out.",
      set: [[145,1]] },
    // 133
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[49,2]] },
    // 134
    { hint: "The line must go on, and this is its only way out.",
      set: [[135,1]] },
    // 135
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[40,2]] },
    // 136
    { hint: "The line must go on, and this is its only way out.",
      set: [[125,1]] },
    // 137
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[13,2]] },
    // 138
    { hint: "The line must go on, and this is its only way out.",
      set: [[104,1]] },
    // 139
    { hint: "The line must go on, and this is its only way out.",
      set: [[105,1]] },
    // 140
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[11,1]] },
    // 141
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[102,2]] },
    // 142
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[103,2]] },
    // 143
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[20,1]] },
    // 144
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[21,2]] },
    // 145
    { hint: "The line must go on, and this is its only way out.",
      set: [[113,1]] },
    // 146
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[22,2]] },
    // 147
    { hint: "The line must go on, and this is its only way out.",
      set: [[114,1]] },
    // 148
    { hint: "The line must go on, and this is its only way out.",
      set: [[115,1]] },
    // 149
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2]] },
    // 150
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[29,2]] },
    // 151
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[19,2]] },
    // 152
    { hint: "The line must go on, and this is its only way out.",
      set: [[111,1]] },
    // 153
    { hint: "The line must go on, and this is its only way out.",
      set: [[112,1]] },
    // 154
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[28,2]] },
    // 155
    { hint: "The line must go on, and this is its only way out.",
      set: [[121,1]] },
    // 156
    { hint: "The line must go on, and this is its only way out.",
      set: [[122,1]] },
    // 157
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[30,2]] },
    // 158
    { hint: "The line must go on, and this is its only way out.",
      set: [[123,1]] },
    // 159
    { hint: "The line must go on, and this is its only way out.",
      set: [[124,1]] },
    // 160
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[38,2]] },
    // 161
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[37,1]] },
    // 162
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[131,2]] },
    // 163
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[132,2]] },
    // 164
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
    // 165
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 166
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[39,2]] },
    // 167
    { hint: "The line must go on, and this is its only way out.",
      set: [[133,1]] },
    // 168
    { hint: "The line must go on, and this is its only way out.",
      set: [[134,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
