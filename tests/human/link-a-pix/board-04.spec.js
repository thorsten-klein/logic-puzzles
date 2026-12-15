// Link-a-Pix, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('link-a-pix', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoibGluay1hLXBpeCIsImQiOnsibiI6OSwiZyI6IjExMzE1LjUzMTMuLjExLi4uMzEzMzEyMjEyMi41LjMxMjIzLi4xMzEuLi41My41MjI1My4zMjEyMjExMzIyMjMuMTIyLjMuMzEzMy4zMzIyMSJ9fQ',
  steps: [
    // 1
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[0,2],[72,2]] },
    // 2
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[1,2],[73,2]] },
    // 3
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[2,2],[3,2],[75,2]] },
    // 4
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[74,1]] },
    // 5
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[7,2],[80,2]] },
    // 6
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[10,2],[11,2],[84,2]] },
    // 7
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[12,2],[76,2],[85,2]] },
    // 8
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[4,1]] },
    // 9
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[16,2],[81,2],[90,2]] },
    // 10
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[8,1]] },
    // 11
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[18,2],[19,2],[93,2]] },
    // 12
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[21,2],[22,2],[87,2],[96,2]] },
    // 13
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[27,2],[28,2],[94,2],[103,2]] },
    // 14
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[20,1]] },
    // 15
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[86,2],[95,2]] },
    // 16
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[32,2],[33,2],[100,2],[109,2]] },
    // 17
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[34,2],[35,2],[102,2],[111,2]] },
    // 18
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[26,1]] },
    // 19
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[48,2],[117,2],[126,2]] },
    // 20
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[50,2],[51,2],[120,2],[129,2]] },
    // 21
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[52,2],[121,2],[130,2]] },
    // 22
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[57,2],[58,2],[128,2],[137,2]] },
    // 23
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[64,2],[135,2]] },
    // 24
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[56,1]] },
    // 25
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[71,2],[143,2]] },
    // 26
    { hint: "A line here would join two different numbers.",
      set: [[6,2]] },
    // 27
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[79,1]] },
    // 28
    { hint: "A line here would join two different numbers.",
      set: [[25,2]] },
    // 29
    { hint: "A line here would join two different numbers.",
      set: [[30,2]] },
    // 30
    { hint: "A line here would join two different numbers.",
      set: [[39,2]] },
    // 31
    { hint: "A line here would join two different numbers.",
      set: [[41,2]] },
    // 32
    { hint: "A line here would join two different numbers.",
      set: [[43,2]] },
    // 33
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[42,1]] },
    // 34
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[110,2],[119,2]] },
    // 35
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[101,1]] },
    // 36
    { hint: "This cell already has two lines.",
      set: [[92,2]] },
    // 37
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[49,1]] },
    // 38
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[118,2],[127,2]] },
    // 39
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[40,1]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[108,1]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[99,1]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[24,1]] },
    // 43
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[91,2]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[136,1]] },
    // 45
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[65,2]] },
    // 46
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[66,1]] },
    // 47
    { hint: "A line here would join two different numbers.",
      set: [[44,2]] },
    // 48
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[112,1]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 50
    { hint: "A line here would join two different numbers.",
      set: [[47,2]] },
    // 51
    { hint: "A line here would join two different numbers.",
      set: [[53,2]] },
    // 52
    { hint: "A line here would join two different numbers.",
      set: [[69,2]] },
    // 53
    { hint: "A line here would join two different numbers.",
      set: [[88,2]] },
    // 54
    { hint: "A line here would join two different numbers.",
      set: [[89,2]] },
    // 55
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[15,1]] },
    // 56
    { hint: "This cell already has two lines.",
      set: [[14,2]] },
    // 57
    { hint: "A line here would join two different numbers.",
      set: [[97,2]] },
    // 58
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[23,1]] },
    // 59
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[98,2]] },
    // 60
    { hint: "A line here would join two different numbers.",
      set: [[104,2]] },
    // 61
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[29,1]] },
    // 62
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[105,2]] },
    // 63
    { hint: "A line here would join two different numbers.",
      set: [[106,2]] },
    // 64
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[31,1]] },
    // 65
    { hint: "The line must go on, and this is its only way out.",
      set: [[107,1]] },
    // 66
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[116,2]] },
    // 67
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[125,1]] },
    // 68
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[55,2],[134,2]] },
    // 69
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[63,1]] },
    // 70
    { hint: "A line here would join two different numbers.",
      set: [[113,2]] },
    // 71
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 72
    { hint: "A line here would join two different numbers.",
      set: [[115,2]] },
    // 73
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[38,1]] },
    // 74
    { hint: "This cell already has two lines.",
      set: [[114,2]] },
    // 75
    { hint: "A line here would join two different numbers.",
      set: [[124,2]] },
    // 76
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[46,1]] },
    // 77
    { hint: "A line here would join two different numbers.",
      set: [[123,2]] },
    // 78
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 79
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[122,2]] },
    // 80
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[131,1]] },
    // 81
    { hint: "A line here would join two different numbers.",
      set: [[60,2]] },
    // 82
    { hint: "A line here would join two different numbers.",
      set: [[132,2]] },
    // 83
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[54,1]] },
    // 84
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[133,2]] },
    // 85
    { hint: "A line here would join two different numbers.",
      set: [[138,2]] },
    // 86
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[59,1]] },
    // 87
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[139,2]] },
    // 88
    { hint: "The line must go on, and this is its only way out.",
      set: [[67,1]] },
    // 89
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[68,2]] },
    // 90
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[140,1]] },
    // 91
    { hint: "This cell already has two lines.",
      set: [[61,2]] },
    // 92
    { hint: "A line here would join two different numbers.",
      set: [[141,2]] },
    // 93
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[62,1]] },
    // 94
    { hint: "This cell already has two lines.",
      set: [[142,2]] },
    // 95
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[70,1]] },
    // 96
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 97
    { hint: "The line must go on, and this is its only way out.",
      set: [[77,1]] },
    // 98
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[78,1]] },
    // 99
    { hint: "The line must go on, and this is its only way out.",
      set: [[13,1]] },
    // 100
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 101
    { hint: "The line must go on, and this is its only way out.",
      set: [[82,1]] },
    // 102
    { hint: "The line must go on, and this is its only way out.",
      set: [[83,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
