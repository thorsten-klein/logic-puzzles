// Konarupu, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('konarupu', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoia29uYXJ1cHUiLCJkIjp7Im4iOjYsImciOiIuLjMuLi4uMi4uLjQuLjIxLi4uLi4uNC4uMzMzLi4wMTIuLjMifX0',
  steps: [
    // 1
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[11,1]] },
    // 2
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 3
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[17,1]] },
    // 4
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[16,2]] },
    // 5
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[36,2]] },
    // 6
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[77,2]] },
    // 7
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[30,2]] },
    // 8
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[70,2]] },
    // 9
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[37,2]] },
    // 10
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[78,2]] },
    // 11
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[31,2]] },
    // 12
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[71,2]] },
    // 13
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[32,1]] },
    // 14
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[38,2]] },
    // 15
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[79,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 17
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[33,2]] },
    // 18
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[26,2]] },
    // 19
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[25,1]] },
    // 20
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[65,2]] },
    // 21
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[24,2]] },
    // 22
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[63,2]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[64,1]] },
    // 24
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[39,2]] },
    // 25
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[80,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[73,1]] },
    // 27
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[27,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[66,1]] },
    // 29
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[28,1]] },
    // 30
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[29,2]] },
    // 31
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[34,1]] },
    // 32
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[35,2]] },
    // 33
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[40,2]] },
    // 34
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[81,2]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[74,1]] },
    // 36
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[67,2]] },
    // 37
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[75,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[68,1]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[82,1]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[83,1]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[76,1]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[69,1]] },
    // 44
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[23,2]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[62,1]] },
    // 46
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[55,2]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
    // 49
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[47,2]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[4,1]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[54,1]] },
    // 52
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[61,2]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[22,1]] },
    // 54
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[20,2]] },
    // 55
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[21,2]] },
    // 56
    { hint: "The line must go on, and this is its only way out.",
      set: [[59,1]] },
    // 57
    { hint: "The line must go on, and this is its only way out.",
      set: [[60,1]] },
    // 58
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[3,1]] },
    // 59
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[46,2]] },
    // 60
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[9,1]] },
    // 61
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 62
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[15,2]] },
    // 63
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[45,2]] },
    // 64
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 65
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[1,2]] },
    // 66
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 67
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[8,2]] },
    // 68
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 69
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[14,2]] },
    // 70
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[7,1]] },
    // 71
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[51,2]] },
    // 72
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[13,1]] },
    // 73
    { hint: "The line must go on, and this is its only way out.",
      set: [[58,1]] },
    // 74
    { hint: "The line must go on, and this is its only way out.",
      set: [[19,1]] },
    // 75
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[18,2],[57,2]] },
    // 76
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[56,2]] },
    // 77
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[0,2]] },
    // 78
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[42,2]] },
    // 79
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[43,2]] },
    // 80
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[6,1]] },
    // 81
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 82
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[50,2]] },
    // 83
    { hint: "The line must go on, and this is its only way out.",
      set: [[12,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
