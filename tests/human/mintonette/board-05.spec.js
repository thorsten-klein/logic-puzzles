// Mintonette, board 05 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mintonette', 5, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoibWludG9uZXR0ZSIsImQiOnsibiI6OCwiZyI6Ii4uLi4uLi4uLjAwMDYuLi4wMTAwMC4wMC4uMTAuLi4uLi4uMTA0Li4wLi4uLjQuLjAxMDEwMC4uLi4uLjAwLi4ifX0',
  steps: [
    // 1
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[0,1],[56,1]] },
    // 2
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[6,1],[63,1]] },
    // 3
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[49,1],[104,1]] },
    // 4
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[42,2],[96,2]] },
    // 5
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[55,1],[111,1]] },
    // 6
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 7
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[32,2]] },
    // 8
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[50,1]] },
    // 9
    { hint: "This cell already has two lines.",
      set: [[105,2]] },
    // 10
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[51,1]] },
    // 11
    { hint: "This cell already has two lines.",
      set: [[106,2]] },
    // 12
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[52,1]] },
    // 13
    { hint: "This cell already has two lines.",
      set: [[107,2]] },
    // 14
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[53,2],[108,2]] },
    // 15
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[68,2]] },
    // 16
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[93,2]] },
    // 17
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[101,2]] },
    // 18
    { hint: "No simple step is left. Here is one line.",
      set: [[1,1]] },
    // 19
    { hint: "This cell already has two lines.",
      set: [[57,2]] },
    // 20
    { hint: "No simple step is left. Here is one line.",
      set: [[2,1]] },
    // 21
    { hint: "This cell already has two lines.",
      set: [[58,2]] },
    // 22
    { hint: "No simple step is left. Here is one line.",
      set: [[4,1]] },
    // 23
    { hint: "No simple step is left. Here is one line.",
      set: [[5,1]] },
    // 24
    { hint: "This cell already has two lines.",
      set: [[61,2]] },
    // 25
    { hint: "This cell already has two lines.",
      set: [[62,2]] },
    // 26
    { hint: "No simple step is left. Here is one line.",
      set: [[7,1]] },
    // 27
    { hint: "This cell already has two lines.",
      set: [[64,2]] },
    // 28
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[8,2],[65,2]] },
    // 29
    { hint: "No simple step is left. Here is one line.",
      set: [[12,1]] },
    // 30
    { hint: "No simple step is left. Here is one line.",
      set: [[13,1]] },
    // 31
    { hint: "This cell already has two lines.",
      set: [[70,2]] },
    // 32
    { hint: "This cell already has two lines.",
      set: [[71,2]] },
    // 33
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[3,2]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[59,1]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[60,1]] },
    // 36
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[9,2],[67,2]] },
    // 37
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[66,1]] },
    // 38
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[11,2]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[69,1]] },
    // 40
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[15,2],[16,2],[74,2]] },
    // 41
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[80,1]] },
    // 42
    { hint: "No simple step is left. Here is one line.",
      set: [[19,1]] },
    // 43
    { hint: "This cell already has two lines.",
      set: [[18,2],[77,2]] },
    // 44
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[20,2],[78,2]] },
    // 45
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[79,1]] },
    // 46
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[95,1]] },
    // 47
    { hint: "No simple step is left. Here is one line.",
      set: [[25,1]] },
    // 48
    { hint: "No simple step is left. Here is one line.",
      set: [[26,1]] },
    // 49
    { hint: "This cell already has two lines.",
      set: [[85,2]] },
    // 50
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[33,1]] },
    // 51
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[94,2]] },
    // 52
    { hint: "No simple step is left. Here is one line.",
      set: [[40,1]] },
    // 53
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[39,2]] },
    // 54
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[46,2]] },
    // 55
    { hint: "No simple step is left. Here is one line.",
      set: [[72,1]] },
    // 56
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[14,2]] },
    // 57
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[73,1]] },
    // 58
    { hint: "This cell already has two lines.",
      set: [[21,2]] },
    // 59
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[22,2]] },
    // 60
    { hint: "The line must go on, and this is its only way out.",
      set: [[81,1]] },
    // 61
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[28,2]] },
    // 62
    { hint: "The line must go on, and this is its only way out.",
      set: [[88,1]] },
    // 63
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[35,2]] },
    // 64
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[29,2]] },
    // 65
    { hint: "The line must go on, and this is its only way out.",
      set: [[89,1]] },
    // 66
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[23,2]] },
    // 67
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[82,1]] },
    // 68
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[30,2]] },
    // 69
    { hint: "The line must go on, and this is its only way out.",
      set: [[90,1]] },
    // 70
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[36,2]] },
    // 71
    { hint: "The line must go on, and this is its only way out.",
      set: [[97,1]] },
    // 72
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[43,2]] },
    // 73
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[37,2]] },
    // 74
    { hint: "The line must go on, and this is its only way out.",
      set: [[98,1]] },
    // 75
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[44,2]] },
    // 76
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[31,2]] },
    // 77
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[45,2]] },
    // 78
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[99,1]] },
    // 79
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[100,1]] },
    // 80
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[38,2]] },
    // 81
    { hint: "The line must go on, and this is its only way out.",
      set: [[91,1]] },
    // 82
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[83,2]] },
    // 83
    { hint: "The line must go on, and this is its only way out.",
      set: [[92,1]] },
    // 84
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[84,2]] },
    // 85
    { hint: "No simple step is left. Here is one line.",
      set: [[75,1]] },
    // 86
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[17,2]] },
    // 87
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[76,1]] },
    // 88
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[24,2]] },
    // 89
    { hint: "No simple step is left. Here is one line.",
      set: [[86,1]] },
    // 90
    { hint: "This cell already has two lines.",
      set: [[27,2]] },
    // 91
    { hint: "The line must go on, and this is its only way out.",
      set: [[87,1]] },
    // 92
    { hint: "This cell already has two lines.",
      set: [[34,2]] },
    // 93
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[41,2]] },
    // 94
    { hint: "The line must go on, and this is its only way out.",
      set: [[102,1]] },
    // 95
    { hint: "The line must go on, and this is its only way out.",
      set: [[103,1]] },
    // 96
    { hint: "This cell already has two lines.",
      set: [[48,2]] },
    // 97
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[47,2]] },
    // 98
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[109,1]] },
    // 99
    { hint: "The line must go on, and this is its only way out.",
      set: [[110,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
