// Moonsun, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('moonsun', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibW9vbnN1biIsImQiOnsibiI6NywiZyI6IjAzMDMwMzAzMDMwMzAzMDEwMTAxMDMwMDAzMDMwMTAxMDAwMDAwMDMwMzAxMDAwMDAwMDAwMzAzMDEwMTAwMDAwMDAzMDMwMTAxMDEwMjAyMDIwMzAxMDEwMjAyMDIwMzAzIiwibSI6IjAwMDAwMTAwMDAwMTAwMDAyMDAyMDEwMDExMTAyMDEyMDAwMDIxMjAyMDAwMTAwMDAifX0',
  steps: [
    // 1
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[22,2]] },
    // 2
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[26,2]] },
    // 3
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[31,2]] },
    // 4
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[61,2]] },
    // 5
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[63,2]] },
    // 6
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[66,2]] },
    // 7
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[27,2]] },
    // 8
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[73,2]] },
    // 9
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[13,2]] },
    // 10
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[14,2]] },
    // 11
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[18,2]] },
    // 12
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[56,2]] },
    // 13
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[24,1]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[70,1]] },
    // 15
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[32,2]] },
    // 16
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[51,2]] },
    // 17
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[58,2]] },
    // 18
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[72,2]] },
    // 19
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[79,2]] },
    // 20
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[25,1]] },
    // 21
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[64,2],[71,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[65,1]] },
    // 23
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[30,1]] },
    // 24
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[77,2]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[78,1]] },
    // 26
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[36,2]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
    // 29
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[0,2]] },
    // 30
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[42,2]] },
    // 31
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[1,2]] },
    // 32
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[43,2]] },
    // 33
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[2,2]] },
    // 34
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[44,2]] },
    // 35
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 36
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[49,2]] },
    // 37
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[12,2]] },
    // 38
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 39
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[50,2]] },
    // 40
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[8,2]] },
    // 41
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[57,2]] },
    // 42
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[19,2]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[20,1]] },
    // 44
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[33,2]] },
    // 45
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[80,2]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 47
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[34,2]] },
    // 48
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[35,2]] },
    // 49
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[40,1]] },
    // 50
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[81,2]] },
    // 51
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[74,2]] },
    // 52
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[4,2]] },
    // 53
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[3,2]] },
    // 54
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[45,2]] },
    // 55
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[46,2]] },
    // 56
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 57
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[47,2]] },
    // 58
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[48,2]] },
    // 59
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 60
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[52,2]] },
    // 61
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[10,1]] },
    // 62
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 63
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 64
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[59,2]] },
    // 65
    { hint: "The line must go on, and this is its only way out.",
      set: [[21,1]] },
    // 66
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[16,2]] },
    // 67
    { hint: "The line must go on, and this is its only way out.",
      set: [[60,1]] },
    // 68
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[67,2]] },
    // 69
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[28,2]] },
    // 70
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[11,2]] },
    // 71
    { hint: "The line must go on, and this is its only way out.",
      set: [[54,1]] },
    // 72
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[55,2]] },
    // 73
    { hint: "The line must go on, and this is its only way out.",
      set: [[17,1]] },
    // 74
    { hint: "The line must go on, and this is its only way out.",
      set: [[62,1]] },
    // 75
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[23,2]] },
    // 76
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[68,2]] },
    // 77
    { hint: "The line must go on, and this is its only way out.",
      set: [[69,1]] },
    // 78
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[29,2]] },
    // 79
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[75,2]] },
    // 80
    { hint: "The line must go on, and this is its only way out.",
      set: [[76,1]] },
    // 81
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[82,2]] },
    // 82
    { hint: "The line must go on, and this is its only way out.",
      set: [[83,1]] },
    // 83
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
