// Link-a-Pix, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('link-a-pix', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoibGluay1hLXBpeCIsImQiOnsibiI6OSwiZyI6IjEyMTMuMTEuMTUyMy4zNi4uMy4yMjMyMi4zMS4uMTEzLi4xMzM1MTMuNjEzLi40MjI0LjYxMzMuNS4zLi4uLjQuLjM0NDEuMzUuLjEuLjQuNiJ9fQ',
  steps: [
    // 1
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[0,2],[72,2]] },
    // 2
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[1,2],[2,2],[74,2]] },
    // 3
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[73,1]] },
    // 4
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[8,2],[9,2],[82,2]] },
    // 5
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[81,1]] },
    // 6
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[4,2],[5,2],[77,2]] },
    // 7
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[6,2],[78,2]] },
    // 8
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[7,2],[80,2]] },
    // 9
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[79,2]] },
    // 10
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[23,2],[89,2],[98,2]] },
    // 11
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[15,1]] },
    // 12
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[25,2],[26,2],[92,2],[101,2]] },
    // 13
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[27,2],[93,2],[102,2]] },
    // 14
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[30,2],[31,2],[97,2],[106,2]] },
    // 15
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[107,1]] },
    // 16
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[33,2],[34,2],[110,2]] },
    // 17
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[37,2],[38,2],[105,2],[114,2]] },
    // 18
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[46,2],[47,2],[115,2],[124,2]] },
    // 19
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[39,1]] },
    // 20
    { hint: "This cell already has two lines.",
      set: [[116,2]] },
    // 21
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[125,1]] },
    // 22
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[61,2],[62,2],[132,2],[141,2]] },
    // 23
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[66,2],[67,2],[138,2]] },
    // 24
    { hint: "A line here would join two different numbers.",
      set: [[12,2]] },
    // 25
    { hint: "A line here would join two different numbers.",
      set: [[16,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[90,1]] },
    // 27
    { hint: "A line here would join two different numbers.",
      set: [[18,2]] },
    // 28
    { hint: "A line here would join two different numbers.",
      set: [[19,2]] },
    // 29
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[84,1]] },
    // 30
    { hint: "A line here would join two different numbers.",
      set: [[32,2]] },
    // 31
    { hint: "A line here would join two different numbers.",
      set: [[41,2]] },
    // 32
    { hint: "A line here would join two different numbers.",
      set: [[43,2]] },
    // 33
    { hint: "A line here would join two different numbers.",
      set: [[59,2]] },
    // 34
    { hint: "A line here would join two different numbers.",
      set: [[83,2]] },
    // 35
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[10,1]] },
    // 36
    { hint: "This cell already has two lines.",
      set: [[11,2],[75,2]] },
    // 37
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[3,1]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[76,1]] },
    // 39
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[85,2]] },
    // 40
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[17,1]] },
    // 41
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[91,2]] },
    // 42
    { hint: "A line here would join two different numbers.",
      set: [[86,2]] },
    // 43
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[13,1]] },
    // 44
    { hint: "A line here would join two different numbers.",
      set: [[14,2]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[87,1]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[88,1]] },
    // 47
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[22,2]] },
    // 48
    { hint: "A line here would join two different numbers.",
      set: [[21,2]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[96,1]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[29,1]] },
    // 51
    { hint: "A line here would join two different numbers.",
      set: [[28,2]] },
    // 52
    { hint: "A line here would join two different numbers.",
      set: [[94,2]] },
    // 53
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[20,1]] },
    // 54
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[95,2]] },
    // 55
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[103,1]] },
    // 56
    { hint: "The line must go on, and this is its only way out.",
      set: [[104,1]] },
    // 57
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[36,2],[113,2]] },
    // 58
    { hint: "A line here would join two different numbers.",
      set: [[99,2]] },
    // 59
    { hint: "The line must go on, and this is its only way out.",
      set: [[24,1]] },
    // 60
    { hint: "The line must go on, and this is its only way out.",
      set: [[100,1]] },
    // 61
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[108,1]] },
    // 62
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[109,2]] },
    // 63
    { hint: "A line here would join two different numbers.",
      set: [[40,2]] },
    // 64
    { hint: "The line must go on, and this is its only way out.",
      set: [[117,1]] },
    // 65
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[118,1]] },
    // 66
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[48,2],[126,2]] },
    // 67
    { hint: "A line here would join two different numbers.",
      set: [[49,2]] },
    // 68
    { hint: "The line must go on, and this is its only way out.",
      set: [[127,1]] },
    // 69
    { hint: "A line here would join two different numbers.",
      set: [[111,2]] },
    // 70
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[35,1]] },
    // 71
    { hint: "This cell already has two lines.",
      set: [[112,2]] },
    // 72
    { hint: "A line here would join two different numbers.",
      set: [[119,2]] },
    // 73
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[42,1]] },
    // 74
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[120,2]] },
    // 75
    { hint: "A line here would join two different numbers.",
      set: [[121,2]] },
    // 76
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[44,1]] },
    // 77
    { hint: "A line here would join two different numbers.",
      set: [[45,2]] },
    // 78
    { hint: "The line must go on, and this is its only way out.",
      set: [[122,1]] },
    // 79
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[123,1]] },
    // 80
    { hint: "A line here would join two different numbers.",
      set: [[52,2]] },
    // 81
    { hint: "A line here would join two different numbers.",
      set: [[53,2]] },
    // 82
    { hint: "The line must go on, and this is its only way out.",
      set: [[131,1]] },
    // 83
    { hint: "The line must go on, and this is its only way out.",
      set: [[54,1]] },
    // 84
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[60,2],[140,2]] },
    // 85
    { hint: "A line here would join two different numbers.",
      set: [[55,2]] },
    // 86
    { hint: "The line must go on, and this is its only way out.",
      set: [[133,1]] },
    // 87
    { hint: "The line must go on, and this is its only way out.",
      set: [[134,1]] },
    // 88
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[63,2],[143,2]] },
    // 89
    { hint: "The line must go on, and this is its only way out.",
      set: [[142,1]] },
    // 90
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[71,1]] },
    // 91
    { hint: "This cell already has two lines.",
      set: [[70,2]] },
    // 92
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[69,1]] },
    // 93
    { hint: "The line must go on, and this is its only way out.",
      set: [[68,1]] },
    // 94
    { hint: "The line must go on, and this is its only way out.",
      set: [[139,1]] },
    // 95
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[130,2]] },
    // 96
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[51,1]] },
    // 97
    { hint: "A line here would join two different numbers.",
      set: [[50,2]] },
    // 98
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[128,1]] },
    // 99
    { hint: "The line must go on, and this is its only way out.",
      set: [[129,1]] },
    // 100
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[58,2]] },
    // 101
    { hint: "A line here would join two different numbers.",
      set: [[57,2]] },
    // 102
    { hint: "The line must go on, and this is its only way out.",
      set: [[137,1]] },
    // 103
    { hint: "The line must go on, and this is its only way out.",
      set: [[65,1]] },
    // 104
    { hint: "A line here would join two different numbers.",
      set: [[135,2]] },
    // 105
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[56,1]] },
    // 106
    { hint: "This cell already has two lines.",
      set: [[136,2]] },
    // 107
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[64,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
