// Maze, board 04 (size 20), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('maze', 4, {
  size: 20,
  id: 'eyJ2IjoxLCJnIjoibWF6ZSIsImQiOnsibiI6MjAsInciOiIyMTIwMDIxMTAwMjIyMTAyMTIwMTEyMTExMTEyMzExMDEyMzEyMjMxMTAzMTExMTAyMzIzMDAyMzAyMjMwMzIxMTExMTEwMDIzMzAyMzAyMTIyMTExMTIzMTEyMTAxMTIyMTAxMTAzMzEwMTAyMzEyMzIzMDEzMTExMjIxMTMyMjEwMDIxMjIxMjExMTIwMTEyMjEwMzMxMTIyMjMxMjMxMDMxMjIyMzEwMjMwMjIyMTAyMjMwMTIyMzAxMTExMDIxMDEzMjIxMTEyMjIyMzIzMTEwMzExMjIwMzIxMTIwMjIwMjIzMTEwMzEwMzIyMjMyMTIyMTEwMTIxMTIxMTAwMzAyMTExMjIxMTEyMDMxMTIzMzEwMzAxMTIyMTExMTIzMDMwMDIxMjMwMzEwMjExMzEyMjEyMTMyMTIyMjMxMTEwMzIxMjEwMjMxMDIzMjEwMjExMTMwMTIyMzAyMjMyMjAxMTIxMjMwMTExMDIxMTAxMDIxMzEwMTIxMTMyMzIyMzIyMzIzMjIyMzMyMjIzIn19',
  steps: [
    // 1
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[1,1]] },
    // 2
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[21,1]] },
    // 3
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[22,1]] },
    // 4
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[42,1]] },
    // 5
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[41,1]] },
    // 6
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[61,1]] },
    // 7
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[60,1]] },
    // 8
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[80,1]] },
    // 9
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[81,1]] },
    // 10
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[82,1]] },
    // 11
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[102,1]] },
    // 12
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[101,1]] },
    // 13
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[121,1]] },
    // 14
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[122,1]] },
    // 15
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[123,1]] },
    // 16
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[143,1]] },
    // 17
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[163,1]] },
    // 18
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[164,1]] },
    // 19
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[165,1]] },
    // 20
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[166,1]] },
    // 21
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[146,1]] },
    // 22
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[145,1]] },
    // 23
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[144,1]] },
    // 24
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[124,1]] },
    // 25
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[104,1]] },
    // 26
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[84,1]] },
    // 27
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[64,1]] },
    // 28
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[44,1]] },
    // 29
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[24,1]] },
    // 30
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[4,1]] },
    // 31
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[5,1]] },
    // 32
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[6,1]] },
    // 33
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[26,1]] },
    // 34
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[46,1]] },
    // 35
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[66,1]] },
    // 36
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[86,1]] },
    // 37
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[87,1]] },
    // 38
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[67,1]] },
    // 39
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[47,1]] },
    // 40
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[48,1]] },
    // 41
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[49,1]] },
    // 42
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[29,1]] },
    // 43
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[9,1]] },
    // 44
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[10,1]] },
    // 45
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[11,1]] },
    // 46
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[12,1]] },
    // 47
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[13,1]] },
    // 48
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[33,1]] },
    // 49
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[34,1]] },
    // 50
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[14,1]] },
    // 51
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[15,1]] },
    // 52
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[16,1]] },
    // 53
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[36,1]] },
    // 54
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[37,1]] },
    // 55
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[38,1]] },
    // 56
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[18,1]] },
    // 57
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[19,1]] },
    // 58
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[39,1]] },
    // 59
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[59,1]] },
    // 60
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[58,1]] },
    // 61
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[57,1]] },
    // 62
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[56,1]] },
    // 63
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[76,1]] },
    // 64
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[75,1]] },
    // 65
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[74,1]] },
    // 66
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[94,1]] },
    // 67
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[114,1]] },
    // 68
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[113,1]] },
    // 69
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[93,1]] },
    // 70
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[92,1]] },
    // 71
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[112,1]] },
    // 72
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[111,1]] },
    // 73
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[91,1]] },
    // 74
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[90,1]] },
    // 75
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[70,1]] },
    // 76
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[69,1]] },
    // 77
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[89,1]] },
    // 78
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[109,1]] },
    // 79
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[108,1]] },
    // 80
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[107,1]] },
    // 81
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[127,1]] },
    // 82
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[128,1]] },
    // 83
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[148,1]] },
    // 84
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[147,1]] },
    // 85
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[167,1]] },
    // 86
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[187,1]] },
    // 87
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[207,1]] },
    // 88
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[206,1]] },
    // 89
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[186,1]] },
    // 90
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[185,1]] },
    // 91
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[205,1]] },
    // 92
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[204,1]] },
    // 93
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[203,1]] },
    // 94
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[202,1]] },
    // 95
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[201,1]] },
    // 96
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[181,1]] },
    // 97
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[180,1]] },
    // 98
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[200,1]] },
    // 99
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[220,1]] },
    // 100
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[240,1]] },
    // 101
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[241,1]] },
    // 102
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[261,1]] },
    // 103
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[281,1]] },
    // 104
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[282,1]] },
    // 105
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[283,1]] },
    // 106
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[303,1]] },
    // 107
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[323,1]] },
    // 108
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[324,1]] },
    // 109
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[344,1]] },
    // 110
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[345,1]] },
    // 111
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[346,1]] },
    // 112
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[326,1]] },
    // 113
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[325,1]] },
    // 114
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[305,1]] },
    // 115
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[285,1]] },
    // 116
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[265,1]] },
    // 117
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[245,1]] },
    // 118
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[225,1]] },
    // 119
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[226,1]] },
    // 120
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[227,1]] },
    // 121
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[228,1]] },
    // 122
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[208,1]] },
    // 123
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[188,1]] },
    // 124
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[168,1]] },
    // 125
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[169,1]] },
    // 126
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[170,1]] },
    // 127
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[150,1]] },
    // 128
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[130,1]] },
    // 129
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[131,1]] },
    // 130
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[132,1]] },
    // 131
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[152,1]] },
    // 132
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[153,1]] },
    // 133
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[154,1]] },
    // 134
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[155,1]] },
    // 135
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[135,1]] },
    // 136
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[115,1]] },
    // 137
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[116,1]] },
    // 138
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[136,1]] },
    // 139
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[137,1]] },
    // 140
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[157,1]] },
    // 141
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[158,1]] },
    // 142
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[138,1]] },
    // 143
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[118,1]] },
    // 144
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[98,1]] },
    // 145
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[99,1]] },
    // 146
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[119,1]] },
    // 147
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[139,1]] },
    // 148
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[159,1]] },
    // 149
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[179,1]] },
    // 150
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[178,1]] },
    // 151
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[177,1]] },
    // 152
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[176,1]] },
    // 153
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[196,1]] },
    // 154
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[197,1]] },
    // 155
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[198,1]] },
    // 156
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[218,1]] },
    // 157
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[219,1]] },
    // 158
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[239,1]] },
    // 159
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[238,1]] },
    // 160
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[237,1]] },
    // 161
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[236,1]] },
    // 162
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[216,1]] },
    // 163
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[215,1]] },
    // 164
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[214,1]] },
    // 165
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[194,1]] },
    // 166
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[193,1]] },
    // 167
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[213,1]] },
    // 168
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[233,1]] },
    // 169
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[253,1]] },
    // 170
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[273,1]] },
    // 171
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[272,1]] },
    // 172
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[252,1]] },
    // 173
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[251,1]] },
    // 174
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[231,1]] },
    // 175
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[232,1]] },
    // 176
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[212,1]] },
    // 177
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[192,1]] },
    // 178
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[191,1]] },
    // 179
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[190,1]] },
    // 180
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[210,1]] },
    // 181
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[230,1]] },
    // 182
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[250,1]] },
    // 183
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[270,1]] },
    // 184
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[290,1]] },
    // 185
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[289,1]] },
    // 186
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[309,1]] },
    // 187
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[310,1]] },
    // 188
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[330,1]] },
    // 189
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[350,1]] },
    // 190
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[349,1]] },
    // 191
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[348,1]] },
    // 192
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[347,1]] },
    // 193
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[367,1]] },
    // 194
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[387,1]] },
    // 195
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[388,1]] },
    // 196
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[368,1]] },
    // 197
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[369,1]] },
    // 198
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[389,1]] },
    // 199
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[390,1]] },
    // 200
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[370,1]] },
    // 201
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[371,1]] },
    // 202
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[372,1]] },
    // 203
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[392,1]] },
    // 204
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[393,1]] },
    // 205
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[394,1]] },
    // 206
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[374,1]] },
    // 207
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[354,1]] },
    // 208
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[353,1]] },
    // 209
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[352,1]] },
    // 210
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[351,1]] },
    // 211
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[331,1]] },
    // 212
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[332,1]] },
    // 213
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[333,1]] },
    // 214
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[313,1]] },
    // 215
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[312,1]] },
    // 216
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[292,1]] },
    // 217
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[293,1]] },
    // 218
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[294,1]] },
    // 219
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[314,1]] },
    // 220
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[315,1]] },
    // 221
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[316,1]] },
    // 222
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[317,1]] },
    // 223
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[297,1]] },
    // 224
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[298,1]] },
    // 225
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[278,1]] },
    // 226
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[279,1]] },
    // 227
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[299,1]] },
    // 228
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[319,1]] },
    // 229
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[339,1]] },
    // 230
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[359,1]] },
    // 231
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[358,1]] },
    // 232
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[338,1]] },
    // 233
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[337,1]] },
    // 234
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[336,1]] },
    // 235
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[356,1]] },
    // 236
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[357,1]] },
    // 237
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[377,1]] },
    // 238
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[378,1]] },
    // 239
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[398,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
