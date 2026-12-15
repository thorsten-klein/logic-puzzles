// Konarupu, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('konarupu', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoia29uYXJ1cHUiLCJkIjp7Im4iOjcsImciOiIuLi4uLjQuLi4xMS4uLi40Li4uLi4uLjMuLi4zMi4yLi4zMi4xLjAuLjIwMi4uLjIzIn19',
  steps: [
    // 1
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[49,2]] },
    // 2
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[104,2]] },
    // 3
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[42,2]] },
    // 4
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[96,2]] },
    // 5
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[50,2]] },
    // 6
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[105,2]] },
    // 7
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[43,2]] },
    // 8
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[97,2]] },
    // 9
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[44,1]] },
    // 10
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[51,1]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[106,1]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[98,2]] },
    // 13
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[52,1]] },
    // 14
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[107,2]] },
    // 15
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[45,1]] },
    // 16
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[99,2]] },
    // 17
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[53,1]] },
    // 18
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[108,2]] },
    // 19
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[46,1]] },
    // 20
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[100,2]] },
    // 21
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[61,1]] },
    // 22
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[109,2]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[54,1]] },
    // 24
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[47,2]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[101,1]] },
    // 26
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[48,1]] },
    // 27
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[55,1]] },
    // 28
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[110,2]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[102,1]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[111,1]] },
    // 31
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[103,2]] },
    // 32
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[40,2]] },
    // 33
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[41,2]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[94,1]] },
    // 35
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[95,2]] },
    // 36
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[33,2]] },
    // 37
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[32,1]] },
    // 38
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[34,1]] },
    // 39
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[86,2]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[87,1]] },
    // 41
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[39,1]] },
    // 42
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[93,2]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[85,1]] },
    // 44
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[38,1]] },
    // 45
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[92,2]] },
    // 46
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[37,1]] },
    // 47
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[91,2]] },
    // 48
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[36,1]] },
    // 49
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[90,2]] },
    // 50
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[35,1]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[88,1]] },
    // 52
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[89,2]] },
    // 53
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[62,1]] },
    // 54
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[69,2]] },
    // 55
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[70,2]] },
    // 56
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[82,1]] },
    // 57
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[74,2]] },
    // 58
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[66,1]] },
    // 59
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[83,1]] },
    // 60
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[22,1]] },
    // 61
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[23,2]] },
    // 62
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[21,2]] },
    // 63
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[73,1]] },
    // 64
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[81,2]] },
    // 65
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[28,1]] },
    // 66
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[80,2]] },
    // 67
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[72,2]] },
    // 68
    { hint: "The line must go on, and this is its only way out.",
      set: [[29,1]] },
    // 69
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[30,2]] },
    // 70
    { hint: "The line must go on, and this is its only way out.",
      set: [[31,1]] },
    // 71
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[84,2]] },
    // 72
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[24,2]] },
    // 73
    { hint: "The line must go on, and this is its only way out.",
      set: [[75,1]] },
    // 74
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[14,2]] },
    // 75
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[64,2]] },
    // 76
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[15,1]] },
    // 77
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[65,2]] },
    // 78
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[16,2]] },
    // 79
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[0,2]] },
    // 80
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[56,2]] },
    // 81
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[7,2]] },
    // 82
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[1,2]] },
    // 83
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[57,2]] },
    // 84
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[8,2]] },
    // 85
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 86
    { hint: "The line must go on, and this is its only way out.",
      set: [[58,1]] },
    // 87
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[9,2]] },
    // 88
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[17,2]] },
    // 89
    { hint: "The line must go on, and this is its only way out.",
      set: [[67,1]] },
    // 90
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[3,2]] },
    // 91
    { hint: "The line must go on, and this is its only way out.",
      set: [[59,1]] },
    // 92
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[10,2]] },
    // 93
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[27,2]] },
    // 94
    { hint: "The line must go on, and this is its only way out.",
      set: [[79,1]] },
    // 95
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[25,2]] },
    // 96
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[76,2]] },
    // 97
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[4,1]] },
    // 98
    { hint: "The line must go on, and this is its only way out.",
      set: [[60,1]] },
    // 99
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[5,2]] },
    // 100
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
    // 101
    { hint: "The line must go on, and this is its only way out.",
      set: [[63,1]] },
    // 102
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[11,2]] },
    // 103
    { hint: "The line must go on, and this is its only way out.",
      set: [[68,1]] },
    // 104
    { hint: "The line must go on, and this is its only way out.",
      set: [[12,1]] },
    // 105
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[13,2]] },
    // 106
    { hint: "The line must go on, and this is its only way out.",
      set: [[71,1]] },
    // 107
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
    // 108
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[20,2]] },
    // 109
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[19,1]] },
    // 110
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[77,2]] },
    // 111
    { hint: "The line must go on, and this is its only way out.",
      set: [[78,1]] },
    // 112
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
