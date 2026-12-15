// Arukone, board 04 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('arukone', 4, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiYXJ1a29uZSIsImQiOnsibiI6OCwiZyI6Ii4uLi45OC4uLmIuLi4uLjQuYS44Ny40My4uLjlhLjUuLi4uLi4uLi5iNy4uLi4uLjE2Li42NS4uLi4xMi4uMjMifX0',
  steps: [
    // 1
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[0,1],[56,1]] },
    // 2
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[6,1],[63,1]] },
    // 3
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[13,2],[71,2]] },
    // 4
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[49,1],[104,1]] },
    // 5
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[42,2],[96,2]] },
    // 6
    { hint: "A line here would join two different numbers.",
      set: [[4,2]] },
    // 7
    { hint: "A line here would join two different numbers.",
      set: [[5,2]] },
    // 8
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[61,1]] },
    // 9
    { hint: "The line must go on, and this is its only way out.",
      set: [[62,1]] },
    // 10
    { hint: "A line here would join two different numbers.",
      set: [[12,2]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[70,1]] },
    // 12
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[19,2],[20,2],[78,2]] },
    // 13
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[79,1]] },
    // 14
    { hint: "A line here would join two different numbers.",
      set: [[17,2]] },
    // 15
    { hint: "A line here would join two different numbers.",
      set: [[24,2]] },
    // 16
    { hint: "A line here would join two different numbers.",
      set: [[27,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[87,1]] },
    // 18
    { hint: "A line here would join two different numbers.",
      set: [[35,2]] },
    // 19
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[88,1]] },
    // 20
    { hint: "A line here would join two different numbers.",
      set: [[46,2]] },
    // 21
    { hint: "A line here would join two different numbers.",
      set: [[51,2]] },
    // 22
    { hint: "A line here would join two different numbers.",
      set: [[55,2]] },
    // 23
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[111,1]] },
    // 24
    { hint: "A line here would join two different numbers.",
      set: [[65,2]] },
    // 25
    { hint: "A line here would join two different numbers.",
      set: [[75,2]] },
    // 26
    { hint: "A line here would join two different numbers.",
      set: [[76,2]] },
    // 27
    { hint: "A line here would join two different numbers.",
      set: [[97,2]] },
    // 28
    { hint: "A line here would join two different numbers.",
      set: [[105,2]] },
    // 29
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[43,1]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 31
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[106,2]] },
    // 32
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[3,1]] },
    // 33
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[60,2]] },
    // 34
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[64,1]] },
    // 36
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 37
    { hint: "This cell already has two lines.",
      set: [[59,2]] },
    // 38
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[1,2]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[57,1]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[58,1]] },
    // 41
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[8,2]] },
    // 42
    { hint: "A line here would join two different numbers.",
      set: [[14,2]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 44
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[66,1]] },
    // 46
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[10,1],[67,1]] },
    // 47
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[16,2]] },
    // 48
    { hint: "A line here would join two different numbers.",
      set: [[15,2]] },
    // 49
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[73,1]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[74,1]] },
    // 51
    { hint: "A line here would join two different numbers.",
      set: [[21,2]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[80,1]] },
    // 53
    { hint: "This cell already has two lines.",
      set: [[28,2]] },
    // 54
    { hint: "A line here would join two different numbers.",
      set: [[22,2]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[81,1]] },
    // 56
    { hint: "A line here would join two different numbers.",
      set: [[68,2]] },
    // 57
    { hint: "The line must go on, and this is its only way out.",
      set: [[11,1]] },
    // 58
    { hint: "This cell already has two lines.",
      set: [[69,2]] },
    // 59
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[18,1]] },
    // 60
    { hint: "The line must go on, and this is its only way out.",
      set: [[77,1]] },
    // 61
    { hint: "A line here would join two different numbers.",
      set: [[25,2]] },
    // 62
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[84,1]] },
    // 63
    { hint: "A line here would join two different numbers.",
      set: [[26,2]] },
    // 64
    { hint: "The line must go on, and this is its only way out.",
      set: [[85,1]] },
    // 65
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[86,1]] },
    // 66
    { hint: "A line here would join two different numbers.",
      set: [[32,2]] },
    // 67
    { hint: "A line here would join two different numbers.",
      set: [[33,2]] },
    // 68
    { hint: "The line must go on, and this is its only way out.",
      set: [[93,1]] },
    // 69
    { hint: "A line here would join two different numbers.",
      set: [[34,2]] },
    // 70
    { hint: "The line must go on, and this is its only way out.",
      set: [[94,1]] },
    // 71
    { hint: "The line must go on, and this is its only way out.",
      set: [[95,1]] },
    // 72
    { hint: "A line here would join two different numbers.",
      set: [[40,2]] },
    // 73
    { hint: "A line here would join two different numbers.",
      set: [[41,2]] },
    // 74
    { hint: "The line must go on, and this is its only way out.",
      set: [[102,1]] },
    // 75
    { hint: "The line must go on, and this is its only way out.",
      set: [[103,1]] },
    // 76
    { hint: "This cell already has two lines.",
      set: [[48,2]] },
    // 77
    { hint: "A line here would join two different numbers.",
      set: [[89,2]] },
    // 78
    { hint: "The line must go on, and this is its only way out.",
      set: [[29,1]] },
    // 79
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[36,1]] },
    // 80
    { hint: "A line here would join two different numbers.",
      set: [[82,2]] },
    // 81
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 82
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[83,2]] },
    // 83
    { hint: "A line here would join two different numbers.",
      set: [[90,2]] },
    // 84
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
    // 85
    { hint: "A line here would join two different numbers.",
      set: [[98,2]] },
    // 86
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 87
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 88
    { hint: "A line here would join two different numbers.",
      set: [[91,2]] },
    // 89
    { hint: "The line must go on, and this is its only way out.",
      set: [[31,1]] },
    // 90
    { hint: "This cell already has two lines.",
      set: [[92,2]] },
    // 91
    { hint: "A line here would join two different numbers.",
      set: [[99,2]] },
    // 92
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
    // 93
    { hint: "A line here would join two different numbers.",
      set: [[100,2]] },
    // 94
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 95
    { hint: "This cell already has two lines.",
      set: [[101,2]] },
    // 96
    { hint: "A line here would join two different numbers.",
      set: [[107,2]] },
    // 97
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 98
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[108,2]] },
    // 99
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[52,1]] },
    // 100
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 101
    { hint: "A line here would join two different numbers.",
      set: [[109,2]] },
    // 102
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[47,1]] },
    // 103
    { hint: "This cell already has two lines.",
      set: [[110,2]] },
    // 104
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
