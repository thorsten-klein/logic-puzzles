// Konarupu, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('konarupu', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoia29uYXJ1cHUiLCJkIjp7Im4iOjYsImciOiIuMzQuLjA0Li4uLi40Li4uMi4yMy4uLi4yMy4wLi4uMi4uMi4ifX0',
  steps: [
    // 1
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 2
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[48,2]] },
    // 3
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[4,2]] },
    // 4
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[47,2]] },
    // 5
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[6,1]] },
    // 6
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 7
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[8,1]] },
    // 8
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 9
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[11,2]] },
    // 10
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[55,2]] },
    // 11
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 12
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[54,2]] },
    // 13
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[12,1]] },
    // 14
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[13,2]] },
    // 15
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[18,1]] },
    // 16
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[19,2]] },
    // 17
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[44,1]] },
    // 18
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[51,2]] },
    // 19
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[0,1]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 21
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[49,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[56,1]] },
    // 23
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[63,2]] },
    // 24
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[43,2]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 26
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[2,2]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 28
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[57,2]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[64,1]] },
    // 30
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[3,1]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
    // 33
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[52,2]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 35
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[24,2]] },
    // 36
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[70,2]] },
    // 37
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[25,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[71,1]] },
    // 39
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[20,1]] },
    // 40
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[26,1]] },
    // 41
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[30,1]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[77,1]] },
    // 43
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2],[78,2]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 46
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[32,1]] },
    // 47
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[14,1]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[58,1]] },
    // 49
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[65,2]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 51
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[79,2]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
    // 53
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[59,2]] },
    // 54
    { hint: "The line must go on, and this is its only way out.",
      set: [[15,1]] },
    // 55
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[16,2],[60,2]] },
    // 56
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[73,2]] },
    // 57
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[21,1]] },
    // 58
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[66,2]] },
    // 59
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 60
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[22,1]] },
    // 61
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[67,2]] },
    // 62
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[17,2]] },
    // 63
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[61,2]] },
    // 64
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[62,2]] },
    // 65
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[23,2]] },
    // 66
    { hint: "The line must go on, and this is its only way out.",
      set: [[68,1]] },
    // 67
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[69,2]] },
    // 68
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[28,1]] },
    // 69
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[74,2]] },
    // 70
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[29,2],[75,2]] },
    // 71
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[76,2]] },
    // 72
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[33,1]] },
    // 73
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[80,2]] },
    // 74
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 75
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[34,1]] },
    // 76
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[81,2]] },
    // 77
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 78
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[35,2]] },
    // 79
    { hint: "The line must go on, and this is its only way out.",
      set: [[82,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
