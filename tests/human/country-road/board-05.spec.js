// Country Road, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('country-road', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoiY291bnRyeS1yb2FkIiwiZCI6eyJyIjo5LCJjIjo5LCJnIjoiMDIwMjAyMDIwNDA1MDkwOTA5MDIwMjAyMDQwNDA1MDkwOTA5MDEwMjAzMDQwNTA1MDkwOTA5MDEwMzAzMDUwNTA1MDkwOTA5MDEwNTA1MDUwNTA1MDkwOTA5MDEwNTA1MDUwNTA2MDkwOTA5MDAwNTA1MDgwODA2MDcwOTA5MDAwNTA1MDgwODA3MDcwOTA5MDAwMDA5MDkwOTA5MDkwOTA5IiwibiI6Ii0xLC0xLDUsLTEsLTEsNSwtMSwtMSwtMSwyIn19',
  steps: [
    // 1
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 2
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[80,2]] },
    // 3
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 4
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[79,2]] },
    // 5
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 6
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[89,2]] },
    // 7
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[14,2]] },
    // 8
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[88,2]] },
    // 9
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[23,2]] },
    // 10
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[98,2]] },
    // 11
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[22,2]] },
    // 12
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[97,2]] },
    // 13
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[31,2]] },
    // 14
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[107,2]] },
    // 15
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[30,2]] },
    // 16
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[106,2]] },
    // 17
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[39,2]] },
    // 18
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[116,2]] },
    // 19
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[38,2]] },
    // 20
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[115,2]] },
    // 21
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[47,2]] },
    // 22
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[125,2]] },
    // 23
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[46,2]] },
    // 24
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[124,2]] },
    // 25
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[55,2]] },
    // 26
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[134,2]] },
    // 27
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[63,2]] },
    // 28
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[143,2]] },
    // 29
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[71,2]] },
    // 30
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[70,2]] },
    // 31
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[142,2]] },
    // 32
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[54,2]] },
    // 33
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[133,2]] },
    // 34
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[62,2]] },
    // 35
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[132,1]] },
    // 36
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[0,1]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 38
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[4,1]] },
    // 39
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[77,1]] },
    // 41
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[78,2]] },
    // 42
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[12,2]] },
    // 43
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[13,2]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[86,1]] },
    // 45
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[87,2]] },
    // 46
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[19,2]] },
    // 47
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[21,2]] },
    // 48
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[96,2]] },
    // 49
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[26,2]] },
    // 50
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[3,2]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[76,1]] },
    // 52
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[2,2]] },
    // 53
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[75,2]] },
    // 54
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[8,2]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[81,1]] },
    // 56
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 57
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[11,1],[84,1]] },
    // 58
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[85,2]] },
    // 59
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[16,2]] },
    // 60
    { hint: "The line must go on, and this is its only way out.",
      set: [[90,1]] },
    // 61
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[18,1]] },
    // 62
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[93,2]] },
    // 63
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[17,2]] },
    // 64
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[24,2]] },
    // 65
    { hint: "The line must go on, and this is its only way out.",
      set: [[99,1]] },
    // 66
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[27,2]] },
    // 67
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[102,2]] },
    // 68
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[25,1]] },
    // 69
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[29,2]] },
    // 70
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[105,2]] },
    // 71
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[20,2]] },
    // 72
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[94,2]] },
    // 73
    { hint: "The line must go on, and this is its only way out.",
      set: [[95,1]] },
    // 74
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[28,2]] },
    // 75
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[103,2]] },
    // 76
    { hint: "The line must go on, and this is its only way out.",
      set: [[104,1]] },
    // 77
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[32,2]] },
    // 78
    { hint: "The line must go on, and this is its only way out.",
      set: [[108,1]] },
    // 79
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[33,2]] },
    // 80
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[34,2]] },
    // 81
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[35,2]] },
    // 82
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[111,2]] },
    // 83
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[36,2]] },
    // 84
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[112,2]] },
    // 85
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[37,2]] },
    // 86
    { hint: "The line must go on, and this is its only way out.",
      set: [[113,1]] },
    // 87
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[114,2]] },
    // 88
    { hint: "The loop already enters and leaves this region. It crosses no more of its border.",
      set: [[40,2],[44,2],[48,2],[50,2],[56,2],[58,2],[100,2],[101,2],[120,2],[121,2],[136,2],[137,2]] },
    // 89
    { hint: "The line must go on, and this is its only way out.",
      set: [[91,1]] },
    // 90
    { hint: "The line must go on, and this is its only way out.",
      set: [[82,1]] },
    // 91
    { hint: "The line must go on, and this is its only way out.",
      set: [[92,1]] },
    // 92
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[83,2]] },
    // 93
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[109,2]] },
    // 94
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[110,2]] },
    // 95
    { hint: "The line must go on, and this is its only way out.",
      set: [[117,1]] },
    // 96
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[43,2]] },
    // 97
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[42,2]] },
    // 98
    { hint: "The line must go on, and this is its only way out.",
      set: [[126,1]] },
    // 99
    { hint: "The line must go on, and this is its only way out.",
      set: [[135,1]] },
    // 100
    { hint: "The line must go on, and this is its only way out.",
      set: [[64,1]] },
    // 101
    { hint: "The line must go on, and this is its only way out.",
      set: [[65,1]] },
    // 102
    { hint: "The line must go on, and this is its only way out.",
      set: [[66,1]] },
    // 103
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[51,1],[129,1]] },
    // 104
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[1,2]] },
    // 105
    { hint: "The line must go on, and this is its only way out.",
      set: [[73,1]] },
    // 106
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[74,2]] },
    // 107
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[9,2]] },
    // 108
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[41,2]] },
    // 109
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[118,2]] },
    // 110
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[119,2]] },
    // 111
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[45,2]] },
    // 112
    { hint: "The line must go on, and this is its only way out.",
      set: [[122,1]] },
    // 113
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[123,2]] },
    // 114
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 115
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[52,2],[131,2]] },
    // 116
    { hint: "The line must go on, and this is its only way out.",
      set: [[130,1]] },
    // 117
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[59,2]] },
    // 118
    { hint: "The line must go on, and this is its only way out.",
      set: [[138,1]] },
    // 119
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[67,2]] },
    // 120
    { hint: "The loop already enters and leaves this region. It crosses no more of its border.",
      set: [[139,2],[140,2],[141,2]] },
    // 121
    { hint: "The line must go on, and this is its only way out.",
      set: [[60,1]] },
    // 122
    { hint: "The line must go on, and this is its only way out.",
      set: [[61,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
