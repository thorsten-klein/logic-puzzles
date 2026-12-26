// Link-a-Pix, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('link-a-pix', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoibGluay1hLXBpeCIsImQiOnsibiI6MTAsImciOiI0Li40My4zMS4uMy4zMi4uLjU1LjMuMzI2Li4uNTUuLjQxNi4yLjUxNDIyMy4zMi4uNS4uLjUuMzI0MjI1MzYxMzIyLjQxMy4uLi4yNC4uMTMuMzUuLjM0LjU1Li4uNjM1Li4uIiwicHJlc2V0IjoiMDAwMDEwMDAwMTEwMDEwMTAyMDAwMDAwMDAwMDAwMDAwMDEwMDAwMDEwMDAwMDAwMDAwMDAwMDAwMDAwMDIwMTAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[3,2],[94,2]] },
    // 2
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[90,2],[100,2]] },
    // 3
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[0,1]] },
    // 4
    { hint: "This cell already has two lines.",
      set: [[91,2],[101,2]] },
    // 5
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 6
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[11,2],[92,2],[102,2]] },
    // 7
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 8
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[93,2]] },
    // 9
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[16,2],[97,2],[107,2]] },
    // 10
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[35,2],[118,2],[128,2]] },
    // 11
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[41,2],[125,2],[135,2]] },
    // 12
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[150,2],[160,2]] },
    // 13
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[6,2],[7,2]] },
    // 14
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[29,2],[30,2],[113,2],[123,2]] },
    // 15
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[119,2],[129,2]] },
    // 16
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[56,2],[57,2],[143,2],[153,2]] },
    // 17
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[62,2],[149,2],[159,2]] },
    // 18
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[71,2],[169,2]] },
    // 19
    { hint: "A line here would join two different numbers.",
      set: [[20,2]] },
    // 20
    { hint: "A line here would join two different numbers.",
      set: [[21,2]] },
    // 21
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[103,1]] },
    // 22
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[12,2]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[104,1]] },
    // 24
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[22,2],[114,2]] },
    // 25
    { hint: "A line here would join two different numbers.",
      set: [[14,2]] },
    // 26
    { hint: "A line here would join two different numbers.",
      set: [[33,2]] },
    // 27
    { hint: "A line here would join two different numbers.",
      set: [[36,2]] },
    // 28
    { hint: "A line here would join two different numbers.",
      set: [[38,2]] },
    // 29
    { hint: "A line here would join two different numbers.",
      set: [[50,2]] },
    // 30
    { hint: "A line here would join two different numbers.",
      set: [[51,2]] },
    // 31
    { hint: "A line here would join two different numbers.",
      set: [[52,2]] },
    // 32
    { hint: "A line here would join two different numbers.",
      set: [[54,2]] },
    // 33
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[140,1]] },
    // 34
    { hint: "A line here would join two different numbers.",
      set: [[55,2]] },
    // 35
    { hint: "A line here would join two different numbers.",
      set: [[58,2]] },
    // 36
    { hint: "A line here would join two different numbers.",
      set: [[68,2]] },
    // 37
    { hint: "A line here would join two different numbers.",
      set: [[74,2]] },
    // 38
    { hint: "A line here would join two different numbers.",
      set: [[78,2]] },
    // 39
    { hint: "A line here would join two different numbers.",
      set: [[85,2]] },
    // 40
    { hint: "A line here would join two different numbers.",
      set: [[86,2]] },
    // 41
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[175,1]] },
    // 42
    { hint: "A line here would join two different numbers.",
      set: [[95,2]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
    // 44
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[96,2]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[105,1]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[106,1]] },
    // 47
    { hint: "A line here would join two different numbers.",
      set: [[23,2]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[115,1]] },
    // 49
    { hint: "A line here would join two different numbers.",
      set: [[32,2]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[31,1]] },
    // 51
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[124,2]] },
    // 52
    { hint: "A line here would join two different numbers.",
      set: [[112,2]] },
    // 53
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[19,1]] },
    // 54
    { hint: "A line here would join two different numbers.",
      set: [[116,2]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[24,1]] },
    // 56
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[126,1]] },
    // 57
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[42,2],[136,2]] },
    // 58
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[146,1]] },
    // 59
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[59,2],[60,2],[156,2]] },
    // 60
    { hint: "A line here would join two different numbers.",
      set: [[122,2]] },
    // 61
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[28,1]] },
    // 62
    { hint: "A line here would join two different numbers.",
      set: [[111,2]] },
    // 63
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
    // 64
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[110,2]] },
    // 65
    { hint: "A line here would join two different numbers.",
      set: [[121,2]] },
    // 66
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 67
    { hint: "The line must go on, and this is its only way out.",
      set: [[120,1]] },
    // 68
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[130,2]] },
    // 69
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 70
    { hint: "A line here would join two different numbers.",
      set: [[131,2]] },
    // 71
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[37,1]] },
    // 72
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[132,2]] },
    // 73
    { hint: "A line here would join two different numbers.",
      set: [[133,2]] },
    // 74
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[39,1]] },
    // 75
    { hint: "This cell already has two lines.",
      set: [[134,2]] },
    // 76
    { hint: "A line here would join two different numbers.",
      set: [[139,2]] },
    // 77
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[44,1]] },
    // 78
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[53,1]] },
    // 79
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[138,2],[148,2]] },
    // 80
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 81
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[158,1]] },
    // 82
    { hint: "A line here would join two different numbers.",
      set: [[137,2]] },
    // 83
    { hint: "The line must go on, and this is its only way out.",
      set: [[127,1]] },
    // 84
    { hint: "This cell already has two lines.",
      set: [[117,2]] },
    // 85
    { hint: "The line must go on, and this is its only way out.",
      set: [[25,1]] },
    // 86
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[26,2],[108,2]] },
    // 87
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[98,1]] },
    // 88
    { hint: "The line must go on, and this is its only way out.",
      set: [[8,1]] },
    // 89
    { hint: "The line must go on, and this is its only way out.",
      set: [[99,1]] },
    // 90
    { hint: "The line must go on, and this is its only way out.",
      set: [[109,1]] },
    // 91
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[147,1]] },
    // 92
    { hint: "The line must go on, and this is its only way out.",
      set: [[157,1]] },
    // 93
    { hint: "A line here would join two different numbers.",
      set: [[141,2]] },
    // 94
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
    // 95
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[151,1]] },
    // 96
    { hint: "This cell already has two lines.",
      set: [[64,2],[161,2]] },
    // 97
    { hint: "A line here would join two different numbers.",
      set: [[142,2]] },
    // 98
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 99
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[48,2]] },
    // 100
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[152,1]] },
    // 101
    { hint: "A line here would join two different numbers.",
      set: [[145,2]] },
    // 102
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[49,1]] },
    // 103
    { hint: "The line must go on, and this is its only way out.",
      set: [[144,1]] },
    // 104
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[154,2]] },
    // 105
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[155,1]] },
    // 106
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[67,2],[165,2]] },
    // 107
    { hint: "A line here would join two different numbers.",
      set: [[162,2]] },
    // 108
    { hint: "The line must go on, and this is its only way out.",
      set: [[65,1]] },
    // 109
    { hint: "A line here would join two different numbers.",
      set: [[163,2]] },
    // 110
    { hint: "The line must go on, and this is its only way out.",
      set: [[66,1]] },
    // 111
    { hint: "The line must go on, and this is its only way out.",
      set: [[164,1]] },
    // 112
    { hint: "A line here would join two different numbers.",
      set: [[75,2]] },
    // 113
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[173,1]] },
    // 114
    { hint: "A line here would join two different numbers.",
      set: [[76,2]] },
    // 115
    { hint: "The line must go on, and this is its only way out.",
      set: [[174,1]] },
    // 116
    { hint: "The line must go on, and this is its only way out.",
      set: [[77,1]] },
    // 117
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[166,2],[176,2]] },
    // 118
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[69,1]] },
    // 119
    { hint: "This cell already has two lines.",
      set: [[70,2],[167,2]] },
    // 120
    { hint: "The line must go on, and this is its only way out.",
      set: [[168,1]] },
    // 121
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[84,2]] },
    // 122
    { hint: "The line must go on, and this is its only way out.",
      set: [[83,1]] },
    // 123
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[87,1]] },
    // 124
    { hint: "A line here would join two different numbers.",
      set: [[80,2]] },
    // 125
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[179,1]] },
    // 126
    { hint: "The line must go on, and this is its only way out.",
      set: [[89,1]] },
    // 127
    { hint: "A line here would join two different numbers.",
      set: [[170,2]] },
    // 128
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[72,1]] },
    // 129
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[81,1]] },
    // 130
    { hint: "A line here would join two different numbers.",
      set: [[171,2]] },
    // 131
    { hint: "The line must go on, and this is its only way out.",
      set: [[73,1]] },
    // 132
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[172,2]] },
    // 133
    { hint: "The line must go on, and this is its only way out.",
      set: [[82,1]] },
    // 134
    { hint: "A line here would join two different numbers.",
      set: [[177,2]] },
    // 135
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[79,1]] },
    // 136
    { hint: "This cell already has two lines.",
      set: [[178,2]] },
    // 137
    { hint: "The line must go on, and this is its only way out.",
      set: [[88,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
