// Maze, board 05 (size 25), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('maze', 5, {
  size: 25,
  id: 'eyJ2IjoxLCJnIjoibWF6ZSIsImQiOnsibiI6MjUsInciOiIyMjEyMDIyMTAyMDExMDIyMjIwMDIxMDExMDEyMTIyMTEyMzExMjMwMjIxMzIxMjMyMTEyMTIyMjMyMjIzMjIxMTIwMzAyMzAyMjMyMTEwMDIyMjIxMDIxMTIxMjIzMjExMjAxMjMxMTEyMTAyMzMwMTIxMjEwMjExMjExMTAyMzEyMTEyMTAyMzExMjIzMTAyMjMxMzExMDIzMDMwMjIzMjIyMjEyMDMzMDIxMTAzMTEyMTEyMTEwMTAyMTIyMDMwMjIzMTEyMTExMDEyMTIxMTEyMTIxMjMwMjMwMTEyMjEwMjMyMzEyMzEyMjMwMTAyMzEwMzIzMDExMzAyMjEyMTAzMDIzMTMyMTIxMTAxMDMyMzAzMDMyMDMxMTAyMTIyMjMwMzIzMTEwMjEwMTIyMjMwMzAzMTAyMjEwMjIyMTIzMjMxMzEwMTAyMzIyMjEyMTIzMTEwMTIyMjAyMTAxMTIzMjAxMDMxMTIyMTEwMzAxMDExMDMxMTIyMjIzMTAyMzAyMTExMDMxMjMxMTExMTMwMTAyMjMyMjIzMjMxMTMwMzAyMzEyMzEwMzIzMDIwMjIxMDIxMTIxMjExMDEyMjExMjEwMjMxMjIxMjMwMzEwMzAzMTEyMjIxMTAzMjEyMjAzMTAxMjEyMjExMDMxMjIyMzEyMjExMDIxMDMxMDMyMjEyMzExMjIxMDEwMDMxMTExMTEwMzIyMDMyMjEyMjIxMTExMTMwMzIzMDMxMTAyMzIwMDMyMjIxMTIzMTAxMjIxMjIzMTEyMTAyMzMwMjIyMzIzMDEzMjIyMjIyMjMyMjMyMjIyMjIyMjIyMjMzIn19',
  steps: [
    // 1
    { hint: "From the start there is only one way on.",
      set: [[1,1]] },
    // 2
    { hint: "From the end of your path there is only one way on.",
      set: [[2,1]] },
    // 3
    { hint: "From the end of your path there is only one way on.",
      set: [[27,1]] },
    // 4
    { hint: "From the end of your path there is only one way on.",
      set: [[28,1]] },
    // 5
    { hint: "From the end of your path there is only one way on.",
      set: [[53,1]] },
    // 6
    { hint: "From the end of your path there is only one way on.",
      set: [[54,1]] },
    // 7
    { hint: "From the end of your path there is only one way on.",
      set: [[55,1]] },
    // 8
    { hint: "From the end of your path there is only one way on.",
      set: [[56,1]] },
    // 9
    { hint: "From the end of your path there is only one way on.",
      set: [[31,1]] },
    // 10
    { hint: "From the end of your path there is only one way on.",
      set: [[30,1]] },
    // 11
    { hint: "From the end of your path there is only one way on.",
      set: [[29,1]] },
    // 12
    { hint: "From the end of your path there is only one way on.",
      set: [[4,1]] },
    // 13
    { hint: "From the end of your path the way splits. The other branch ends in dead ends, so the path goes this way.",
      set: [[5,1]] },
    // 14
    { hint: "From the end of your path there is only one way on.",
      set: [[6,1]] },
    // 15
    { hint: "From the end of your path there is only one way on.",
      set: [[7,1]] },
    // 16
    { hint: "From the end of your path there is only one way on.",
      set: [[32,1]] },
    // 17
    { hint: "From the end of your path there is only one way on.",
      set: [[57,1]] },
    // 18
    { hint: "From the end of your path there is only one way on.",
      set: [[58,1]] },
    // 19
    { hint: "From the end of your path there is only one way on.",
      set: [[59,1]] },
    // 20
    { hint: "From the end of your path there is only one way on.",
      set: [[60,1]] },
    // 21
    { hint: "From the end of your path there is only one way on.",
      set: [[35,1]] },
    // 22
    { hint: "From the end of your path there is only one way on.",
      set: [[10,1]] },
    // 23
    { hint: "From the end of your path the way splits. The other branch ends in dead ends, so the path goes this way.",
      set: [[11,1]] },
    // 24
    { hint: "From the end of your path there is only one way on.",
      set: [[36,1]] },
    // 25
    { hint: "From the end of your path there is only one way on.",
      set: [[61,1]] },
    // 26
    { hint: "From the end of your path there is only one way on.",
      set: [[62,1]] },
    // 27
    { hint: "From the end of your path there is only one way on.",
      set: [[63,1]] },
    // 28
    { hint: "From the end of your path there is only one way on.",
      set: [[88,1]] },
    // 29
    { hint: "From the end of your path there is only one way on.",
      set: [[113,1]] },
    // 30
    { hint: "From the end of your path there is only one way on.",
      set: [[114,1]] },
    // 31
    { hint: "From the end of your path there is only one way on.",
      set: [[139,1]] },
    // 32
    { hint: "From the end of your path there is only one way on.",
      set: [[140,1]] },
    // 33
    { hint: "From the end of your path there is only one way on.",
      set: [[141,1]] },
    // 34
    { hint: "From the end of your path there is only one way on.",
      set: [[116,1]] },
    // 35
    { hint: "From the end of your path there is only one way on.",
      set: [[115,1]] },
    // 36
    { hint: "From the end of your path there is only one way on.",
      set: [[90,1]] },
    // 37
    { hint: "From the end of your path there is only one way on.",
      set: [[89,1]] },
    // 38
    { hint: "From the end of your path there is only one way on.",
      set: [[64,1]] },
    // 39
    { hint: "From the end of your path there is only one way on.",
      set: [[39,1]] },
    // 40
    { hint: "From the end of your path there is only one way on.",
      set: [[40,1]] },
    // 41
    { hint: "From the end of your path there is only one way on.",
      set: [[41,1]] },
    // 42
    { hint: "From the end of your path there is only one way on.",
      set: [[42,1]] },
    // 43
    { hint: "From the end of your path there is only one way on.",
      set: [[67,1]] },
    // 44
    { hint: "From the end of your path there is only one way on.",
      set: [[66,1]] },
    // 45
    { hint: "From the end of your path the way splits. The other branch ends in dead ends, so the path goes this way.",
      set: [[91,1]] },
    // 46
    { hint: "From the end of your path there is only one way on.",
      set: [[92,1]] },
    // 47
    { hint: "From the end of your path there is only one way on.",
      set: [[93,1]] },
    // 48
    { hint: "From the end of your path there is only one way on.",
      set: [[68,1]] },
    // 49
    { hint: "From the end of your path there is only one way on.",
      set: [[69,1]] },
    // 50
    { hint: "From the end of your path there is only one way on.",
      set: [[70,1]] },
    // 51
    { hint: "From the end of your path there is only one way on.",
      set: [[45,1]] },
    // 52
    { hint: "From the end of your path there is only one way on.",
      set: [[44,1]] },
    // 53
    { hint: "From the end of your path there is only one way on.",
      set: [[19,1]] },
    // 54
    { hint: "From the end of your path the way splits. The other branch ends in dead ends, so the path goes this way.",
      set: [[20,1]] },
    // 55
    { hint: "From the end of your path there is only one way on.",
      set: [[21,1]] },
    // 56
    { hint: "From the end of your path there is only one way on.",
      set: [[46,1]] },
    // 57
    { hint: "From the end of your path there is only one way on.",
      set: [[47,1]] },
    // 58
    { hint: "From the end of your path there is only one way on.",
      set: [[22,1]] },
    // 59
    { hint: "From the end of your path there is only one way on.",
      set: [[23,1]] },
    // 60
    { hint: "From the end of your path there is only one way on.",
      set: [[48,1]] },
    // 61
    { hint: "From the end of your path there is only one way on.",
      set: [[49,1]] },
    // 62
    { hint: "From the end of your path the way splits. The other branch ends in dead ends, so the path goes this way.",
      set: [[74,1]] },
    // 63
    { hint: "From the end of your path there is only one way on.",
      set: [[73,1]] },
    // 64
    { hint: "From the end of your path there is only one way on.",
      set: [[72,1]] },
    // 65
    { hint: "From the end of your path there is only one way on.",
      set: [[71,1]] },
    // 66
    { hint: "From the end of your path there is only one way on.",
      set: [[96,1]] },
    // 67
    { hint: "From the end of your path there is only one way on.",
      set: [[121,1]] },
    // 68
    { hint: "From the end of your path there is only one way on.",
      set: [[122,1]] },
    // 69
    { hint: "From the end of your path there is only one way on.",
      set: [[147,1]] },
    // 70
    { hint: "From the end of your path there is only one way on.",
      set: [[172,1]] },
    // 71
    { hint: "From the end of your path there is only one way on.",
      set: [[197,1]] },
    // 72
    { hint: "From the end of your path there is only one way on.",
      set: [[222,1]] },
    // 73
    { hint: "From the end of your path there is only one way on.",
      set: [[223,1]] },
    // 74
    { hint: "From the end of your path there is only one way on.",
      set: [[224,1]] },
    // 75
    { hint: "From the end of your path the way splits. The other branch ends in dead ends, so the path goes this way.",
      set: [[249,1]] },
    // 76
    { hint: "From the end of your path there is only one way on.",
      set: [[274,1]] },
    // 77
    { hint: "From the end of your path there is only one way on.",
      set: [[273,1]] },
    // 78
    { hint: "From the end of your path there is only one way on.",
      set: [[248,1]] },
    // 79
    { hint: "From the end of your path there is only one way on.",
      set: [[247,1]] },
    // 80
    { hint: "From the end of your path there is only one way on.",
      set: [[272,1]] },
    // 81
    { hint: "From the end of your path there is only one way on.",
      set: [[271,1]] },
    // 82
    { hint: "From the end of your path there is only one way on.",
      set: [[296,1]] },
    // 83
    { hint: "From the end of your path there is only one way on.",
      set: [[321,1]] },
    // 84
    { hint: "From the end of your path there is only one way on.",
      set: [[320,1]] },
    // 85
    { hint: "From the end of your path there is only one way on.",
      set: [[295,1]] },
    // 86
    { hint: "From the end of your path there is only one way on.",
      set: [[270,1]] },
    // 87
    { hint: "From the end of your path there is only one way on.",
      set: [[269,1]] },
    // 88
    { hint: "From the end of your path there is only one way on.",
      set: [[294,1]] },
    // 89
    { hint: "From the end of your path there is only one way on.",
      set: [[293,1]] },
    // 90
    { hint: "From the end of your path there is only one way on.",
      set: [[268,1]] },
    // 91
    { hint: "From the end of your path there is only one way on.",
      set: [[243,1]] },
    // 92
    { hint: "From the end of your path there is only one way on.",
      set: [[244,1]] },
    // 93
    { hint: "From the end of your path there is only one way on.",
      set: [[219,1]] },
    // 94
    { hint: "From the end of your path there is only one way on.",
      set: [[220,1]] },
    // 95
    { hint: "From the end of your path there is only one way on.",
      set: [[245,1]] },
    // 96
    { hint: "From the end of your path there is only one way on.",
      set: [[246,1]] },
    // 97
    { hint: "From the end of your path there is only one way on.",
      set: [[221,1]] },
    // 98
    { hint: "From the end of your path there is only one way on.",
      set: [[196,1]] },
    // 99
    { hint: "From the end of your path there is only one way on.",
      set: [[171,1]] },
    // 100
    { hint: "From the end of your path there is only one way on.",
      set: [[170,1]] },
    // 101
    { hint: "From the end of your path there is only one way on.",
      set: [[169,1]] },
    // 102
    { hint: "From the end of your path there is only one way on.",
      set: [[194,1]] },
    // 103
    { hint: "From the end of your path the way splits. The other branch ends in dead ends, so the path goes this way.",
      set: [[193,1]] },
    // 104
    { hint: "From the end of your path there is only one way on.",
      set: [[192,1]] },
    // 105
    { hint: "From the end of your path there is only one way on.",
      set: [[217,1]] },
    // 106
    { hint: "From the end of your path the way splits. The other branch ends in dead ends, so the path goes this way.",
      set: [[216,1]] },
    // 107
    { hint: "From the end of your path there is only one way on.",
      set: [[241,1]] },
    // 108
    { hint: "From the end of your path there is only one way on.",
      set: [[240,1]] },
    // 109
    { hint: "From the end of your path there is only one way on.",
      set: [[239,1]] },
    // 110
    { hint: "From the end of your path there is only one way on.",
      set: [[264,1]] },
    // 111
    { hint: "From the end of your path there is only one way on.",
      set: [[265,1]] },
    // 112
    { hint: "From the end of your path there is only one way on.",
      set: [[290,1]] },
    // 113
    { hint: "From the end of your path there is only one way on.",
      set: [[289,1]] },
    // 114
    { hint: "From the end of your path there is only one way on.",
      set: [[288,1]] },
    // 115
    { hint: "From the end of your path there is only one way on.",
      set: [[287,1]] },
    // 116
    { hint: "From the end of your path there is only one way on.",
      set: [[262,1]] },
    // 117
    { hint: "From the end of your path there is only one way on.",
      set: [[237,1]] },
    // 118
    { hint: "From the end of your path there is only one way on.",
      set: [[238,1]] },
    // 119
    { hint: "From the end of your path the way splits. The other branch ends in dead ends, so the path goes this way.",
      set: [[213,1]] },
    // 120
    { hint: "From the end of your path there is only one way on.",
      set: [[212,1]] },
    // 121
    { hint: "From the end of your path there is only one way on.",
      set: [[187,1]] },
    // 122
    { hint: "From the end of your path there is only one way on.",
      set: [[186,1]] },
    // 123
    { hint: "From the end of your path there is only one way on.",
      set: [[185,1]] },
    // 124
    { hint: "From the end of your path there is only one way on.",
      set: [[210,1]] },
    // 125
    { hint: "From the end of your path there is only one way on.",
      set: [[211,1]] },
    // 126
    { hint: "From the end of your path there is only one way on.",
      set: [[236,1]] },
    // 127
    { hint: "From the end of your path there is only one way on.",
      set: [[235,1]] },
    // 128
    { hint: "From the end of your path there is only one way on.",
      set: [[234,1]] },
    // 129
    { hint: "From the end of your path there is only one way on.",
      set: [[209,1]] },
    // 130
    { hint: "From the end of your path there is only one way on.",
      set: [[184,1]] },
    // 131
    { hint: "From the end of your path there is only one way on.",
      set: [[183,1]] },
    // 132
    { hint: "From the end of your path there is only one way on.",
      set: [[208,1]] },
    // 133
    { hint: "From the end of your path there is only one way on.",
      set: [[233,1]] },
    // 134
    { hint: "From the end of your path there is only one way on.",
      set: [[258,1]] },
    // 135
    { hint: "From the end of your path there is only one way on.",
      set: [[257,1]] },
    // 136
    { hint: "From the end of your path there is only one way on.",
      set: [[282,1]] },
    // 137
    { hint: "From the end of your path there is only one way on.",
      set: [[307,1]] },
    // 138
    { hint: "From the end of your path there is only one way on.",
      set: [[306,1]] },
    // 139
    { hint: "From the end of your path there is only one way on.",
      set: [[331,1]] },
    // 140
    { hint: "From the end of your path there is only one way on.",
      set: [[330,1]] },
    // 141
    { hint: "From the end of your path there is only one way on.",
      set: [[329,1]] },
    // 142
    { hint: "From the end of your path there is only one way on.",
      set: [[354,1]] },
    // 143
    { hint: "From the end of your path there is only one way on.",
      set: [[353,1]] },
    // 144
    { hint: "From the end of your path there is only one way on.",
      set: [[328,1]] },
    // 145
    { hint: "From the end of your path there is only one way on.",
      set: [[327,1]] },
    // 146
    { hint: "From the end of your path there is only one way on.",
      set: [[352,1]] },
    // 147
    { hint: "From the end of your path there is only one way on.",
      set: [[377,1]] },
    // 148
    { hint: "From the end of your path there is only one way on.",
      set: [[378,1]] },
    // 149
    { hint: "From the end of your path there is only one way on.",
      set: [[379,1]] },
    // 150
    { hint: "From the end of your path there is only one way on.",
      set: [[380,1]] },
    // 151
    { hint: "From the end of your path there is only one way on.",
      set: [[381,1]] },
    // 152
    { hint: "From the end of your path there is only one way on.",
      set: [[356,1]] },
    // 153
    { hint: "From the end of your path the way splits. The other branch ends in dead ends, so the path goes this way.",
      set: [[357,1]] },
    // 154
    { hint: "From the end of your path there is only one way on.",
      set: [[382,1]] },
    // 155
    { hint: "From the end of your path there is only one way on.",
      set: [[407,1]] },
    // 156
    { hint: "From the end of your path there is only one way on.",
      set: [[406,1]] },
    // 157
    { hint: "From the end of your path there is only one way on.",
      set: [[405,1]] },
    // 158
    { hint: "From the end of your path there is only one way on.",
      set: [[404,1]] },
    // 159
    { hint: "From the end of your path there is only one way on.",
      set: [[429,1]] },
    // 160
    { hint: "From the end of your path there is only one way on.",
      set: [[428,1]] },
    // 161
    { hint: "From the end of your path there is only one way on.",
      set: [[403,1]] },
    // 162
    { hint: "From the end of your path there is only one way on.",
      set: [[402,1]] },
    // 163
    { hint: "From the end of your path there is only one way on.",
      set: [[427,1]] },
    // 164
    { hint: "From the end of your path there is only one way on.",
      set: [[426,1]] },
    // 165
    { hint: "From the end of your path there is only one way on.",
      set: [[451,1]] },
    // 166
    { hint: "From the end of your path there is only one way on.",
      set: [[452,1]] },
    // 167
    { hint: "From the end of your path there is only one way on.",
      set: [[477,1]] },
    // 168
    { hint: "From the end of your path there is only one way on.",
      set: [[476,1]] },
    // 169
    { hint: "From the end of your path there is only one way on.",
      set: [[501,1]] },
    // 170
    { hint: "From the end of your path there is only one way on.",
      set: [[502,1]] },
    // 171
    { hint: "From the end of your path there is only one way on.",
      set: [[503,1]] },
    // 172
    { hint: "From the end of your path there is only one way on.",
      set: [[528,1]] },
    // 173
    { hint: "From the end of your path there is only one way on.",
      set: [[553,1]] },
    // 174
    { hint: "From the end of your path there is only one way on.",
      set: [[552,1]] },
    // 175
    { hint: "From the end of your path there is only one way on.",
      set: [[577,1]] },
    // 176
    { hint: "From the end of your path there is only one way on.",
      set: [[578,1]] },
    // 177
    { hint: "From the end of your path there is only one way on.",
      set: [[579,1]] },
    // 178
    { hint: "From the end of your path there is only one way on.",
      set: [[604,1]] },
    // 179
    { hint: "From the end of your path the way splits. The other branch ends in dead ends, so the path goes this way.",
      set: [[605,1]] },
    // 180
    { hint: "From the end of your path there is only one way on.",
      set: [[606,1]] },
    // 181
    { hint: "From the end of your path there is only one way on.",
      set: [[607,1]] },
    // 182
    { hint: "From the end of your path there is only one way on.",
      set: [[608,1]] },
    // 183
    { hint: "From the end of your path there is only one way on.",
      set: [[583,1]] },
    // 184
    { hint: "From the end of your path there is only one way on.",
      set: [[558,1]] },
    // 185
    { hint: "From the end of your path there is only one way on.",
      set: [[533,1]] },
    // 186
    { hint: "From the end of your path there is only one way on.",
      set: [[508,1]] },
    // 187
    { hint: "From the end of your path there is only one way on.",
      set: [[509,1]] },
    // 188
    { hint: "From the end of your path there is only one way on.",
      set: [[484,1]] },
    // 189
    { hint: "From the end of your path there is only one way on.",
      set: [[459,1]] },
    // 190
    { hint: "From the end of your path there is only one way on.",
      set: [[458,1]] },
    // 191
    { hint: "From the end of your path there is only one way on.",
      set: [[457,1]] },
    // 192
    { hint: "From the end of your path there is only one way on.",
      set: [[432,1]] },
    // 193
    { hint: "From the end of your path the way splits. The other branch ends in dead ends, so the path goes this way.",
      set: [[433,1]] },
    // 194
    { hint: "From the end of your path there is only one way on.",
      set: [[434,1]] },
    // 195
    { hint: "From the end of your path there is only one way on.",
      set: [[435,1]] },
    // 196
    { hint: "From the end of your path there is only one way on.",
      set: [[460,1]] },
    // 197
    { hint: "From the end of your path there is only one way on.",
      set: [[461,1]] },
    // 198
    { hint: "From the end of your path there is only one way on.",
      set: [[436,1]] },
    // 199
    { hint: "From the end of your path there is only one way on.",
      set: [[437,1]] },
    // 200
    { hint: "From the end of your path there is only one way on.",
      set: [[438,1]] },
    // 201
    { hint: "From the end of your path there is only one way on.",
      set: [[463,1]] },
    // 202
    { hint: "From the end of your path there is only one way on.",
      set: [[462,1]] },
    // 203
    { hint: "From the end of your path there is only one way on.",
      set: [[487,1]] },
    // 204
    { hint: "From the end of your path there is only one way on.",
      set: [[488,1]] },
    // 205
    { hint: "From the end of your path there is only one way on.",
      set: [[513,1]] },
    // 206
    { hint: "From the end of your path there is only one way on.",
      set: [[514,1]] },
    // 207
    { hint: "From the end of your path there is only one way on.",
      set: [[515,1]] },
    // 208
    { hint: "From the end of your path there is only one way on.",
      set: [[540,1]] },
    // 209
    { hint: "From the end of your path there is only one way on.",
      set: [[541,1]] },
    // 210
    { hint: "From the end of your path there is only one way on.",
      set: [[542,1]] },
    // 211
    { hint: "From the end of your path there is only one way on.",
      set: [[567,1]] },
    // 212
    { hint: "From the end of your path there is only one way on.",
      set: [[568,1]] },
    // 213
    { hint: "From the end of your path there is only one way on.",
      set: [[569,1]] },
    // 214
    { hint: "From the end of your path there is only one way on.",
      set: [[570,1]] },
    // 215
    { hint: "From the end of your path there is only one way on.",
      set: [[595,1]] },
    // 216
    { hint: "From the end of your path there is only one way on.",
      set: [[594,1]] },
    // 217
    { hint: "From the end of your path there is only one way on.",
      set: [[593,1]] },
    // 218
    { hint: "From the end of your path there is only one way on.",
      set: [[592,1]] },
    // 219
    { hint: "From the end of your path there is only one way on.",
      set: [[591,1]] },
    // 220
    { hint: "From the end of your path there is only one way on.",
      set: [[616,1]] },
    // 221
    { hint: "From the end of your path the way splits. The other branch ends in dead ends, so the path goes this way.",
      set: [[617,1]] },
    // 222
    { hint: "From the end of your path there is only one way on.",
      set: [[618,1]] },
    // 223
    { hint: "From the end of your path there is only one way on.",
      set: [[619,1]] },
    // 224
    { hint: "From the end of your path there is only one way on.",
      set: [[620,1]] },
    // 225
    { hint: "From the end of your path there is only one way on.",
      set: [[621,1]] },
    // 226
    { hint: "From the end of your path there is only one way on.",
      set: [[622,1]] },
    // 227
    { hint: "From the end of your path there is only one way on.",
      set: [[623,1]] },
    // 228
    { hint: "From the end of your path there is only one way on.",
      set: [[598,1]] },
    // 229
    { hint: "From the end of your path there is only one way on.",
      set: [[599,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
