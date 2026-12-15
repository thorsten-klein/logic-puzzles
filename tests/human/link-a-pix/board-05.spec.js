// Link-a-Pix, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('link-a-pix', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoibGluay1hLXBpeCIsImQiOnsibiI6MTAsImciOiIuLjIyMTEuLi41NDQ0NjYuLjY2LjQuLi4uLi41Li4zMS4uLjEuNi4zLjM0NC42NTEzNjYuLi4uMS4uLi40MjI1Ni4uNDQuLi40Li41MTYuLjMuMTUuMjI0Li4xMzMuMzEuMTE0In19',
  steps: [
    // 1
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[3,2],[4,2],[94,2]] },
    // 2
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[5,2],[95,2]] },
    // 3
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[27,2],[28,2],[111,2],[121,2]] },
    // 4
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[31,2],[32,2],[115,2],[125,2]] },
    // 5
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[42,2],[43,2],[127,2],[137,2]] },
    // 6
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[49,2],[50,2],[135,2],[145,2]] },
    // 7
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[68,2],[69,2],[156,2],[166,2]] },
    // 8
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[73,2],[74,2],[162,2],[172,2]] },
    // 9
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[81,2],[170,2]] },
    // 10
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[85,2],[86,2],[175,2]] },
    // 11
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[87,2],[88,2],[177,2]] },
    // 12
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[176,2]] },
    // 13
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[89,2],[178,2]] },
    // 14
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[179,1]] },
    // 15
    { hint: "A line here would join two different numbers.",
      set: [[11,2]] },
    // 16
    { hint: "A line here would join two different numbers.",
      set: [[37,2]] },
    // 17
    { hint: "A line here would join two different numbers.",
      set: [[41,2]] },
    // 18
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[40,1]] },
    // 19
    { hint: "A line here would join two different numbers.",
      set: [[39,2]] },
    // 20
    { hint: "A line here would join two different numbers.",
      set: [[44,2]] },
    // 21
    { hint: "A line here would join two different numbers.",
      set: [[54,2]] },
    // 22
    { hint: "A line here would join two different numbers.",
      set: [[56,2]] },
    // 23
    { hint: "A line here would join two different numbers.",
      set: [[57,2]] },
    // 24
    { hint: "A line here would join two different numbers.",
      set: [[78,2]] },
    // 25
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[77,1]] },
    // 26
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[76,2],[165,2]] },
    // 27
    { hint: "A line here would join two different numbers.",
      set: [[92,2]] },
    // 28
    { hint: "A line here would join two different numbers.",
      set: [[93,2]] },
    // 29
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[2,1]] },
    // 30
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[1,2]] },
    // 31
    { hint: "A line here would join two different numbers.",
      set: [[107,2]] },
    // 32
    { hint: "A line here would join two different numbers.",
      set: [[110,2]] },
    // 33
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[120,1]] },
    // 34
    { hint: "A line here would join two different numbers.",
      set: [[117,2]] },
    // 35
    { hint: "A line here would join two different numbers.",
      set: [[129,2]] },
    // 36
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[139,1]] },
    // 37
    { hint: "A line here would join two different numbers.",
      set: [[130,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 39
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[131,2]] },
    // 40
    { hint: "A line here would join two different numbers.",
      set: [[140,2]] },
    // 41
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[45,1]] },
    // 42
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[150,1]] },
    // 43
    { hint: "A line here would join two different numbers.",
      set: [[141,2]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
    // 45
    { hint: "A line here would join two different numbers.",
      set: [[132,2]] },
    // 46
    { hint: "A line here would join two different numbers.",
      set: [[142,2]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 48
    { hint: "A line here would join two different numbers.",
      set: [[133,2]] },
    // 49
    { hint: "A line here would join two different numbers.",
      set: [[143,2]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 51
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[153,1]] },
    // 52
    { hint: "A line here would join two different numbers.",
      set: [[65,2]] },
    // 53
    { hint: "A line here would join two different numbers.",
      set: [[152,2]] },
    // 54
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[55,1]] },
    // 55
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[151,2]] },
    // 56
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[64,1]] },
    // 57
    { hint: "A line here would join two different numbers.",
      set: [[157,2]] },
    // 58
    { hint: "A line here would join two different numbers.",
      set: [[160,2]] },
    // 59
    { hint: "The line must go on, and this is its only way out.",
      set: [[63,1]] },
    // 60
    { hint: "This cell already has two lines.",
      set: [[161,2]] },
    // 61
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[72,1]] },
    // 62
    { hint: "The line must go on, and this is its only way out.",
      set: [[171,1]] },
    // 63
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[82,2]] },
    // 64
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[83,1]] },
    // 65
    { hint: "A line here would join two different numbers.",
      set: [[167,2]] },
    // 66
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[70,1]] },
    // 67
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[79,1]] },
    // 68
    { hint: "A line here would join two different numbers.",
      set: [[158,2]] },
    // 69
    { hint: "A line here would join two different numbers.",
      set: [[168,2]] },
    // 70
    { hint: "The line must go on, and this is its only way out.",
      set: [[71,1]] },
    // 71
    { hint: "The line must go on, and this is its only way out.",
      set: [[80,1]] },
    // 72
    { hint: "This cell already has two lines.",
      set: [[169,2]] },
    // 73
    { hint: "The line must go on, and this is its only way out.",
      set: [[159,1]] },
    // 74
    { hint: "A line here would join two different numbers.",
      set: [[62,2]] },
    // 75
    { hint: "The line must go on, and this is its only way out.",
      set: [[149,1]] },
    // 76
    { hint: "This cell already has two lines.",
      set: [[53,2]] },
    // 77
    { hint: "A line here would join two different numbers.",
      set: [[173,2]] },
    // 78
    { hint: "The line must go on, and this is its only way out.",
      set: [[84,1]] },
    // 79
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[174,2]] },
    // 80
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[8,2]] },
    // 81
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[99,1]] },
    // 82
    { hint: "A line here would join two different numbers.",
      set: [[17,2]] },
    // 83
    { hint: "The line must go on, and this is its only way out.",
      set: [[109,1]] },
    // 84
    { hint: "A line here would join two different numbers.",
      set: [[119,2]] },
    // 85
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 86
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[35,1]] },
    // 87
    { hint: "A line here would join two different numbers.",
      set: [[34,2]] },
    // 88
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[33,1]] },
    // 89
    { hint: "A line here would join two different numbers.",
      set: [[108,2]] },
    // 90
    { hint: "A line here would join two different numbers.",
      set: [[118,2]] },
    // 91
    { hint: "The line must go on, and this is its only way out.",
      set: [[25,1]] },
    // 92
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[24,2]] },
    // 93
    { hint: "The line must go on, and this is its only way out.",
      set: [[128,1]] },
    // 94
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[138,2]] },
    // 95
    { hint: "A line here would join two different numbers.",
      set: [[126,2]] },
    // 96
    { hint: "The line must go on, and this is its only way out.",
      set: [[116,1]] },
    // 97
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[136,1]] },
    // 98
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[7,1]] },
    // 99
    { hint: "The line must go on, and this is its only way out.",
      set: [[98,1]] },
    // 100
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[16,2]] },
    // 101
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[6,1]] },
    // 102
    { hint: "The line must go on, and this is its only way out.",
      set: [[96,1]] },
    // 103
    { hint: "This cell already has two lines.",
      set: [[97,2]] },
    // 104
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[15,1]] },
    // 105
    { hint: "This cell already has two lines.",
      set: [[14,2],[106,2]] },
    // 106
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 107
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 108
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[0,1]] },
    // 109
    { hint: "The line must go on, and this is its only way out.",
      set: [[90,1]] },
    // 110
    { hint: "The line must go on, and this is its only way out.",
      set: [[91,1]] },
    // 111
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[100,2]] },
    // 112
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[10,2],[101,2]] },
    // 113
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[102,1]] },
    // 114
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[18,1]] },
    // 115
    { hint: "The line must go on, and this is its only way out.",
      set: [[19,1]] },
    // 116
    { hint: "This cell already has two lines.",
      set: [[20,2],[112,2]] },
    // 117
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[12,2]] },
    // 118
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[103,1]] },
    // 119
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[13,1]] },
    // 120
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[104,2]] },
    // 121
    { hint: "The line must go on, and this is its only way out.",
      set: [[105,1]] },
    // 122
    { hint: "This cell already has two lines.",
      set: [[22,2]] },
    // 123
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[21,1]] },
    // 124
    { hint: "This cell already has two lines.",
      set: [[113,2]] },
    // 125
    { hint: "The line must go on, and this is its only way out.",
      set: [[114,1]] },
    // 126
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[29,1]] },
    // 127
    { hint: "The line must go on, and this is its only way out.",
      set: [[122,1]] },
    // 128
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[38,2]] },
    // 129
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[123,1]] },
    // 130
    { hint: "This cell already has two lines.",
      set: [[30,2]] },
    // 131
    { hint: "The line must go on, and this is its only way out.",
      set: [[124,1]] },
    // 132
    { hint: "This cell already has two lines.",
      set: [[134,2]] },
    // 133
    { hint: "The line must go on, and this is its only way out.",
      set: [[144,1]] },
    // 134
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[58,2],[154,2]] },
    // 135
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[51,2]] },
    // 136
    { hint: "The line must go on, and this is its only way out.",
      set: [[146,1]] },
    // 137
    { hint: "A line here would join two different numbers.",
      set: [[60,2]] },
    // 138
    { hint: "The line must go on, and this is its only way out.",
      set: [[59,1]] },
    // 139
    { hint: "The line must go on, and this is its only way out.",
      set: [[155,1]] },
    // 140
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[67,2]] },
    // 141
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[52,1]] },
    // 142
    { hint: "The line must go on, and this is its only way out.",
      set: [[147,1]] },
    // 143
    { hint: "The line must go on, and this is its only way out.",
      set: [[148,1]] },
    // 144
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[61,2]] },
    // 145
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[66,1]] },
    // 146
    { hint: "This cell already has two lines.",
      set: [[163,2]] },
    // 147
    { hint: "The line must go on, and this is its only way out.",
      set: [[164,1]] },
    // 148
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[75,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
