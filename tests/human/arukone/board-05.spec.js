// Arukone, board 05 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('arukone', 5, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiYXJ1a29uZSIsImQiOnsibiI6OCwiZyI6Ijc2Li42NS4uLjIzNS4uLi4uLi40Li5kYy4yLi5kYi4uLjEuLjFhLmMuLjM0Li4uYi4uLi4uYTkuNzguLi4uODkifX0',
  steps: [
    // 1
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[6,1],[63,1]] },
    // 2
    { hint: "A line here would join two different numbers.",
      set: [[0,2]] },
    // 3
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[56,1]] },
    // 4
    { hint: "A line here would join two different numbers.",
      set: [[4,2]] },
    // 5
    { hint: "A line here would join two different numbers.",
      set: [[7,2]] },
    // 6
    { hint: "The line must go on, and this is its only way out.",
      set: [[64,1]] },
    // 7
    { hint: "A line here would join two different numbers.",
      set: [[8,2]] },
    // 8
    { hint: "A line here would join two different numbers.",
      set: [[9,2]] },
    // 9
    { hint: "A line here would join two different numbers.",
      set: [[20,2]] },
    // 10
    { hint: "A line here would join two different numbers.",
      set: [[25,2]] },
    // 11
    { hint: "A line here would join two different numbers.",
      set: [[32,2]] },
    // 12
    { hint: "A line here would join two different numbers.",
      set: [[37,2]] },
    // 13
    { hint: "A line here would join two different numbers.",
      set: [[47,2]] },
    // 14
    { hint: "A line here would join two different numbers.",
      set: [[49,2]] },
    // 15
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[104,1]] },
    // 16
    { hint: "A line here would join two different numbers.",
      set: [[55,2]] },
    // 17
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[111,1]] },
    // 18
    { hint: "A line here would join two different numbers.",
      set: [[57,2]] },
    // 19
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[1,1]] },
    // 20
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[65,1]] },
    // 21
    { hint: "A line here would join two different numbers.",
      set: [[14,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 23
    { hint: "A line here would join two different numbers.",
      set: [[21,2]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[80,1]] },
    // 25
    { hint: "A line here would join two different numbers.",
      set: [[28,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[88,1]] },
    // 27
    { hint: "A line here would join two different numbers.",
      set: [[58,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 29
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[66,1]] },
    // 30
    { hint: "A line here would join two different numbers.",
      set: [[15,2]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[73,1]] },
    // 32
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[22,2],[81,2]] },
    // 33
    { hint: "A line here would join two different numbers.",
      set: [[16,2]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[74,1]] },
    // 35
    { hint: "A line here would join two different numbers.",
      set: [[59,2]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 37
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[60,2]] },
    // 38
    { hint: "A line here would join two different numbers.",
      set: [[67,2]] },
    // 39
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[10,1]] },
    // 40
    { hint: "A line here would join two different numbers.",
      set: [[84,2]] },
    // 41
    { hint: "A line here would join two different numbers.",
      set: [[85,2]] },
    // 42
    { hint: "A line here would join two different numbers.",
      set: [[95,2]] },
    // 43
    { hint: "A line here would join two different numbers.",
      set: [[103,2]] },
    // 44
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[41,1]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 46
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[102,2],[110,2]] },
    // 47
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[54,1]] },
    // 48
    { hint: "A line here would join two different numbers.",
      set: [[109,2]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 50
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[5,1]] },
    // 51
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[61,2]] },
    // 52
    { hint: "This cell already has two lines.",
      set: [[62,2]] },
    // 53
    { hint: "A line here would join two different numbers.",
      set: [[71,2]] },
    // 54
    { hint: "The line must go on, and this is its only way out.",
      set: [[13,1]] },
    // 55
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[79,1]] },
    // 56
    { hint: "A line here would join two different numbers.",
      set: [[70,2]] },
    // 57
    { hint: "The line must go on, and this is its only way out.",
      set: [[12,1]] },
    // 58
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[11,1]] },
    // 59
    { hint: "This cell already has two lines.",
      set: [[68,2]] },
    // 60
    { hint: "This cell already has two lines.",
      set: [[69,2]] },
    // 61
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[17,2]] },
    // 62
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[75,1]] },
    // 63
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[18,1],[76,1]] },
    // 64
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[24,2]] },
    // 65
    { hint: "A line here would join two different numbers.",
      set: [[23,2]] },
    // 66
    { hint: "The line must go on, and this is its only way out.",
      set: [[82,1]] },
    // 67
    { hint: "The line must go on, and this is its only way out.",
      set: [[83,1]] },
    // 68
    { hint: "A line here would join two different numbers.",
      set: [[29,2]] },
    // 69
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[89,1]] },
    // 70
    { hint: "A line here would join two different numbers.",
      set: [[30,2]] },
    // 71
    { hint: "The line must go on, and this is its only way out.",
      set: [[90,1]] },
    // 72
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[36,2],[98,2]] },
    // 73
    { hint: "A line here would join two different numbers.",
      set: [[31,2]] },
    // 74
    { hint: "The line must go on, and this is its only way out.",
      set: [[91,1]] },
    // 75
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[92,1]] },
    // 76
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[38,2],[99,2]] },
    // 77
    { hint: "A line here would join two different numbers.",
      set: [[35,2]] },
    // 78
    { hint: "The line must go on, and this is its only way out.",
      set: [[96,1]] },
    // 79
    { hint: "The line must go on, and this is its only way out.",
      set: [[97,1]] },
    // 80
    { hint: "This cell already has two lines.",
      set: [[42,2]] },
    // 81
    { hint: "A line here would join two different numbers.",
      set: [[77,2]] },
    // 82
    { hint: "The line must go on, and this is its only way out.",
      set: [[19,1]] },
    // 83
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[78,2]] },
    // 84
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[26,1]] },
    // 85
    { hint: "A line here would join two different numbers.",
      set: [[27,2]] },
    // 86
    { hint: "The line must go on, and this is its only way out.",
      set: [[86,1]] },
    // 87
    { hint: "The line must go on, and this is its only way out.",
      set: [[87,1]] },
    // 88
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[34,2]] },
    // 89
    { hint: "A line here would join two different numbers.",
      set: [[33,2]] },
    // 90
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[93,1]] },
    // 91
    { hint: "The line must go on, and this is its only way out.",
      set: [[94,1]] },
    // 92
    { hint: "This cell already has two lines.",
      set: [[40,2]] },
    // 93
    { hint: "A line here would join two different numbers.",
      set: [[39,2]] },
    // 94
    { hint: "The line must go on, and this is its only way out.",
      set: [[100,1]] },
    // 95
    { hint: "The line must go on, and this is its only way out.",
      set: [[101,1]] },
    // 96
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[46,2]] },
    // 97
    { hint: "A line here would join two different numbers.",
      set: [[105,2]] },
    // 98
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 99
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[50,1]] },
    // 100
    { hint: "A line here would join two different numbers.",
      set: [[106,2]] },
    // 101
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 102
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
    // 103
    { hint: "A line here would join two different numbers.",
      set: [[107,2]] },
    // 104
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 105
    { hint: "This cell already has two lines.",
      set: [[108,2]] },
    // 106
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
