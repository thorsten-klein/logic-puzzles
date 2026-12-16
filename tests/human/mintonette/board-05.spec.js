// Mintonette, board 05 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mintonette', 5, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoibWludG9uZXR0ZSIsImQiOnsibiI6OCwiZyI6IjAwLi4uMTAwMC4uLi4uLjIzMi4uLi4uLi4wLjAwLi4uLjAwLjAuLjMuLi4uMDAuMTAuLi4uMS4wMC4uLi4uLjEifX0',
  steps: [
    // 1
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 2
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[3,1]] },
    // 3
    { hint: "This cell already has two lines.",
      set: [[59,2]] },
    // 4
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 5
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[6,1]] },
    // 6
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[62,2]] },
    // 7
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[63,2]] },
    // 8
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[12,1]] },
    // 9
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[4,1]] },
    // 10
    { hint: "This cell already has two lines.",
      set: [[60,2]] },
    // 11
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[61,2]] },
    // 12
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[0,2]] },
    // 13
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[56,1]] },
    // 14
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[7,2],[64,2]] },
    // 15
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[1,1]] },
    // 16
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[57,2]] },
    // 17
    { hint: "This cell already has two lines.",
      set: [[58,2]] },
    // 18
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[8,1],[65,1]] },
    // 19
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[14,2],[15,2],[73,2]] },
    // 20
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[72,1]] },
    // 21
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[9,1]] },
    // 22
    { hint: "This cell already has two lines.",
      set: [[66,2]] },
    // 23
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[16,1],[74,1]] },
    // 24
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[10,1]] },
    // 25
    { hint: "This cell already has two lines.",
      set: [[67,2]] },
    // 26
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[11,1]] },
    // 27
    { hint: "This cell already has two lines.",
      set: [[68,2]] },
    // 28
    { hint: "This cell already has two lines.",
      set: [[69,2]] },
    // 29
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[13,1]] },
    // 30
    { hint: "This cell already has two lines.",
      set: [[70,2]] },
    // 31
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[71,2]] },
    // 32
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[20,1],[79,1]] },
    // 33
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[21,2]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[80,1]] },
    // 35
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[28,2]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[88,1]] },
    // 37
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[35,1]] },
    // 38
    { hint: "This cell already has two lines.",
      set: [[96,2]] },
    // 39
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[53,1]] },
    // 40
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[54,1]] },
    // 41
    { hint: "This cell already has two lines.",
      set: [[109,2]] },
    // 42
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[95,2]] },
    // 43
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[41,1]] },
    // 44
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[103,2]] },
    // 45
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[94,2]] },
    // 46
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[19,1]] },
    // 47
    { hint: "This cell already has two lines.",
      set: [[78,2]] },
    // 48
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[26,1]] },
    // 49
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[18,1]] },
    // 50
    { hint: "This cell already has two lines.",
      set: [[77,2]] },
    // 51
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[33,1]] },
    // 52
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[17,1]] },
    // 53
    { hint: "This cell already has two lines.",
      set: [[75,2]] },
    // 54
    { hint: "This cell already has two lines.",
      set: [[76,2]] },
    // 55
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[24,2]] },
    // 56
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[25,1]] },
    // 57
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[84,2]] },
    // 58
    { hint: "This cell already has two lines.",
      set: [[85,2]] },
    // 59
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[31,2]] },
    // 60
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[32,1]] },
    // 61
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[92,2]] },
    // 62
    { hint: "This cell already has two lines.",
      set: [[93,2]] },
    // 63
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[27,2]] },
    // 64
    { hint: "The line must go on, and this is its only way out.",
      set: [[86,1]] },
    // 65
    { hint: "The line must go on, and this is its only way out.",
      set: [[87,1]] },
    // 66
    { hint: "This cell already has two lines.",
      set: [[34,2]] },
    // 67
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[22,2]] },
    // 68
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[81,1]] },
    // 69
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[29,2],[89,2]] },
    // 70
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[23,2]] },
    // 71
    { hint: "The line must go on, and this is its only way out.",
      set: [[82,1]] },
    // 72
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[83,1]] },
    // 73
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[30,2],[90,2]] },
    // 74
    { hint: "The line must go on, and this is its only way out.",
      set: [[91,1]] },
    // 75
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[39,2]] },
    // 76
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[40,1]] },
    // 77
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[101,2]] },
    // 78
    { hint: "This cell already has two lines.",
      set: [[102,2]] },
    // 79
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[46,2]] },
    // 80
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[47,1]] },
    // 81
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[48,1]] },
    // 82
    { hint: "This cell already has two lines.",
      set: [[110,2]] },
    // 83
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[111,2]] },
    // 84
    { hint: "The line must go on, and this is its only way out.",
      set: [[55,1]] },
    // 85
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[38,2]] },
    // 86
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[100,1]] },
    // 87
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[45,1]] },
    // 88
    { hint: "This cell already has two lines.",
      set: [[108,2]] },
    // 89
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 90
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[50,1]] },
    // 91
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[37,1]] },
    // 92
    { hint: "This cell already has two lines.",
      set: [[99,2]] },
    // 93
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[44,1]] },
    // 94
    { hint: "This cell already has two lines.",
      set: [[107,2]] },
    // 95
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
    // 96
    { hint: "This cell already has two lines.",
      set: [[106,2]] },
    // 97
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[42,1]] },
    // 98
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[104,2]] },
    // 99
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[49,1]] },
    // 100
    { hint: "This cell already has two lines.",
      set: [[105,2]] },
    // 101
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[36,1]] },
    // 102
    { hint: "This cell already has two lines.",
      set: [[97,2]] },
    // 103
    { hint: "This cell already has two lines.",
      set: [[98,2]] },
    // 104
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
