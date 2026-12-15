// Mintonette, board 04 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mintonette', 4, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoibWludG9uZXR0ZSIsImQiOnsibiI6OCwiZyI6Ii4uMDAuLi4uLi4uLi4wMy4uLjMwLi4uMDIxLi4uMDIyLi4yMC4uLi4uLi4uLjMwLjAuMDIuLi4uMC4uLjMwLi4ifX0',
  steps: [
    // 1
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[0,1],[56,1]] },
    // 2
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[6,1],[63,1]] },
    // 3
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[55,1],[111,1]] },
    // 4
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[12,2]] },
    // 5
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[16,2]] },
    // 6
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[21,2]] },
    // 7
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[26,2]] },
    // 8
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[27,2]] },
    // 9
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[30,2]] },
    // 10
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[40,2]] },
    // 11
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[44,2]] },
    // 12
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[51,1]] },
    // 13
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[53,2]] },
    // 14
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[79,2]] },
    // 15
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[87,1]] },
    // 16
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[94,2]] },
    // 17
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[33,1]] },
    // 18
    { hint: "No simple step is left. Here is one line.",
      set: [[1,1]] },
    // 19
    { hint: "This cell already has two lines.",
      set: [[57,2]] },
    // 20
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[2,2],[58,2]] },
    // 21
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[8,1]] },
    // 22
    { hint: "No simple step is left. Here is one line.",
      set: [[3,1]] },
    // 23
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[59,2]] },
    // 24
    { hint: "No simple step is left. Here is one line.",
      set: [[4,1]] },
    // 25
    { hint: "This cell already has two lines.",
      set: [[60,2]] },
    // 26
    { hint: "No simple step is left. Here is one line.",
      set: [[5,1]] },
    // 27
    { hint: "This cell already has two lines.",
      set: [[61,2]] },
    // 28
    { hint: "This cell already has two lines.",
      set: [[62,2]] },
    // 29
    { hint: "No simple step is left. Here is one line.",
      set: [[9,1]] },
    // 30
    { hint: "This cell already has two lines.",
      set: [[66,2]] },
    // 31
    { hint: "No simple step is left. Here is one line.",
      set: [[10,1]] },
    // 32
    { hint: "This cell already has two lines.",
      set: [[67,2]] },
    // 33
    { hint: "No simple step is left. Here is one line.",
      set: [[11,1]] },
    // 34
    { hint: "This cell already has two lines.",
      set: [[68,2]] },
    // 35
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[69,2]] },
    // 36
    { hint: "No simple step is left. Here is one line.",
      set: [[13,1]] },
    // 37
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[70,2]] },
    // 38
    { hint: "This cell already has two lines.",
      set: [[71,2]] },
    // 39
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[20,1]] },
    // 40
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[85,2]] },
    // 41
    { hint: "No simple step is left. Here is one line.",
      set: [[15,1]] },
    // 42
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[74,2]] },
    // 43
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[64,1]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[65,1]] },
    // 46
    { hint: "This cell already has two lines.",
      set: [[14,2],[73,2]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 48
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[80,2]] },
    // 49
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[28,1],[88,1]] },
    // 50
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[22,1]] },
    // 51
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[81,2]] },
    // 52
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[23,1]] },
    // 53
    { hint: "This cell already has two lines.",
      set: [[82,2]] },
    // 54
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[17,1]] },
    // 55
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[75,2]] },
    // 56
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[19,1]] },
    // 57
    { hint: "This cell already has two lines.",
      set: [[78,2]] },
    // 58
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[86,1]] },
    // 59
    { hint: "This cell already has two lines.",
      set: [[34,2]] },
    // 60
    { hint: "The line must go on, and this is its only way out.",
      set: [[95,1]] },
    // 61
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[24,1]] },
    // 62
    { hint: "This cell already has two lines.",
      set: [[83,2]] },
    // 63
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[18,1]] },
    // 64
    { hint: "This cell already has two lines.",
      set: [[76,2]] },
    // 65
    { hint: "This cell already has two lines.",
      set: [[77,2]] },
    // 66
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[25,1]] },
    // 67
    { hint: "This cell already has two lines.",
      set: [[84,2]] },
    // 68
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[31,1]] },
    // 69
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[91,2]] },
    // 70
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[32,1]] },
    // 71
    { hint: "This cell already has two lines.",
      set: [[92,2]] },
    // 72
    { hint: "This cell already has two lines.",
      set: [[93,2]] },
    // 73
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[35,2]] },
    // 74
    { hint: "The line must go on, and this is its only way out.",
      set: [[96,1]] },
    // 75
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[42,2],[104,2]] },
    // 76
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[49,1]] },
    // 77
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[37,1]] },
    // 78
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[54,1]] },
    // 79
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[109,2]] },
    // 80
    { hint: "This cell already has two lines.",
      set: [[110,2]] },
    // 81
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[47,1]] },
    // 82
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[97,1]] },
    // 83
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[98,2]] },
    // 84
    { hint: "No simple step is left. Here is one line.",
      set: [[29,1]] },
    // 85
    { hint: "This cell already has two lines.",
      set: [[89,2]] },
    // 86
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[90,2]] },
    // 87
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 88
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[38,1]] },
    // 89
    { hint: "This cell already has two lines.",
      set: [[99,2]] },
    // 90
    { hint: "No simple step is left. Here is one line.",
      set: [[39,1]] },
    // 91
    { hint: "This cell already has two lines.",
      set: [[100,2]] },
    // 92
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[101,2]] },
    // 93
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
    // 94
    { hint: "No simple step is left. Here is one line.",
      set: [[43,1]] },
    // 95
    { hint: "This cell already has two lines.",
      set: [[105,2]] },
    // 96
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[106,2]] },
    // 97
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 98
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[45,2]] },
    // 99
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[107,1]] },
    // 100
    { hint: "The line must go on, and this is its only way out.",
      set: [[108,1]] },
    // 101
    { hint: "This cell already has two lines.",
      set: [[52,2]] },
    // 102
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[41,2]] },
    // 103
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[102,1]] },
    // 104
    { hint: "The line must go on, and this is its only way out.",
      set: [[103,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
