// Maze, board 05 (size 25), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('maze', 5, {
  size: 25,
  id: 'eyJ2IjoxLCJnIjoibWF6ZSIsImQiOnsibiI6MjUsInciOiIyMTAwMTIyMDIyMDIyMTAyMjEwMTAyMDIxMDMxMTIyMTIzMDMxMDMwMTIxMTIyMzEwMzIxMTIxMjIyMTIxMTIxMTIxMzIxMDIzMTEwMzIzMjExMDMwMzEwMzIxMjIyMzIyMTIxMjIyMjExMTIyMzAzMjIxMTAyMjIwMzEwMzAyMTEyMzIxMDIxMDEwMzIzMDIxMTAzMjExMTAzMDAyMzExMjMyMzAwMzEwMzEyMjEzMTIxMDMyMjEyMTAxMDIzMjIzMDIzMDEyMTAxMzIwMzAxMTIzMTIyMjEwMTIxMTExMDMzMTAyMzAzMTAxMDMwMDMxMTIxMjExMTIxMDMxMDEyMTAzMzIxMzIxMTIxMTIxMTIyMTEwMzMxMDMzMDIyMzAxMTExMTIxMzEyMTEwMzAyMzIxMDMxMDIxMjMwMzExMjEyMTIxMTIxMDIxMjMyMjIzMTAyMzAzMjEyMTIxMTIxMTIxMjAxMDIyMTIzMDIzMDIxMDMwMzExMTAzMjExMjMyMTIyMTIyMTEwMzIxMTIzMDMwMjIxMTAyMDIzMDMwMjMxMzAxMTEwMTEyMzAxMTExMTEwMTEwMzAxMjIzMTEyMzEyMjIzMTExMTExMTEyMzAzMjIyMjMxMDIxMDIxMDMxMTExMjMwMjEwMjEwMjIyMzExMTAxMzEwMzExMTAyMzIzMTEyMzAxMDIxMTExMjIzMTAzMTEyMTAxMDMwMjEzMjEwMzExMjIxMjMxMTIxMTIzMjMwMjExMDExMjEwMzAzMjIyMzAzMTAxMjIyMjMxMjMxMzAzMjEyMjIyMjIyMjIzMjIyMjIyMzIyMjIzMjIzIn19',
  steps: [
    // 1
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[1,1]] },
    // 2
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[26,1]] },
    // 3
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[25,1]] },
    // 4
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[50,1]] },
    // 5
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[51,1]] },
    // 6
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[76,1]] },
    // 7
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[75,1]] },
    // 8
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[100,1]] },
    // 9
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[101,1]] },
    // 10
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[102,1]] },
    // 11
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[103,1]] },
    // 12
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[104,1]] },
    // 13
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[129,1]] },
    // 14
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[130,1]] },
    // 15
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[105,1]] },
    // 16
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[80,1]] },
    // 17
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[79,1]] },
    // 18
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[54,1]] },
    // 19
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[53,1]] },
    // 20
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[28,1]] },
    // 21
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[3,1]] },
    // 22
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[4,1]] },
    // 23
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[29,1]] },
    // 24
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[30,1]] },
    // 25
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[31,1]] },
    // 26
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[56,1]] },
    // 27
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[57,1]] },
    // 28
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[58,1]] },
    // 29
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[83,1]] },
    // 30
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[82,1]] },
    // 31
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[107,1]] },
    // 32
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[108,1]] },
    // 33
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[109,1]] },
    // 34
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[84,1]] },
    // 35
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[85,1]] },
    // 36
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[60,1]] },
    // 37
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[59,1]] },
    // 38
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[34,1]] },
    // 39
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[35,1]] },
    // 40
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[10,1]] },
    // 41
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[11,1]] },
    // 42
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[12,1]] },
    // 43
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[13,1]] },
    // 44
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[38,1]] },
    // 45
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[37,1]] },
    // 46
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[62,1]] },
    // 47
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[63,1]] },
    // 48
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[88,1]] },
    // 49
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[87,1]] },
    // 50
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[112,1]] },
    // 51
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[113,1]] },
    // 52
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[114,1]] },
    // 53
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[139,1]] },
    // 54
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[138,1]] },
    // 55
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[163,1]] },
    // 56
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[162,1]] },
    // 57
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[137,1]] },
    // 58
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[136,1]] },
    // 59
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[161,1]] },
    // 60
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[160,1]] },
    // 61
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[135,1]] },
    // 62
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[134,1]] },
    // 63
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[133,1]] },
    // 64
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[158,1]] },
    // 65
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[183,1]] },
    // 66
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[184,1]] },
    // 67
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[209,1]] },
    // 68
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[210,1]] },
    // 69
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[185,1]] },
    // 70
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[186,1]] },
    // 71
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[211,1]] },
    // 72
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[236,1]] },
    // 73
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[235,1]] },
    // 74
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[260,1]] },
    // 75
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[261,1]] },
    // 76
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[286,1]] },
    // 77
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[285,1]] },
    // 78
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[284,1]] },
    // 79
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[283,1]] },
    // 80
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[308,1]] },
    // 81
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[307,1]] },
    // 82
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[332,1]] },
    // 83
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[331,1]] },
    // 84
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[306,1]] },
    // 85
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[305,1]] },
    // 86
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[280,1]] },
    // 87
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[281,1]] },
    // 88
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[256,1]] },
    // 89
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[255,1]] },
    // 90
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[230,1]] },
    // 91
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[231,1]] },
    // 92
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[206,1]] },
    // 93
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[207,1]] },
    // 94
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[182,1]] },
    // 95
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[181,1]] },
    // 96
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[180,1]] },
    // 97
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[155,1]] },
    // 98
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[154,1]] },
    // 99
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[179,1]] },
    // 100
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[178,1]] },
    // 101
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[203,1]] },
    // 102
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[204,1]] },
    // 103
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[229,1]] },
    // 104
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[228,1]] },
    // 105
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[227,1]] },
    // 106
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[252,1]] },
    // 107
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[277,1]] },
    // 108
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[276,1]] },
    // 109
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[301,1]] },
    // 110
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[300,1]] },
    // 111
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[325,1]] },
    // 112
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[350,1]] },
    // 113
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[351,1]] },
    // 114
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[376,1]] },
    // 115
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[401,1]] },
    // 116
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[400,1]] },
    // 117
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[425,1]] },
    // 118
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[450,1]] },
    // 119
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[451,1]] },
    // 120
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[452,1]] },
    // 121
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[453,1]] },
    // 122
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[428,1]] },
    // 123
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[429,1]] },
    // 124
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[454,1]] },
    // 125
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[479,1]] },
    // 126
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[478,1]] },
    // 127
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[503,1]] },
    // 128
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[528,1]] },
    // 129
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[527,1]] },
    // 130
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[526,1]] },
    // 131
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[501,1]] },
    // 132
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[500,1]] },
    // 133
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[525,1]] },
    // 134
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[550,1]] },
    // 135
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[551,1]] },
    // 136
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[552,1]] },
    // 137
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[577,1]] },
    // 138
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[578,1]] },
    // 139
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[579,1]] },
    // 140
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[580,1]] },
    // 141
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[555,1]] },
    // 142
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[530,1]] },
    // 143
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[531,1]] },
    // 144
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[506,1]] },
    // 145
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[481,1]] },
    // 146
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[456,1]] },
    // 147
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[431,1]] },
    // 148
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[406,1]] },
    // 149
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[381,1]] },
    // 150
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[356,1]] },
    // 151
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[357,1]] },
    // 152
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[382,1]] },
    // 153
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[383,1]] },
    // 154
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[358,1]] },
    // 155
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[359,1]] },
    // 156
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[360,1]] },
    // 157
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[361,1]] },
    // 158
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[386,1]] },
    // 159
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[387,1]] },
    // 160
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[388,1]] },
    // 161
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[413,1]] },
    // 162
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[412,1]] },
    // 163
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[437,1]] },
    // 164
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[462,1]] },
    // 165
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[463,1]] },
    // 166
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[438,1]] },
    // 167
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[439,1]] },
    // 168
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[414,1]] },
    // 169
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[415,1]] },
    // 170
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[416,1]] },
    // 171
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[391,1]] },
    // 172
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[390,1]] },
    // 173
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[389,1]] },
    // 174
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[364,1]] },
    // 175
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[365,1]] },
    // 176
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[366,1]] },
    // 177
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[341,1]] },
    // 178
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[342,1]] },
    // 179
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[317,1]] },
    // 180
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[292,1]] },
    // 181
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[267,1]] },
    // 182
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[266,1]] },
    // 183
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[241,1]] },
    // 184
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[216,1]] },
    // 185
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[217,1]] },
    // 186
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[242,1]] },
    // 187
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[243,1]] },
    // 188
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[268,1]] },
    // 189
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[293,1]] },
    // 190
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[294,1]] },
    // 191
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[319,1]] },
    // 192
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[320,1]] },
    // 193
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[345,1]] },
    // 194
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[346,1]] },
    // 195
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[371,1]] },
    // 196
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[370,1]] },
    // 197
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[395,1]] },
    // 198
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[396,1]] },
    // 199
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[421,1]] },
    // 200
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[446,1]] },
    // 201
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[471,1]] },
    // 202
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[496,1]] },
    // 203
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[495,1]] },
    // 204
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[494,1]] },
    // 205
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[493,1]] },
    // 206
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[492,1]] },
    // 207
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[517,1]] },
    // 208
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[516,1]] },
    // 209
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[491,1]] },
    // 210
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[490,1]] },
    // 211
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[489,1]] },
    // 212
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[514,1]] },
    // 213
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[539,1]] },
    // 214
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[538,1]] },
    // 215
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[563,1]] },
    // 216
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[562,1]] },
    // 217
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[537,1]] },
    // 218
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[536,1]] },
    // 219
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[561,1]] },
    // 220
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[560,1]] },
    // 221
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[535,1]] },
    // 222
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[534,1]] },
    // 223
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[509,1]] },
    // 224
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[510,1]] },
    // 225
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[511,1]] },
    // 226
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[486,1]] },
    // 227
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[461,1]] },
    // 228
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[436,1]] },
    // 229
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[435,1]] },
    // 230
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[460,1]] },
    // 231
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[485,1]] },
    // 232
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[484,1]] },
    // 233
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[459,1]] },
    // 234
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[434,1]] },
    // 235
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[409,1]] },
    // 236
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[408,1]] },
    // 237
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[407,1]] },
    // 238
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[432,1]] },
    // 239
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[457,1]] },
    // 240
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[482,1]] },
    // 241
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[507,1]] },
    // 242
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[532,1]] },
    // 243
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[557,1]] },
    // 244
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[558,1]] },
    // 245
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[583,1]] },
    // 246
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[608,1]] },
    // 247
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[609,1]] },
    // 248
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[584,1]] },
    // 249
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[585,1]] },
    // 250
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[610,1]] },
    // 251
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[611,1]] },
    // 252
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[612,1]] },
    // 253
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[613,1]] },
    // 254
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[614,1]] },
    // 255
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[615,1]] },
    // 256
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[616,1]] },
    // 257
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[591,1]] },
    // 258
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[566,1]] },
    // 259
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[565,1]] },
    // 260
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[540,1]] },
    // 261
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[541,1]] },
    // 262
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[542,1]] },
    // 263
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[567,1]] },
    // 264
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[592,1]] },
    // 265
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[593,1]] },
    // 266
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[568,1]] },
    // 267
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[569,1]] },
    // 268
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[594,1]] },
    // 269
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[619,1]] },
    // 270
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[620,1]] },
    // 271
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[621,1]] },
    // 272
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[596,1]] },
    // 273
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[597,1]] },
    // 274
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[572,1]] },
    // 275
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[571,1]] },
    // 276
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[546,1]] },
    // 277
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[547,1]] },
    // 278
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[522,1]] },
    // 279
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[497,1]] },
    // 280
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[472,1]] },
    // 281
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[473,1]] },
    // 282
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[474,1]] },
    // 283
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[499,1]] },
    // 284
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[524,1]] },
    // 285
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[549,1]] },
    // 286
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[574,1]] },
    // 287
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[573,1]] },
    // 288
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[598,1]] },
    // 289
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[599,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
