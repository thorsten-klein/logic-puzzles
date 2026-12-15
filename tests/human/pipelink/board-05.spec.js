// Pipelink, board 05 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('pipelink', 5, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoicGlwZWxpbmsiLCJkIjp7Im4iOjgsImUiOiIyLDQsOCw5LDEwLDEyLDE3LDIzLDI0LDMwLDMxLDM2LDM3LDM4LDM5LDQyLDQzLDQ2LDUwLDY0LDY1LDcxLDcyLDczLDc3LDc4LDc5LDgwLDg0LDg1LDg2LDg3LDk0LDk1LDEwMiwxMDMifX0',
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
    { hint: "This cell already has its two lines.",
      set: [[7,2]] },
    // 5
    { hint: "This cell already has its two lines.",
      set: [[13,2]] },
    // 6
    { hint: "This cell already has its two lines.",
      set: [[14,2]] },
    // 7
    { hint: "This cell already has its two lines.",
      set: [[15,2]] },
    // 8
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[16,1]] },
    // 9
    { hint: "This cell already has its two lines.",
      set: [[20,2]] },
    // 10
    { hint: "This cell already has its two lines.",
      set: [[21,2]] },
    // 11
    { hint: "This cell already has its two lines.",
      set: [[22,2]] },
    // 12
    { hint: "This cell already has its two lines.",
      set: [[25,2]] },
    // 13
    { hint: "This cell already has its two lines.",
      set: [[26,2]] },
    // 14
    { hint: "This cell already has its two lines.",
      set: [[27,2]] },
    // 15
    { hint: "This cell already has its two lines.",
      set: [[28,2]] },
    // 16
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[29,1]] },
    // 17
    { hint: "This cell already has its two lines.",
      set: [[33,2]] },
    // 18
    { hint: "This cell already has its two lines.",
      set: [[34,2]] },
    // 19
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[35,1]] },
    // 20
    { hint: "This cell already has its two lines.",
      set: [[40,2]] },
    // 21
    { hint: "This cell already has its two lines.",
      set: [[41,2]] },
    // 22
    { hint: "This cell already has its two lines.",
      set: [[48,2]] },
    // 23
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[49,1]] },
    // 24
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[55,1]] },
    // 25
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[56,1]] },
    // 26
    { hint: "This cell already has its two lines.",
      set: [[57,2]] },
    // 27
    { hint: "This cell already has its two lines.",
      set: [[58,2]] },
    // 28
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[63,1]] },
    // 29
    { hint: "This cell already has its two lines.",
      set: [[66,2]] },
    // 30
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[74,1]] },
    // 31
    { hint: "This cell already has its two lines.",
      set: [[76,2]] },
    // 32
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[81,1]] },
    // 33
    { hint: "This cell already has its two lines.",
      set: [[82,2]] },
    // 34
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[88,1]] },
    // 35
    { hint: "This cell already has its two lines.",
      set: [[89,2]] },
    // 36
    { hint: "This cell already has its two lines.",
      set: [[90,2]] },
    // 37
    { hint: "This cell already has its two lines.",
      set: [[96,2]] },
    // 38
    { hint: "This cell already has its two lines.",
      set: [[97,2]] },
    // 39
    { hint: "This cell already has its two lines.",
      set: [[98,2]] },
    // 40
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[104,1]] },
    // 41
    { hint: "This cell already has its two lines.",
      set: [[105,2]] },
    // 42
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[111,1]] },
    // 43
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[3,1]] },
    // 44
    { hint: "This cell already has its two lines.",
      set: [[59,2]] },
    // 45
    { hint: "This cell already has its two lines.",
      set: [[60,2]] },
    // 46
    { hint: "This cell already has its two lines.",
      set: [[67,2]] },
    // 47
    { hint: "This cell already has its two lines.",
      set: [[75,2]] },
    // 48
    { hint: "This cell already has its two lines.",
      set: [[83,2]] },
    // 49
    { hint: "This cell already has its two lines.",
      set: [[91,2]] },
    // 50
    { hint: "This cell already has its two lines.",
      set: [[99,2]] },
    // 51
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[5,1]] },
    // 52
    { hint: "This cell already has its two lines.",
      set: [[19,2]] },
    // 53
    { hint: "This cell already has its two lines.",
      set: [[61,2]] },
    // 54
    { hint: "This cell already has its two lines.",
      set: [[62,2]] },
    // 55
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[70,1]] },
    // 56
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[11,1]] },
    // 57
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[18,1]] },
    // 58
    { hint: "This cell already has its two lines.",
      set: [[68,2]] },
    // 59
    { hint: "This cell already has its two lines.",
      set: [[69,2]] },
    // 60
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[44,1]] },
    // 61
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[51,1]] },
    // 62
    { hint: "This cell already has its two lines.",
      set: [[106,2]] },
    // 63
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[45,1]] },
    // 64
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[52,1]] },
    // 65
    { hint: "This cell already has its two lines.",
      set: [[107,2]] },
    // 66
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[47,1]] },
    // 67
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[54,1]] },
    // 68
    { hint: "This cell already has its two lines.",
      set: [[110,2]] },
    // 69
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[53,1]] },
    // 70
    { hint: "This cell already has its two lines.",
      set: [[32,2]] },
    // 71
    { hint: "This cell already has its two lines.",
      set: [[92,2]] },
    // 72
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[93,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
