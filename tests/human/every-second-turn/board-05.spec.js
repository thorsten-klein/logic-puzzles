// Every Second Turn, board 05 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('every-second-turn', 5, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZXZlcnktc2Vjb25kLXR1cm4iLCJkIjp7Im4iOjEwLCJvIjoiMTAxMDAwMDAwMDAwMDAwMDEwMDEwMTAwMTAwMTAwMDAwMTAwMDAwMTAxMDAwMTAwMDAwMDEwMDAwMDEwMTAwMDAwMTAwMDAwMDAwMDAwMDAwMTAxMDAwMTAwMDAwMDAxMDAwMSIsImUiOiIxMzQsMTE1In19',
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
    { hint: "Suppose B1–C1 gets a line.\nNow the loop does not turn exactly once between the circle at A1 and the next. So B1–C1 gets a cross.",
      set: [[1,2]] },
    // 6
    { hint: "The line must go on, and this is its only way out.",
      set: [[91,1]] },
    // 7
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[2,1],[92,1]] },
    // 8
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[9,2]] },
    // 9
    { hint: "The line must go on, and this is its only way out.",
      set: [[100,1]] },
    // 10
    { hint: "Suppose B2–C2 gets a line.\nNow the loop does not turn exactly once between the circle at A1 and the next. So B2–C2 gets a cross.",
      set: [[10,2]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[101,1]] },
    // 12
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[18,2]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[110,1]] },
    // 14
    { hint: "Suppose I2–J2 gets a cross.\nNow the loop can not turn on the circle at J2. So I2–J2 gets a line.",
      set: [[17,1]] },
    // 15
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[109,2]] },
    // 16
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[26,1],[119,1]] },
    // 17
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[98,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[7,1]] },
    // 19
    { hint: "Suppose B3–C3 gets a cross.\nNow the loop can not turn on the circle at B3. So B3–C3 gets a line.",
      set: [[19,1]] },
    // 20
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[111,2]] },
    // 21
    { hint: "Suppose I4–J4 gets a cross.\nNow the loop can not turn on the circle at J4. So I4–J4 gets a line.",
      set: [[35,1]] },
    // 22
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[129,2]] },
    // 23
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[44,1],[139,1]] },
    // 24
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[118,2]] },
    // 25
    { hint: "Suppose I6–J6 gets a line.\nNow the loop does not turn exactly once between the circle at I6 and the next. So I6–J6 gets a cross.",
      set: [[53,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[149,1]] },
    // 27
    { hint: "Suppose A9–B9 gets a line.\nNow the loop does not turn exactly once between the circle at B9 and the next. So A9–B9 gets a cross.",
      set: [[72,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[160,1]] },
    // 29
    { hint: "Suppose H1–H2 gets a line.\nNow the loop does not turn exactly once between the circle at J2 and the next. So H1–H2 gets a cross.",
      set: [[97,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
    // 31
    { hint: "Suppose G1–G2 gets a line.\nNow the loop does not turn exactly once between the circle at G2 and the next. So G1–G2 gets a cross.",
      set: [[96,2]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
    // 33
    { hint: "Suppose F1–F2 gets a line.\nNow the loop does not turn exactly once between the circle at J2 and the next. So F1–F2 gets a cross.",
      set: [[95,2]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[4,1]] },
    // 35
    { hint: "Suppose E1–E2 gets a line.\nNow the loop does not turn exactly once between the circle at J2 and the next. So E1–E2 gets a cross.",
      set: [[94,2]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 37
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[93,2]] },
    // 38
    { hint: "Suppose I2–I3 gets a line.\nNow the loop does not turn exactly once between the circle at J2 and the next. So I2–I3 gets a cross.",
      set: [[108,2]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[16,1]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[25,1]] },
    // 41
    { hint: "Suppose G2–H2 gets a line.\nNow the loop does not turn exactly once between the circle at G2 and the next. So G2–H2 gets a cross.",
      set: [[15,2]] },
    // 42
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[14,1],[106,1]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[107,1]] },
    // 44
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[24,2],[117,2]] },
    // 45
    { hint: "Suppose F3–G3 gets a line.\nNow the loop does not turn exactly once between the circle at G2 and the next. So F3–G3 gets a cross.",
      set: [[23,2]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[116,1]] },
    // 47
    { hint: "Suppose F4–G4 gets a line.\nNow the loop does not turn exactly once between the circle at G2 and the next. So F4–G4 gets a cross.",
      set: [[32,2]] },
    // 48
    { hint: "Suppose I4–I5 gets a line.\nNow the loop does not turn exactly once between the circle at J4 and the next. So I4–I5 gets a cross.",
      set: [[128,2]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[34,1]] },
    // 50
    { hint: "Suppose I5–I6 gets a line.\nNow the loop does not turn exactly once between the circle at I6 and the next. So I5–I6 gets a cross.",
      set: [[138,2]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 52
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[52,1],[148,1]] },
    // 53
    { hint: "Suppose I7–J7 gets a line.\nNow the loop does not turn exactly once between the circle at I6 and the next. So I7–J7 gets a cross.",
      set: [[62,2]] },
    // 54
    { hint: "The line must go on, and this is its only way out.",
      set: [[159,1]] },
    // 55
    { hint: "Suppose H4–H5 gets a line.\nNow the loop does not turn exactly once between the circle at J4 and the next. So H4–H5 gets a cross.",
      set: [[127,2]] },
    // 56
    { hint: "The line must go on, and this is its only way out.",
      set: [[33,1]] },
    // 57
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[126,2]] },
    // 58
    { hint: "Suppose H5–H6 gets a line.\nNow the loop does not turn exactly once between the circle at I6 and the next. So H5–H6 gets a cross.",
      set: [[137,2]] },
    // 59
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 60
    { hint: "Suppose B9–B10 gets a line.\nNow the loop does not turn exactly once between the circle at B9 and the next. So B9–B10 gets a cross.",
      set: [[171,2]] },
    // 61
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[73,1],[161,1]] },
    // 62
    { hint: "The line must go on, and this is its only way out.",
      set: [[82,1]] },
    // 63
    { hint: "Suppose A8–B8 gets a line.\nNow the loop does not turn exactly once between the circle at B9 and the next. So A8–B8 gets a cross.",
      set: [[63,2]] },
    // 64
    { hint: "The line must go on, and this is its only way out.",
      set: [[150,1]] },
    // 65
    { hint: "Suppose A7–B7 gets a cross.\nNow the loop can not turn on the circle at A7. So A7–B7 gets a line.",
      set: [[54,1]] },
    // 66
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[140,2]] },
    // 67
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[45,1],[130,1]] },
    // 68
    { hint: "Suppose A5–B5 gets a line.\nNow the loop does not turn exactly once between the circle at B5 and the next. So A5–B5 gets a cross.",
      set: [[36,2]] },
    // 69
    { hint: "The line must go on, and this is its only way out.",
      set: [[120,1]] },
    // 70
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[27,2]] },
    // 71
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[28,1],[121,1]] },
    // 72
    { hint: "Suppose B5–C5 gets a cross.\nNow the loop can not turn on the circle at B5. So B5–C5 gets a line.",
      set: [[37,1]] },
    // 73
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[131,2]] },
    // 74
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[122,2]] },
    // 75
    { hint: "Suppose C9–D9 gets a line.\nNow the loop does not turn exactly once between the circle at B9 and the next. So C9–D9 gets a cross.",
      set: [[74,2]] },
    // 76
    { hint: "Suppose C3–C4 gets a line.\nNow the loop does not turn exactly once between the circle at B3 and the next. So C3–C4 gets a cross.",
      set: [[112,2]] },
    // 77
    { hint: "The line must go on, and this is its only way out.",
      set: [[29,1]] },
    // 78
    { hint: "Suppose D4–E4 gets a line.\nNow the loop can not turn on the circle at D4. So D4–E4 gets a cross.",
      set: [[30,2]] },
    // 79
    { hint: "Suppose B6–B7 gets a line.\nNow the loop does not turn exactly once between the circle at A1 and the next. So B6–B7 gets a cross.",
      set: [[141,2]] },
    // 80
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
    // 81
    { hint: "Suppose C6–D6 gets a line.\nNow the loop can not turn on the circle at C6. So C6–D6 gets a cross.",
      set: [[47,2]] },
    // 82
    { hint: "Suppose C9–C10 gets a line.\nNow the loop does not turn exactly once between the circle at A7 and the next. So C9–C10 gets a cross.",
      set: [[172,2]] },
    // 83
    { hint: "The line must go on, and this is its only way out.",
      set: [[162,1]] },
    // 84
    { hint: "The line must go on, and this is its only way out.",
      set: [[83,1]] },
    // 85
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[64,2]] },
    // 86
    { hint: "The line must go on, and this is its only way out.",
      set: [[151,1]] },
    // 87
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[55,2]] },
    // 88
    { hint: "Suppose C8–D8 gets a line.\nNow the loop does not turn exactly once between the circle at B9 and the next. So C8–D8 gets a cross.",
      set: [[65,2]] },
    // 89
    { hint: "The line must go on, and this is its only way out.",
      set: [[152,1]] },
    // 90
    { hint: "Suppose C7–D7 gets a line.\nNow the loop does not turn exactly once between the circle at B9 and the next. So C7–D7 gets a cross.",
      set: [[56,2]] },
    // 91
    { hint: "The line must go on, and this is its only way out.",
      set: [[142,1]] },
    // 92
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[132,2]] },
    // 93
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
    // 94
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[123,2]] },
    // 95
    { hint: "The line must go on, and this is its only way out.",
      set: [[113,1]] },
    // 96
    { hint: "Suppose D9–D10 gets a line.\nNow the loop does not turn exactly once between the circle at A7 and the next. So D9–D10 gets a cross.",
      set: [[173,2]] },
    // 97
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[75,1],[163,1]] },
    // 98
    { hint: "The line must go on, and this is its only way out.",
      set: [[84,1]] },
    // 99
    { hint: "Suppose E9–E10 gets a line.\nNow the loop does not turn exactly once between the circle at A7 and the next. So E9–E10 gets a cross.",
      set: [[174,2]] },
    // 100
    { hint: "The line must go on, and this is its only way out.",
      set: [[85,1]] },
    // 101
    { hint: "Suppose F10–G10 gets a line.\nNow the loop can not turn on the circle at F10. So F10–G10 gets a cross.",
      set: [[86,2]] },
    // 102
    { hint: "The line must go on, and this is its only way out.",
      set: [[175,1]] },
    // 103
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[87,1],[176,1]] },
    // 104
    { hint: "Suppose F9–G9 gets a line.\nNow the loop does not turn exactly once between the circle at F10 and the next. So F9–G9 gets a cross.",
      set: [[77,2]] },
    // 105
    { hint: "Suppose G9–H9 gets a line.\nNow the loop does not turn exactly once between the circle at H9 and the next. So G9–H9 gets a cross.",
      set: [[78,2]] },
    // 106
    { hint: "The line must go on, and this is its only way out.",
      set: [[166,1]] },
    // 107
    { hint: "Suppose H9–H10 gets a line.\nNow the loop does not turn exactly once between the circle at H9 and the next. So H9–H10 gets a cross.",
      set: [[177,2]] },
    // 108
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[79,1],[167,1]] },
    // 109
    { hint: "The line must go on, and this is its only way out.",
      set: [[88,1]] },
    // 110
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[178,2]] },
    // 111
    { hint: "Suppose F8–G8 gets a line.\nNow the loop does not turn exactly once between the circle at J10 and the next. So F8–G8 gets a cross.",
      set: [[68,2]] },
    // 112
    { hint: "Suppose G8–H8 gets a line.\nNow the loop does not turn exactly once between the circle at H9 and the next. So G8–H8 gets a cross.",
      set: [[69,2]] },
    // 113
    { hint: "The line must go on, and this is its only way out.",
      set: [[156,1]] },
    // 114
    { hint: "Suppose G6–G7 gets a line.\nNow the loop can not turn on the circle at G7. So G6–G7 gets a cross.",
      set: [[146,2]] },
    // 115
    { hint: "Suppose D2–E2 gets a cross.\nThen D2–D3 and C2–D2 get a line: the loop must pass through the cell at D2, and only these sides are open.\nNow the loop does not turn exactly once between the circle at C1 and the next. So D2–E2 gets a line.",
      set: [[12,1]] },
    // 116
    { hint: "Suppose F6–G6 gets a cross.\nThen G5–G6 and G6–H6 get a line: the loop must pass through the cell at G6, and only these sides are open.\nNow the loop does not turn exactly once between the circle at I6 and the next. So F6–G6 gets a line.",
      set: [[50,1]] },
    // 117
    { hint: "Suppose E4–E5 gets a cross.\nThen E3–E4 and E4–F4 get a line: the loop must pass through the cell at E4, and only these sides are open.\nNow the loop does not turn exactly once between the circle at E3 and the next. So E4–E5 gets a line.",
      set: [[124,1]] },
    // 118
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[39,2],[40,2]] },
    // 119
    { hint: "The line must go on, and this is its only way out.",
      set: [[133,1]] },
    // 120
    { hint: "Suppose D6–E6 gets a line.\nNow the loop does not turn exactly once between the circle at B5 and the next. So D6–E6 gets a cross.",
      set: [[48,2]] },
    // 121
    { hint: "The line must go on, and this is its only way out.",
      set: [[143,1]] },
    // 122
    { hint: "Suppose D7–E7 gets a line.\nNow the loop does not turn exactly once between the circle at B5 and the next. So D7–E7 gets a cross.",
      set: [[57,2]] },
    // 123
    { hint: "The line must go on, and this is its only way out.",
      set: [[153,1]] },
    // 124
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[66,2]] },
    // 125
    { hint: "Suppose F5–G5 gets a cross.\nThen F4–F5 and F5–F6 get a line: the loop must pass through the cell at F5, and only these sides are open.\nNow the loop can not turn on the circle at F5. So F5–G5 gets a line.",
      set: [[41,1]] },
    // 126
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[136,2]] },
    // 127
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
    // 128
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[147,2]] },
    // 129
    { hint: "Suppose I8–J8 gets a line.\nNow the loop does not turn exactly once between the circle at F5 and the next. So I8–J8 gets a cross.",
      set: [[71,2]] },
    // 130
    { hint: "The line must go on, and this is its only way out.",
      set: [[169,1]] },
    // 131
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[80,2]] },
    // 132
    { hint: "The line must go on, and this is its only way out.",
      set: [[168,1]] },
    // 133
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[70,2]] },
    // 134
    { hint: "The line must go on, and this is its only way out.",
      set: [[157,1]] },
    // 135
    { hint: "The line must go on, and this is its only way out.",
      set: [[158,1]] },
    // 136
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[61,2]] },
    // 137
    { hint: "The line must go on, and this is its only way out.",
      set: [[60,1]] },
    // 138
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[59,2]] },
    // 139
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[135,2]] },
    // 140
    { hint: "The line must go on, and this is its only way out.",
      set: [[125,1]] },
    // 141
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2]] },
    // 142
    { hint: "The line must go on, and this is its only way out.",
      set: [[114,1]] },
    // 143
    { hint: "Suppose E2–E3 gets a line.\nNow the loop can not turn on the circle at E3. So E2–E3 gets a cross.",
      set: [[104,2]] },
    // 144
    { hint: "The line must go on, and this is its only way out.",
      set: [[13,1]] },
    // 145
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[105,2]] },
    // 146
    { hint: "The line must go on, and this is its only way out.",
      set: [[22,1]] },
    // 147
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[21,2]] },
    // 148
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[11,2]] },
    // 149
    { hint: "The line must go on, and this is its only way out.",
      set: [[102,1]] },
    // 150
    { hint: "The line must go on, and this is its only way out.",
      set: [[103,1]] },
    // 151
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[20,2]] },
    // 152
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[49,2]] },
    // 153
    { hint: "The line must go on, and this is its only way out.",
      set: [[144,1]] },
    // 154
    { hint: "The line must go on, and this is its only way out.",
      set: [[145,1]] },
    // 155
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[58,2]] },
    // 156
    { hint: "The line must go on, and this is its only way out.",
      set: [[154,1]] },
    // 157
    { hint: "The line must go on, and this is its only way out.",
      set: [[155,1]] },
    // 158
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[67,2]] },
    // 159
    { hint: "The line must go on, and this is its only way out.",
      set: [[164,1]] },
    // 160
    { hint: "The line must go on, and this is its only way out.",
      set: [[165,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
