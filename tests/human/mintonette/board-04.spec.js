// Mintonette, board 04 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mintonette', 4, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoibWludG9uZXR0ZSIsImQiOnsibiI6OCwiZyI6Ii4uLi4uMDAwLjAxLi4uLjAuLi4wLi4uLjMuMDAuLjAuMzE0MDYuMC4uMC4uLi4uLi4uMi4uLi4uLi4wLi4uMDEifX0',
  steps: [
    // 1
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[0,1],[56,1]] },
    // 2
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[49,1],[104,1]] },
    // 3
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[1,1]] },
    // 4
    { hint: "This cell already has two lines.",
      set: [[57,2]] },
    // 5
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 6
    { hint: "This cell already has two lines.",
      set: [[58,2]] },
    // 7
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[28,2]] },
    // 8
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[29,2]] },
    // 9
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[30,2]] },
    // 10
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[31,2]] },
    // 11
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[36,2]] },
    // 12
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[37,1]] },
    // 13
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[23,2]] },
    // 14
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[42,2]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[96,1]] },
    // 16
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[35,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[88,1]] },
    // 18
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[80,2]] },
    // 19
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[50,2]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[105,1]] },
    // 21
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[43,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[97,1]] },
    // 23
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[89,2]] },
    // 24
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[81,1]] },
    // 25
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[21,2]] },
    // 26
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[72,1]] },
    // 27
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[8,2]] },
    // 28
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[22,2]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[73,1]] },
    // 30
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[64,1]] },
    // 32
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[65,1]] },
    // 33
    { hint: "This cell already has two lines.",
      set: [[14,2]] },
    // 34
    { hint: "This cell already has two lines.",
      set: [[15,2]] },
    // 35
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[17,2]] },
    // 36
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[51,1]] },
    // 37
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[106,2]] },
    // 38
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[44,1]] },
    // 39
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[98,2]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[90,1]] },
    // 41
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[82,2]] },
    // 42
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[74,1]] },
    // 43
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[24,2]] },
    // 44
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[52,1]] },
    // 45
    { hint: "This cell already has two lines.",
      set: [[107,2]] },
    // 46
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[45,1]] },
    // 47
    { hint: "This cell already has two lines.",
      set: [[99,2]] },
    // 48
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[38,1]] },
    // 49
    { hint: "This cell already has two lines.",
      set: [[91,2]] },
    // 50
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[83,1]] },
    // 51
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[75,2]] },
    // 52
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[53,1]] },
    // 53
    { hint: "This cell already has two lines.",
      set: [[108,2]] },
    // 54
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[46,1]] },
    // 55
    { hint: "This cell already has two lines.",
      set: [[100,2]] },
    // 56
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[39,1]] },
    // 57
    { hint: "This cell already has two lines.",
      set: [[92,2]] },
    // 58
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[54,1]] },
    // 59
    { hint: "This cell already has two lines.",
      set: [[109,2]] },
    // 60
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[55,2],[110,2]] },
    // 61
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[111,1]] },
    // 62
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[47,1]] },
    // 63
    { hint: "This cell already has two lines.",
      set: [[101,2]] },
    // 64
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[48,2]] },
    // 65
    { hint: "The line must go on, and this is its only way out.",
      set: [[102,1]] },
    // 66
    { hint: "The line must go on, and this is its only way out.",
      set: [[103,1]] },
    // 67
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[33,2]] },
    // 68
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[40,2]] },
    // 69
    { hint: "The line must go on, and this is its only way out.",
      set: [[93,1]] },
    // 70
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[32,2]] },
    // 71
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[84,1]] },
    // 72
    { hint: "The line must go on, and this is its only way out.",
      set: [[85,1]] },
    // 73
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[25,2]] },
    // 74
    { hint: "The line must go on, and this is its only way out.",
      set: [[76,1]] },
    // 75
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[34,2]] },
    // 76
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[87,1],[95,1]] },
    // 77
    { hint: "This cell already has two lines.",
      set: [[41,2]] },
    // 78
    { hint: "The line must go on, and this is its only way out.",
      set: [[94,1]] },
    // 79
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[86,2]] },
    // 80
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 81
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[6,1]] },
    // 82
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[62,2]] },
    // 83
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[63,2]] },
    // 84
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[12,1]] },
    // 85
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[13,2]] },
    // 86
    { hint: "The line must go on, and this is its only way out.",
      set: [[70,1]] },
    // 87
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[71,1]] },
    // 88
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[20,2]] },
    // 89
    { hint: "The line must go on, and this is its only way out.",
      set: [[79,1]] },
    // 90
    { hint: "This cell already has two lines.",
      set: [[27,2]] },
    // 91
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[60,1]] },
    // 92
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[69,2]] },
    // 93
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 94
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[3,2]] },
    // 95
    { hint: "The line must go on, and this is its only way out.",
      set: [[59,1]] },
    // 96
    { hint: "The line must go on, and this is its only way out.",
      set: [[4,1]] },
    // 97
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[61,2]] },
    // 98
    { hint: "The line must go on, and this is its only way out.",
      set: [[11,1]] },
    // 99
    { hint: "This cell already has two lines.",
      set: [[68,2]] },
    // 100
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
    // 101
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 102
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[66,1]] },
    // 103
    { hint: "The line must go on, and this is its only way out.",
      set: [[67,1]] },
    // 104
    { hint: "This cell already has two lines.",
      set: [[16,2]] },
    // 105
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[19,1]] },
    // 106
    { hint: "This cell already has two lines.",
      set: [[77,2]] },
    // 107
    { hint: "This cell already has two lines.",
      set: [[78,2]] },
    // 108
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
