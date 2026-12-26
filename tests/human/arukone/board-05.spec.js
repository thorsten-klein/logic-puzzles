// Arukone, board 05 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('arukone', 5, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiYXJ1a29uZSIsImQiOnsibiI6OCwiZyI6Ii4uLi4uLi4uOC5jLi4uMTc5YzE4Ny4yNi5iLi4uLi4uLi4uLi4uMjYuYS4uYWIzNS45My4uLi4uLi40LjQ1Li4ifX0',
  steps: [
    // 1
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[0,1],[56,1]] },
    // 2
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[6,1],[63,1]] },
    // 3
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[7,2],[64,2]] },
    // 4
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[13,2],[71,2]] },
    // 5
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[49,1],[104,1]] },
    // 6
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[55,1],[111,1]] },
    // 7
    { hint: "A line here would join two different numbers.",
      set: [[14,2]] },
    // 8
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[72,1]] },
    // 9
    { hint: "A line here would join two different numbers.",
      set: [[15,2]] },
    // 10
    { hint: "A line here would join two different numbers.",
      set: [[16,2]] },
    // 11
    { hint: "A line here would join two different numbers.",
      set: [[17,2]] },
    // 12
    { hint: "A line here would join two different numbers.",
      set: [[20,2]] },
    // 13
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[79,1]] },
    // 14
    { hint: "A line here would join two different numbers.",
      set: [[21,2]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[80,1]] },
    // 16
    { hint: "A line here would join two different numbers.",
      set: [[34,2]] },
    // 17
    { hint: "A line here would join two different numbers.",
      set: [[39,2]] },
    // 18
    { hint: "A line here would join two different numbers.",
      set: [[40,2]] },
    // 19
    { hint: "A line here would join two different numbers.",
      set: [[41,2]] },
    // 20
    { hint: "A line here would join two different numbers.",
      set: [[43,2]] },
    // 21
    { hint: "A line here would join two different numbers.",
      set: [[53,2]] },
    // 22
    { hint: "A line here would join two different numbers.",
      set: [[62,2]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
    // 24
    { hint: "A line here would join two different numbers.",
      set: [[66,2]] },
    // 25
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[74,1]] },
    // 26
    { hint: "A line here would join two different numbers.",
      set: [[22,2]] },
    // 27
    { hint: "A line here would join two different numbers.",
      set: [[70,2]] },
    // 28
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[12,1]] },
    // 29
    { hint: "A line here would join two different numbers.",
      set: [[61,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[4,1]] },
    // 31
    { hint: "A line here would join two different numbers.",
      set: [[73,2]] },
    // 32
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[65,1]] },
    // 33
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[81,1]] },
    // 34
    { hint: "A line here would join two different numbers.",
      set: [[28,2]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[88,1]] },
    // 36
    { hint: "A line here would join two different numbers.",
      set: [[35,2]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[96,1]] },
    // 38
    { hint: "This cell already has two lines.",
      set: [[42,2]] },
    // 39
    { hint: "A line here would join two different numbers.",
      set: [[50,2]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[105,1]] },
    // 41
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[97,2]] },
    // 42
    { hint: "A line here would join two different numbers.",
      set: [[57,2]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[8,1]] },
    // 45
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[9,2],[58,2]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 47
    { hint: "A line here would join two different numbers.",
      set: [[3,2]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[59,1]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[60,1]] },
    // 50
    { hint: "A line here would join two different numbers.",
      set: [[10,2]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[67,1]] },
    // 52
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[75,2]] },
    // 53
    { hint: "A line here would join two different numbers.",
      set: [[11,2]] },
    // 54
    { hint: "The line must go on, and this is its only way out.",
      set: [[68,1]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[69,1]] },
    // 56
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[18,2],[76,2]] },
    // 57
    { hint: "A line here would join two different numbers.",
      set: [[19,2]] },
    // 58
    { hint: "The line must go on, and this is its only way out.",
      set: [[77,1]] },
    // 59
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[78,1]] },
    // 60
    { hint: "A line here would join two different numbers.",
      set: [[26,2]] },
    // 61
    { hint: "A line here would join two different numbers.",
      set: [[27,2]] },
    // 62
    { hint: "The line must go on, and this is its only way out.",
      set: [[86,1]] },
    // 63
    { hint: "The line must go on, and this is its only way out.",
      set: [[87,1]] },
    // 64
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[33,2],[94,2]] },
    // 65
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[95,2]] },
    // 66
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[102,1]] },
    // 67
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[103,1]] },
    // 68
    { hint: "This cell already has two lines.",
      set: [[48,2]] },
    // 69
    { hint: "A line here would join two different numbers.",
      set: [[89,2]] },
    // 70
    { hint: "The line must go on, and this is its only way out.",
      set: [[29,1]] },
    // 71
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[36,1]] },
    // 72
    { hint: "A line here would join two different numbers.",
      set: [[82,2]] },
    // 73
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 74
    { hint: "A line here would join two different numbers.",
      set: [[90,2]] },
    // 75
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
    // 76
    { hint: "A line here would join two different numbers.",
      set: [[83,2]] },
    // 77
    { hint: "The line must go on, and this is its only way out.",
      set: [[24,1]] },
    // 78
    { hint: "A line here would join two different numbers.",
      set: [[98,2]] },
    // 79
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 80
    { hint: "A line here would join two different numbers.",
      set: [[91,2]] },
    // 81
    { hint: "The line must go on, and this is its only way out.",
      set: [[31,1]] },
    // 82
    { hint: "A line here would join two different numbers.",
      set: [[84,2]] },
    // 83
    { hint: "The line must go on, and this is its only way out.",
      set: [[25,1]] },
    // 84
    { hint: "This cell already has two lines.",
      set: [[85,2]] },
    // 85
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[32,1],[93,1]] },
    // 86
    { hint: "This cell already has two lines.",
      set: [[92,2]] },
    // 87
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[101,2]] },
    // 88
    { hint: "A line here would join two different numbers.",
      set: [[106,2]] },
    // 89
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[44,1]] },
    // 90
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[51,1]] },
    // 91
    { hint: "A line here would join two different numbers.",
      set: [[99,2]] },
    // 92
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
    // 93
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[100,2]] },
    // 94
    { hint: "A line here would join two different numbers.",
      set: [[107,2]] },
    // 95
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 96
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 97
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[108,2]] },
    // 98
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
    // 99
    { hint: "A line here would join two different numbers.",
      set: [[109,2]] },
    // 100
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 101
    { hint: "This cell already has two lines.",
      set: [[110,2]] },
    // 102
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[54,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
