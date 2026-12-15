// Moonsun, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('moonsun', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibW9vbnN1biIsImQiOnsibiI6NywiZyI6IjAwMDUwNTA1MDUwNTA1MDAwNTA1MDEwMTA1MDQwMDAwMDEwMTA0MDQwNDAwMDAwMTAxMDMwMzAzMDAwMDAxMDEwMzAzMDMwMjAyMDIwMjAyMDMwMzAyMDIwMjAyMDIwMzAzIiwibSI6IjEwMDAwMDAwMDIwMDIwMDEwMjAxMTAwMjAxMjAwMDAyMjAyMDAxMDAxMDAwMDIwMDAifX0',
  steps: [
    // 1
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[0,1]] },
    // 2
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 3
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[8,2]] },
    // 4
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 5
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[22,2]] },
    // 6
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[27,2]] },
    // 7
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[45,2]] },
    // 8
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[46,2]] },
    // 9
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[51,2]] },
    // 10
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[7,1]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 12
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[60,2]] },
    // 13
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[21,2]] },
    // 14
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[67,2]] },
    // 15
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[28,1]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[74,1]] },
    // 17
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 19
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[34,2]] },
    // 20
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[35,2]] },
    // 21
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[38,2]] },
    // 22
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[39,2]] },
    // 23
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[80,2]] },
    // 24
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[70,2]] },
    // 25
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[30,2]] },
    // 26
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[77,2]] },
    // 27
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[36,2]] },
    // 28
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[37,2]] },
    // 29
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[78,2]] },
    // 30
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[79,2]] },
    // 31
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[31,2]] },
    // 32
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[71,2]] },
    // 33
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[32,1]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 35
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[33,1]] },
    // 36
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[73,2]] },
    // 37
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[81,2]] },
    // 38
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[40,2]] },
    // 39
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[25,2]] },
    // 40
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[26,1]] },
    // 41
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[65,2]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[66,1]] },
    // 43
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[41,2]] },
    // 44
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[82,2]] },
    // 45
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[75,2]] },
    // 46
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[83,2]] },
    // 47
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[76,2]] },
    // 48
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[29,1]] },
    // 49
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[68,2]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[69,1]] },
    // 51
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[23,1]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[61,1]] },
    // 53
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[62,2]] },
    // 54
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 55
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[52,2]] },
    // 56
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[53,2]] },
    // 57
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 58
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[16,2]] },
    // 59
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[14,1]] },
    // 60
    { hint: "The line must go on, and this is its only way out.",
      set: [[59,1]] },
    // 61
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[20,2]] },
    // 62
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[13,2]] },
    // 63
    { hint: "The line must go on, and this is its only way out.",
      set: [[58,1]] },
    // 64
    { hint: "The line must go on, and this is its only way out.",
      set: [[19,1]] },
    // 65
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[1,2]] },
    // 66
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 67
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 68
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 69
    { hint: "The line must go on, and this is its only way out.",
      set: [[4,1]] },
    // 70
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[50,2]] },
    // 71
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[12,1]] },
    // 72
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[56,2]] },
    // 73
    { hint: "The line must go on, and this is its only way out.",
      set: [[57,1]] },
    // 74
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[18,2],[64,2]] },
    // 75
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[63,2]] },
    // 76
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[24,2]] },
    // 77
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[17,1]] },
    // 78
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[54,2]] },
    // 79
    { hint: "The line must go on, and this is its only way out.",
      set: [[55,1]] },
    // 80
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 81
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 82
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[48,2]] },
    // 83
    { hint: "The line must go on, and this is its only way out.",
      set: [[11,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
