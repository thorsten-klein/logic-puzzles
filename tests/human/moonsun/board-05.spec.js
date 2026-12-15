// Moonsun, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('moonsun', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoibW9vbnN1biIsImQiOnsibiI6OCwiZyI6IjAxMDEwMDAwMDAwMDA1MDUwMTAxMDAwMDAwMDUwNTA1MDEwMTAwMDAwMDA1MDUwNDAxMDEwMTAwMDAwNTA1MDQwMTAxMDAwMDAwMDUwNTAzMDEwMTAwMDIwMDA1MDMwMzAxMDEwMDAyMDIwMzAzMDMwMjAyMDIwMjAyMDMwMzAzIiwibSI6IjAwMDAwMDAwMDAwMDAxMDEwMDAwMDIwMTEwMDAxMDIwMDIwMTIwMTAwMDEwMDAwMDIwMDAyMDEyMjAxMDAwMDAifX0',
  steps: [
    // 1
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[31,2]] },
    // 2
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[48,2]] },
    // 3
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[49,2]] },
    // 4
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[104,2]] },
    // 5
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[37,2]] },
    // 6
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[45,2]] },
    // 7
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[46,2]] },
    // 8
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[69,2]] },
    // 9
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[71,2]] },
    // 10
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[20,1]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[79,1]] },
    // 12
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 13
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[63,2]] },
    // 14
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[13,2]] },
    // 15
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[11,2]] },
    // 16
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[12,2]] },
    // 17
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[61,2]] },
    // 18
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[32,2]] },
    // 19
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[33,2]] },
    // 20
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[34,2]] },
    // 21
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[84,2]] },
    // 22
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[92,2]] },
    // 23
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[38,2]] },
    // 24
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[39,2]] },
    // 25
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[100,2]] },
    // 26
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[108,2]] },
    // 27
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[44,2]] },
    // 28
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[86,2]] },
    // 29
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[94,2]] },
    // 30
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[91,2]] },
    // 31
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[99,2]] },
    // 32
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[107,2]] },
    // 33
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[30,1]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[83,1]] },
    // 35
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[106,2]] },
    // 36
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[50,1]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[105,1]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 41
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[21,2]] },
    // 42
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[42,1]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[96,1]] },
    // 44
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[43,2],[97,2]] },
    // 45
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[98,2]] },
    // 46
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[29,2]] },
    // 47
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[23,2]] },
    // 48
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[36,1]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[90,1]] },
    // 50
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[82,2]] },
    // 51
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[1,2]] },
    // 52
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[8,2]] },
    // 53
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[0,2]] },
    // 54
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[56,2]] },
    // 55
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[57,2]] },
    // 56
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 57
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[64,2]] },
    // 58
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[65,2]] },
    // 59
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[14,2]] },
    // 60
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[72,2]] },
    // 61
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[80,2]] },
    // 62
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 63
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[73,2]] },
    // 64
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[22,2]] },
    // 65
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[81,2]] },
    // 66
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[74,2]] },
    // 67
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[28,1]] },
    // 68
    { hint: "The line must go on, and this is its only way out.",
      set: [[88,1]] },
    // 69
    { hint: "The line must go on, and this is its only way out.",
      set: [[89,1]] },
    // 70
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[35,2]] },
    // 71
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[47,2]] },
    // 72
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[55,1]] },
    // 73
    { hint: "The line must go on, and this is its only way out.",
      set: [[111,1]] },
    // 74
    { hint: "The line must go on, and this is its only way out.",
      set: [[103,1]] },
    // 75
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[40,2]] },
    // 76
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[27,2]] },
    // 77
    { hint: "The line must go on, and this is its only way out.",
      set: [[87,1]] },
    // 78
    { hint: "The line must go on, and this is its only way out.",
      set: [[95,1]] },
    // 79
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[41,2]] },
    // 80
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[102,2]] },
    // 81
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[110,2]] },
    // 82
    { hint: "The line must go on, and this is its only way out.",
      set: [[54,1]] },
    // 83
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[109,2]] },
    // 84
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[101,2]] },
    // 85
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[93,2]] },
    // 86
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[85,2]] },
    // 87
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[4,2]] },
    // 88
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[5,2]] },
    // 89
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[62,2]] },
    // 90
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[70,2]] },
    // 91
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[19,2]] },
    // 92
    { hint: "The line must go on, and this is its only way out.",
      set: [[78,1]] },
    // 93
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 94
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[18,1]] },
    // 95
    { hint: "The line must go on, and this is its only way out.",
      set: [[77,1]] },
    // 96
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[25,2]] },
    // 97
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[17,2]] },
    // 98
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[24,1]] },
    // 99
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[75,2]] },
    // 100
    { hint: "The line must go on, and this is its only way out.",
      set: [[76,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
