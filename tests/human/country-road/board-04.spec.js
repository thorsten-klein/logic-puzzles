// Country Road, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('country-road', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiY291bnRyeS1yb2FkIiwiZCI6eyJyIjo4LCJjIjo4LCJnIjoiMGIwYjBiMGIwYjBiMGIwYjBiMDgwODA5MGEwYjBiMGIwNzA3MDgwOTBhMGEwYjBiMDYwNjA2MDYwNjA2MGIwYjA2MDYwNjA2MDYwNjBjMDAwNTA0MDQwMjAxMDEwMTAwMDUwNTA0MDIwMjAzMDMwMzA0MDQwNDA0MDMwMzAzMDMiLCJuIjoiLTEsLTEsLTEsMywtMSwtMSw0LC0xLC0xLC0xLC0xLDIsLTEifX0',
  steps: [
    // 1
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[0,2]] },
    // 2
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[56,2]] },
    // 3
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 4
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[63,2]] },
    // 5
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 6
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[62,2]] },
    // 7
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[4,2]] },
    // 8
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[61,2]] },
    // 9
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[13,2]] },
    // 10
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[71,2]] },
    // 11
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[12,2]] },
    // 12
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[70,2]] },
    // 13
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[11,2]] },
    // 14
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[69,2]] },
    // 15
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[18,1]] },
    // 16
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[17,2]] },
    // 17
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[20,2]] },
    // 18
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[79,2]] },
    // 19
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 20
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[64,2]] },
    // 21
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[14,1],[72,1]] },
    // 22
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[8,1]] },
    // 23
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[1,2]] },
    // 24
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[57,2]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[65,1]] },
    // 26
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[15,2],[73,2]] },
    // 27
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[2,2]] },
    // 28
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[58,2]] },
    // 29
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[66,1]] },
    // 31
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[16,1]] },
    // 32
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[74,2]] },
    // 33
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[67,1]] },
    // 34
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[75,2]] },
    // 35
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[68,1]] },
    // 36
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[76,2]] },
    // 37
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[10,1]] },
    // 38
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[59,2]] },
    // 39
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[3,2]] },
    // 40
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[60,2]] },
    // 41
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[19,1]] },
    // 42
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[77,2]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[78,1]] },
    // 44
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[27,2]] },
    // 45
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[87,2]] },
    // 46
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[34,1],[95,1]] },
    // 47
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[33,2]] },
    // 48
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[21,1]] },
    // 49
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[80,2]] },
    // 50
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[89,2]] },
    // 51
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[90,2]] },
    // 52
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[28,1]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[88,1]] },
    // 54
    { hint: "The loop already enters and leaves this region. It crosses no more of its border.",
      set: [[26,2],[91,2],[92,2],[93,2]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[86,1]] },
    // 56
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[94,2]] },
    // 57
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[22,2]] },
    // 58
    { hint: "The line must go on, and this is its only way out.",
      set: [[81,1]] },
    // 59
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[29,2]] },
    // 60
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[23,2]] },
    // 61
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[82,2]] },
    // 62
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[30,2]] },
    // 63
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[24,2]] },
    // 64
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[83,2]] },
    // 65
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[31,2]] },
    // 66
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[25,2]] },
    // 67
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[84,2]] },
    // 68
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[85,2]] },
    // 69
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[32,2]] },
    // 70
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[35,2]] },
    // 71
    { hint: "The line must go on, and this is its only way out.",
      set: [[96,1]] },
    // 72
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[39,1]] },
    // 73
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[42,1]] },
    // 74
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[104,2]] },
    // 75
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[49,2]] },
    // 76
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[43,2]] },
    // 77
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[36,1]] },
    // 78
    { hint: "The line must go on, and this is its only way out.",
      set: [[97,1]] },
    // 79
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[105,2]] },
    // 80
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[50,2]] },
    // 81
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[37,2]] },
    // 82
    { hint: "The line must go on, and this is its only way out.",
      set: [[98,1]] },
    // 83
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[38,1],[99,1]] },
    // 84
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[100,2]] },
    // 85
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[40,1]] },
    // 86
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[101,2]] },
    // 87
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[41,1]] },
    // 88
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[102,2]] },
    // 89
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[103,2]] },
    // 90
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[44,2]] },
    // 91
    { hint: "The line must go on, and this is its only way out.",
      set: [[106,1]] },
    // 92
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
    // 93
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[45,1]] },
    // 94
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[107,2]] },
    // 95
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 96
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[47,2]] },
    // 97
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[48,2]] },
    // 98
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[110,2]] },
    // 99
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[111,2]] },
    // 100
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[55,2]] },
    // 101
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[54,2]] },
    // 102
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[46,1]] },
    // 103
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[108,2]] },
    // 104
    { hint: "The line must go on, and this is its only way out.",
      set: [[109,1]] },
    // 105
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
