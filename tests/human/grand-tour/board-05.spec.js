// Grand Tour, board 05 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('grand-tour', 5, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZ3JhbmQtdG91ciIsImQiOnsibiI6MTAsImUiOiIxLDE0LDE5LDMzLDM0LDUxLDY2LDcwLDc0LDc5LDg2LDk0LDEwMCwxMDUsMTA2LDEwOCwxMTQsMTE2LDEyMSwxMjMsMTI1LDEyOSwxMzcsMTM5LDE0MiwxNDgsMTUyLDE2NCwxNjcsMTczIn19',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[0,1],[90,1]] },
    // 2
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[91,2]] },
    // 3
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[8,1],[99,1]] },
    // 4
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[9,2]] },
    // 5
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[10,1],[101,1]] },
    // 6
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[13,2],[95,2]] },
    // 7
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[4,1],[5,1]] },
    // 8
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[3,2]] },
    // 9
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[2,1],[93,1]] },
    // 10
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[92,2]] },
    // 11
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[15,2],[96,2]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
    // 13
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[18,2],[111,2]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[110,1]] },
    // 15
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[23,2],[24,2]] },
    // 16
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[32,2],[126,2]] },
    // 17
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[117,2],[127,2]] },
    // 18
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[25,1],[107,1]] },
    // 19
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[26,2],[118,2]] },
    // 20
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[109,1],[119,1]] },
    // 21
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[17,2]] },
    // 22
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[35,2]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[128,1]] },
    // 24
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[44,2]] },
    // 25
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[52,2],[147,2]] },
    // 26
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[55,2],[56,2]] },
    // 27
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[67,2],[154,2]] },
    // 28
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[69,2],[157,2]] },
    // 29
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[60,1],[61,1]] },
    // 30
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[62,2],[158,2]] },
    // 31
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[149,1],[159,1]] },
    // 32
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[53,2]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[138,1]] },
    // 34
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[43,2]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 36
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[75,2],[163,2]] },
    // 37
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[78,2],[177,2]] },
    // 38
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[81,1],[170,1]] },
    // 39
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[87,1],[88,1]] },
    // 40
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[176,2]] },
    // 41
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[77,1],[166,1]] },
    // 42
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[89,1],[179,1]] },
    // 43
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[178,2]] },
    // 44
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[16,2]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[97,1]] },
    // 46
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[7,2]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[98,1]] },
    // 48
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[102,2]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[11,1]] },
    // 50
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[12,2],[103,2]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[104,1]] },
    // 52
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[21,2],[22,2]] },
    // 53
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[20,1],[113,1]] },
    // 54
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[112,2]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[115,1]] },
    // 56
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[29,2],[30,2]] },
    // 57
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[28,1],[122,1]] },
    // 58
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[27,2]] },
    // 59
    { hint: "The line must go on, and this is its only way out.",
      set: [[120,1]] },
    // 60
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2]] },
    // 61
    { hint: "The line must go on, and this is its only way out.",
      set: [[124,1]] },
    // 62
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[37,2]] },
    // 63
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[136,2]] },
    // 64
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 65
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[40,2],[135,2]] },
    // 66
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[146,2]] },
    // 67
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 68
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[168,2]] },
    // 69
    { hint: "The line must go on, and this is its only way out.",
      set: [[71,1]] },
    // 70
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[169,2]] },
    // 71
    { hint: "The line must go on, and this is its only way out.",
      set: [[80,1]] },
    // 72
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[46,2]] },
    // 73
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[49,1]] },
    // 74
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[145,2]] },
    // 75
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[38,2]] },
    // 76
    { hint: "The line must go on, and this is its only way out.",
      set: [[132,1]] },
    // 77
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[47,2]] },
    // 78
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[39,2]] },
    // 79
    { hint: "The line must go on, and this is its only way out.",
      set: [[133,1]] },
    // 80
    { hint: "The line must go on, and this is its only way out.",
      set: [[134,1]] },
    // 81
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[48,2],[144,2]] },
    // 82
    { hint: "The line must go on, and this is its only way out.",
      set: [[143,1]] },
    // 83
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[57,1],[58,1]] },
    // 84
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[153,2]] },
    // 85
    { hint: "The line must go on, and this is its only way out.",
      set: [[65,1]] },
    // 86
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[64,2],[162,2]] },
    // 87
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[36,2]] },
    // 88
    { hint: "The line must go on, and this is its only way out.",
      set: [[130,1]] },
    // 89
    { hint: "The line must go on, and this is its only way out.",
      set: [[131,1]] },
    // 90
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[45,2]] },
    // 91
    { hint: "The line must go on, and this is its only way out.",
      set: [[140,1]] },
    // 92
    { hint: "The line must go on, and this is its only way out.",
      set: [[141,1]] },
    // 93
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[54,2]] },
    // 94
    { hint: "The line must go on, and this is its only way out.",
      set: [[150,1]] },
    // 95
    { hint: "The line must go on, and this is its only way out.",
      set: [[151,1]] },
    // 96
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[59,2]] },
    // 97
    { hint: "The line must go on, and this is its only way out.",
      set: [[155,1]] },
    // 98
    { hint: "The line must go on, and this is its only way out.",
      set: [[156,1]] },
    // 99
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[68,2]] },
    // 100
    { hint: "The line must go on, and this is its only way out.",
      set: [[165,1]] },
    // 101
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[76,2],[175,2]] },
    // 102
    { hint: "The line must go on, and this is its only way out.",
      set: [[174,1]] },
    // 103
    { hint: "The line must go on, and this is its only way out.",
      set: [[85,1]] },
    // 104
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[84,2]] },
    // 105
    { hint: "The line must go on, and this is its only way out.",
      set: [[83,1]] },
    // 106
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[63,2]] },
    // 107
    { hint: "The line must go on, and this is its only way out.",
      set: [[160,1]] },
    // 108
    { hint: "The line must go on, and this is its only way out.",
      set: [[161,1]] },
    // 109
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[72,2]] },
    // 110
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[171,2]] },
    // 111
    { hint: "The line must go on, and this is its only way out.",
      set: [[73,1]] },
    // 112
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[172,2]] },
    // 113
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
