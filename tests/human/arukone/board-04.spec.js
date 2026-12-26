// Arukone, board 04 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('arukone', 4, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiYXJ1a29uZSIsImQiOnsibiI6OCwiZyI6Ijk4Li4uLi4uLi4uYWIuNzg5LmIuLi4uLmEuYy42NzMuLi4uLjQuNC5jNTYuNTIzLjEuLi4uLi4uLi4uLi4uMTIifX0',
  steps: [
    // 1
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[6,1],[63,1]] },
    // 2
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[13,2],[71,2]] },
    // 3
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[20,1],[79,1]] },
    // 4
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[49,1],[104,1]] },
    // 5
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[42,2],[96,2]] },
    // 6
    { hint: "A line here would join two different numbers.",
      set: [[0,2]] },
    // 7
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[56,1]] },
    // 8
    { hint: "A line here would join two different numbers.",
      set: [[10,2]] },
    // 9
    { hint: "A line here would join two different numbers.",
      set: [[25,2]] },
    // 10
    { hint: "A line here would join two different numbers.",
      set: [[26,2]] },
    // 11
    { hint: "A line here would join two different numbers.",
      set: [[35,2]] },
    // 12
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[88,1]] },
    // 13
    { hint: "A line here would join two different numbers.",
      set: [[36,2]] },
    // 14
    { hint: "A line here would join two different numbers.",
      set: [[39,2]] },
    // 15
    { hint: "A line here would join two different numbers.",
      set: [[40,2]] },
    // 16
    { hint: "A line here would join two different numbers.",
      set: [[55,2]] },
    // 17
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[111,1]] },
    // 18
    { hint: "A line here would join two different numbers.",
      set: [[62,2]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
    // 20
    { hint: "A line here would join two different numbers.",
      set: [[72,2]] },
    // 21
    { hint: "A line here would join two different numbers.",
      set: [[74,2]] },
    // 22
    { hint: "A line here would join two different numbers.",
      set: [[80,2]] },
    // 23
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[21,1]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 25
    { hint: "A line here would join two different numbers.",
      set: [[22,2]] },
    // 26
    { hint: "A line here would join two different numbers.",
      set: [[81,2]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[73,1]] },
    // 28
    { hint: "A line here would join two different numbers.",
      set: [[14,2]] },
    // 29
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[64,1]] },
    // 30
    { hint: "This cell already has two lines.",
      set: [[7,2]] },
    // 31
    { hint: "A line here would join two different numbers.",
      set: [[15,2]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[65,1]] },
    // 33
    { hint: "A line here would join two different numbers.",
      set: [[57,2]] },
    // 34
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[1,1]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[8,1]] },
    // 36
    { hint: "A line here would join two different numbers.",
      set: [[58,2]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 38
    { hint: "A line here would join two different numbers.",
      set: [[59,2]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 40
    { hint: "A line here would join two different numbers.",
      set: [[60,2]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[4,1]] },
    // 42
    { hint: "This cell already has two lines.",
      set: [[61,2]] },
    // 43
    { hint: "A line here would join two different numbers.",
      set: [[66,2]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[9,1]] },
    // 45
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[67,2]] },
    // 46
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[16,1]] },
    // 47
    { hint: "A line here would join two different numbers.",
      set: [[84,2]] },
    // 48
    { hint: "A line here would join two different numbers.",
      set: [[86,2]] },
    // 49
    { hint: "A line here would join two different numbers.",
      set: [[89,2]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[29,1]] },
    // 51
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[97,1]] },
    // 52
    { hint: "A line here would join two different numbers.",
      set: [[90,2]] },
    // 53
    { hint: "A line here would join two different numbers.",
      set: [[92,2]] },
    // 54
    { hint: "A line here would join two different numbers.",
      set: [[94,2]] },
    // 55
    { hint: "A line here would join two different numbers.",
      set: [[105,2]] },
    // 56
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 57
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 58
    { hint: "A line here would join two different numbers.",
      set: [[98,2]] },
    // 59
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[37,1]] },
    // 60
    { hint: "A line here would join two different numbers.",
      set: [[38,2]] },
    // 61
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[100,1]] },
    // 62
    { hint: "A line here would join two different numbers.",
      set: [[106,2]] },
    // 63
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 64
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
    // 65
    { hint: "A line here would join two different numbers.",
      set: [[99,2]] },
    // 66
    { hint: "The line must go on, and this is its only way out.",
      set: [[91,1]] },
    // 67
    { hint: "A line here would join two different numbers.",
      set: [[30,2]] },
    // 68
    { hint: "The line must go on, and this is its only way out.",
      set: [[82,1]] },
    // 69
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[23,2]] },
    // 70
    { hint: "A line here would join two different numbers.",
      set: [[31,2]] },
    // 71
    { hint: "The line must go on, and this is its only way out.",
      set: [[83,1]] },
    // 72
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[32,1]] },
    // 73
    { hint: "A line here would join two different numbers.",
      set: [[75,2]] },
    // 74
    { hint: "The line must go on, and this is its only way out.",
      set: [[17,1]] },
    // 75
    { hint: "The line must go on, and this is its only way out.",
      set: [[24,1]] },
    // 76
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[76,2]] },
    // 77
    { hint: "A line here would join two different numbers.",
      set: [[85,2]] },
    // 78
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[77,1]] },
    // 79
    { hint: "A line here would join two different numbers.",
      set: [[18,2]] },
    // 80
    { hint: "The line must go on, and this is its only way out.",
      set: [[68,1]] },
    // 81
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[11,2]] },
    // 82
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[12,1],[69,1]] },
    // 83
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[70,2]] },
    // 84
    { hint: "This cell already has two lines.",
      set: [[19,2]] },
    // 85
    { hint: "The line must go on, and this is its only way out.",
      set: [[78,1]] },
    // 86
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[27,2]] },
    // 87
    { hint: "The line must go on, and this is its only way out.",
      set: [[87,1]] },
    // 88
    { hint: "A line here would join two different numbers.",
      set: [[34,2]] },
    // 89
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[33,1]] },
    // 90
    { hint: "This cell already has two lines.",
      set: [[93,2]] },
    // 91
    { hint: "The line must go on, and this is its only way out.",
      set: [[95,1]] },
    // 92
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[101,1]] },
    // 93
    { hint: "A line here would join two different numbers.",
      set: [[46,2]] },
    // 94
    { hint: "A line here would join two different numbers.",
      set: [[103,2]] },
    // 95
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 96
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[102,2]] },
    // 97
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 98
    { hint: "A line here would join two different numbers.",
      set: [[107,2]] },
    // 99
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 100
    { hint: "This cell already has two lines.",
      set: [[108,2]] },
    // 101
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 102
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 103
    { hint: "A line here would join two different numbers.",
      set: [[109,2]] },
    // 104
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 105
    { hint: "This cell already has two lines.",
      set: [[110,2]] },
    // 106
    { hint: "The line must go on, and this is its only way out.",
      set: [[54,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
