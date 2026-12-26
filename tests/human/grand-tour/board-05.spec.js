// Grand Tour, board 05 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('grand-tour', 5, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZ3JhbmQtdG91ciIsImQiOnsibiI6MTAsImUiOiIxMCwxMiwyNiwyOCwzMiwzMywzOCw0MCw1MCw1MSw1Miw1OCw2Miw2NCw2NSw3Niw3NywxMDMsMTA0LDEwNywxMTcsMTE5LDE0MCwxNDIsMTUzLDE2OCwxNzgiLCJwcmVzZXQiOiIwMDAwMDAwMDAwMTAxMDAwMDAwMDAwMDAwMDEwMTAwMDExMDAwMjEwMTAwMDAwMDAwMTExMTAwMDAwMTAwMDEwMTEwMDAwMDAwMDAwMTEwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMTEwMDEwMDAwMDAwMDAxMDEwMDAwMDAwMDAwMDAwMDAwMDAwMDEwMTAwMDAwMDAwMDAxMDAwMDAwMDAwMDAwMDAxMDAwMDAwMDAwMTAifX0',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[0,1],[90,1]] },
    // 2
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[8,1],[99,1]] },
    // 3
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[11,2],[93,2]] },
    // 4
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[2,1],[3,1]] },
    // 5
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[13,2],[94,2]] },
    // 6
    { hint: "The line must go on, and this is its only way out.",
      set: [[4,1]] },
    // 7
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[24,2],[25,2]] },
    // 8
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[109,2]] },
    // 9
    { hint: "The line must go on, and this is its only way out.",
      set: [[17,1]] },
    // 10
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[116,2],[126,2]] },
    // 11
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[23,1],[106,1]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[34,2],[127,2]] },
    // 13
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[135,2],[145,2]] },
    // 14
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[136,2],[146,2]] },
    // 15
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[41,1],[42,1]] },
    // 16
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[125,2]] },
    // 17
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[137,2],[147,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 19
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[152,2],[162,2]] },
    // 20
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[66,2],[163,2]] },
    // 21
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[165,2],[175,2]] },
    // 22
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[79,2],[80,2]] },
    // 23
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[169,1],[179,1]] },
    // 24
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[81,1],[170,1]] },
    // 25
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[85,1],[86,1]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[89,1]] },
    // 27
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[88,2]] },
    // 28
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[87,1],[177,1]] },
    // 29
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[176,2]] },
    // 30
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[21,2]] },
    // 31
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[71,2]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[159,1]] },
    // 33
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[149,2]] },
    // 34
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[53,1],[139,1]] },
    // 35
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[138,2],[148,2]] },
    // 36
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[98,2]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[7,1]] },
    // 38
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[158,2]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[61,1]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[70,1]] },
    // 41
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[157,2]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[60,1]] },
    // 43
    { hint: "Suppose F1–F2 gets a cross.\nThen F2–F3 and F2–G2 get a line: the loop must pass through the cell at F2, and only these sides are open.\nNow the loop closes too early. So F1–F2 gets a line.",
      set: [[95,1]] },
    // 44
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[5,2]] },
    // 45
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[6,1],[96,1]] },
    // 46
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[97,2]] },
    // 47
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[14,2],[15,2]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[105,1]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[16,1]] },
    // 50
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[108,2]] },
    // 51
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[22,2],[115,2]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[114,1]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[118,1]] },
    // 54
    { hint: "The line must go on, and this is its only way out.",
      set: [[31,1]] },
    // 55
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[30,2],[124,2]] },
    // 56
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[35,2]] },
    // 57
    { hint: "The line must go on, and this is its only way out.",
      set: [[128,1]] },
    // 58
    { hint: "The line must go on, and this is its only way out.",
      set: [[129,1]] },
    // 59
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[44,2]] },
    // 60
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[134,2]] },
    // 61
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 62
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[123,2],[133,2]] },
    // 63
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[29,1],[113,1]] },
    // 64
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[20,2]] },
    // 65
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[112,2],[122,2]] },
    // 66
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[19,1],[102,1]] },
    // 67
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[92,2]] },
    // 68
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 69
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[91,2]] },
    // 70
    { hint: "The line must go on, and this is its only way out.",
      set: [[132,1]] },
    // 71
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[46,2],[47,2]] },
    // 72
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[48,1],[143,1]] },
    // 73
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[144,2]] },
    // 74
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[56,2],[57,2]] },
    // 75
    { hint: "The line must go on, and this is its only way out.",
      set: [[55,1]] },
    // 76
    { hint: "The line must go on, and this is its only way out.",
      set: [[154,1]] },
    // 77
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[101,2]] },
    // 78
    { hint: "The line must go on, and this is its only way out.",
      set: [[9,1]] },
    // 79
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[100,2]] },
    // 80
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[18,1],[110,1]] },
    // 81
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[111,2]] },
    // 82
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[27,2]] },
    // 83
    { hint: "The line must go on, and this is its only way out.",
      set: [[120,1]] },
    // 84
    { hint: "The line must go on, and this is its only way out.",
      set: [[121,1]] },
    // 85
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[36,2]] },
    // 86
    { hint: "The line must go on, and this is its only way out.",
      set: [[130,1]] },
    // 87
    { hint: "The line must go on, and this is its only way out.",
      set: [[131,1]] },
    // 88
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[45,2]] },
    // 89
    { hint: "The line must go on, and this is its only way out.",
      set: [[141,1]] },
    // 90
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[54,2],[151,2]] },
    // 91
    { hint: "The line must go on, and this is its only way out.",
      set: [[150,1]] },
    // 92
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[63,2]] },
    // 93
    { hint: "The line must go on, and this is its only way out.",
      set: [[160,1]] },
    // 94
    { hint: "The line must go on, and this is its only way out.",
      set: [[161,1]] },
    // 95
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[72,2]] },
    // 96
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[171,2]] },
    // 97
    { hint: "The line must go on, and this is its only way out.",
      set: [[73,1]] },
    // 98
    { hint: "The line must go on, and this is its only way out.",
      set: [[82,1]] },
    // 99
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[172,2]] },
    // 100
    { hint: "The line must go on, and this is its only way out.",
      set: [[74,1]] },
    // 101
    { hint: "The line must go on, and this is its only way out.",
      set: [[83,1]] },
    // 102
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[173,2]] },
    // 103
    { hint: "The line must go on, and this is its only way out.",
      set: [[75,1]] },
    // 104
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[164,2],[174,2]] },
    // 105
    { hint: "The line must go on, and this is its only way out.",
      set: [[67,1]] },
    // 106
    { hint: "The line must go on, and this is its only way out.",
      set: [[84,1]] },
    // 107
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[78,2]] },
    // 108
    { hint: "The line must go on, and this is its only way out.",
      set: [[166,1]] },
    // 109
    { hint: "The line must go on, and this is its only way out.",
      set: [[167,1]] },
    // 110
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[69,2]] },
    // 111
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[155,2]] },
    // 112
    { hint: "The line must go on, and this is its only way out.",
      set: [[59,1]] },
    // 113
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[156,2]] },
    // 114
    { hint: "The line must go on, and this is its only way out.",
      set: [[68,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
