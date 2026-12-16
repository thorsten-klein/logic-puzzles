// Country Road, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('country-road', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiY291bnRyeS1yb2FkIiwiZCI6eyJyIjo3LCJjIjo3LCJnIjoiMDgwODA4MDgwMDAwMDEwODA4MDgwODA4MDAwMTA4MDUwNTA4MDgwMDAxMDUwNTA1MDYwNzAxMDEwNDA0MDQwNjA3MDEwMTAzMDMwNDA2MDYwNjAxMDMwMzAzMDIwMjAyMDIiLCJuIjoiLTEsNCwtMSw1LC0xLC0xLDIsLTEsMiJ9fQ',
  steps: [
    // 1
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[0,2]] },
    // 2
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[42,2]] },
    // 3
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[1,2]] },
    // 4
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[43,2]] },
    // 5
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[2,2]] },
    // 6
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[44,2]] },
    // 7
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 8
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[49,2]] },
    // 9
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[12,2]] },
    // 10
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[56,2]] },
    // 11
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[18,1],[63,1]] },
    // 12
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 13
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[50,2]] },
    // 14
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[13,1],[57,1]] },
    // 15
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[19,2],[64,2]] },
    // 16
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[24,1]] },
    // 17
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[70,2]] },
    // 18
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[26,2]] },
    // 19
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[30,1]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[77,1]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 22
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[78,2]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 24
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[32,2]] },
    // 25
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[38,1]] },
    // 26
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[79,2]] },
    // 27
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[39,1]] },
    // 28
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[80,2]] },
    // 29
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[25,1]] },
    // 30
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[71,2]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[31,1]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 33
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[65,2]] },
    // 34
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[33,2]] },
    // 35
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[73,2]] },
    // 36
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[40,1]] },
    // 37
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[81,2]] },
    // 38
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[41,1]] },
    // 39
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[82,2]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[83,1]] },
    // 41
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 42
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[48,2]] },
    // 43
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[4,1],[47,1]] },
    // 44
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 45
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[11,2]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[54,1]] },
    // 47
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[55,2]] },
    // 48
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[17,2]] },
    // 49
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[62,2]] },
    // 50
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[35,2]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[76,1]] },
    // 52
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[34,2]] },
    // 53
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[74,2]] },
    // 54
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[75,2]] },
    // 55
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[23,2]] },
    // 56
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[69,2]] },
    // 57
    { hint: "The line must go on, and this is its only way out.",
      set: [[29,1]] },
    // 58
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[27,1]] },
    // 59
    { hint: "The line must go on, and this is its only way out.",
      set: [[66,1]] },
    // 60
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[21,2]] },
    // 61
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[8,2]] },
    // 62
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[51,2]] },
    // 63
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[14,2]] },
    // 64
    { hint: "The line must go on, and this is its only way out.",
      set: [[58,1]] },
    // 65
    { hint: "The line must go on, and this is its only way out.",
      set: [[20,1]] },
    // 66
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[59,2]] },
    // 67
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[28,2]] },
    // 68
    { hint: "The line must go on, and this is its only way out.",
      set: [[67,1]] },
    // 69
    { hint: "The line must go on, and this is its only way out.",
      set: [[68,1]] },
    // 70
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[22,2]] },
    // 71
    { hint: "The line must go on, and this is its only way out.",
      set: [[60,1]] },
    // 72
    { hint: "The line must go on, and this is its only way out.",
      set: [[61,1]] },
    // 73
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[16,2]] },
    // 74
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[3,2]] },
    // 75
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[45,2]] },
    // 76
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
    // 77
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 78
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[52,2]] },
    // 79
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
