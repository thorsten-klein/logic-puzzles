// Pipelink, board 05 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('pipelink', 5, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoicGlwZWxpbmsiLCJkIjp7Im4iOjgsImUiOiIyLDMsNCw1LDcsOCw5LDEwLDExLDE1LDE2LDE3LDE4LDIyLDIzLDI0LDM2LDM3LDQyLDQzLDQ1LDQ3LDUwLDUxLDUyLDUzLDcxLDc5LDgwLDg0LDg1LDg2LDkyLDkzLDk0LDk1LDEwMCwxMDEsMTAyIn19',
  steps: [
    // 1
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[0,1]] },
    // 2
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[1,1]] },
    // 3
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[6,1]] },
    // 4
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[12,1]] },
    // 5
    { hint: "This cell already has its two lines.",
      set: [[13,2]] },
    // 6
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[14,1]] },
    // 7
    { hint: "This cell already has its two lines.",
      set: [[20,2]] },
    // 8
    { hint: "This cell already has its two lines.",
      set: [[21,2]] },
    // 9
    { hint: "This cell already has its two lines.",
      set: [[25,2]] },
    // 10
    { hint: "This cell already has its two lines.",
      set: [[28,2]] },
    // 11
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[29,1]] },
    // 12
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[35,1]] },
    // 13
    { hint: "This cell already has its two lines.",
      set: [[38,2]] },
    // 14
    { hint: "This cell already has its two lines.",
      set: [[39,2]] },
    // 15
    { hint: "This cell already has its two lines.",
      set: [[40,2]] },
    // 16
    { hint: "This cell already has its two lines.",
      set: [[41,2]] },
    // 17
    { hint: "This cell already has its two lines.",
      set: [[46,2]] },
    // 18
    { hint: "This cell already has its two lines.",
      set: [[48,2]] },
    // 19
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[49,1]] },
    // 20
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[54,1]] },
    // 21
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[55,1]] },
    // 22
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[56,1]] },
    // 23
    { hint: "This cell already has its two lines.",
      set: [[57,2]] },
    // 24
    { hint: "This cell already has its two lines.",
      set: [[58,2]] },
    // 25
    { hint: "This cell already has its two lines.",
      set: [[59,2]] },
    // 26
    { hint: "This cell already has its two lines.",
      set: [[60,2]] },
    // 27
    { hint: "This cell already has its two lines.",
      set: [[61,2]] },
    // 28
    { hint: "This cell already has its two lines.",
      set: [[62,2]] },
    // 29
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[63,1]] },
    // 30
    { hint: "This cell already has its two lines.",
      set: [[64,2]] },
    // 31
    { hint: "This cell already has its two lines.",
      set: [[65,2]] },
    // 32
    { hint: "This cell already has its two lines.",
      set: [[66,2]] },
    // 33
    { hint: "This cell already has its two lines.",
      set: [[67,2]] },
    // 34
    { hint: "This cell already has its two lines.",
      set: [[68,2]] },
    // 35
    { hint: "This cell already has its two lines.",
      set: [[69,2]] },
    // 36
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[70,1]] },
    // 37
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[72,1]] },
    // 38
    { hint: "This cell already has its two lines.",
      set: [[73,2]] },
    // 39
    { hint: "This cell already has its two lines.",
      set: [[74,2]] },
    // 40
    { hint: "This cell already has its two lines.",
      set: [[75,2]] },
    // 41
    { hint: "This cell already has its two lines.",
      set: [[76,2]] },
    // 42
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[81,1]] },
    // 43
    { hint: "This cell already has its two lines.",
      set: [[82,2]] },
    // 44
    { hint: "This cell already has its two lines.",
      set: [[83,2]] },
    // 45
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[88,1]] },
    // 46
    { hint: "This cell already has its two lines.",
      set: [[89,2]] },
    // 47
    { hint: "This cell already has its two lines.",
      set: [[96,2]] },
    // 48
    { hint: "This cell already has its two lines.",
      set: [[97,2]] },
    // 49
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[103,1]] },
    // 50
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[104,1]] },
    // 51
    { hint: "This cell already has its two lines.",
      set: [[105,2]] },
    // 52
    { hint: "This cell already has its two lines.",
      set: [[106,2]] },
    // 53
    { hint: "This cell already has its two lines.",
      set: [[107,2]] },
    // 54
    { hint: "This cell already has its two lines.",
      set: [[108,2]] },
    // 55
    { hint: "This cell already has its two lines.",
      set: [[109,2]] },
    // 56
    { hint: "This cell already has its two lines.",
      set: [[110,2]] },
    // 57
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[111,1]] },
    // 58
    { hint: "Suppose a line goes here. Then the lines form more than one loop. So this gets a cross.",
      set: [[19,2]] },
    // 59
    { hint: "This cell already has its two lines.",
      set: [[26,2]] },
    // 60
    { hint: "This cell already has its two lines.",
      set: [[27,2]] },
    // 61
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[30,1]] },
    // 62
    { hint: "This cell already has its two lines.",
      set: [[31,2]] },
    // 63
    { hint: "This cell already has its two lines.",
      set: [[32,2]] },
    // 64
    { hint: "This cell already has its two lines.",
      set: [[33,2]] },
    // 65
    { hint: "This cell already has its two lines.",
      set: [[34,2]] },
    // 66
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[44,1]] },
    // 67
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[77,1]] },
    // 68
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[78,1]] },
    // 69
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[87,1]] },
    // 70
    { hint: "This cell already has its two lines.",
      set: [[90,2]] },
    // 71
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[91,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
