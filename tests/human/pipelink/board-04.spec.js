// Pipelink, board 04 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('pipelink', 4, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoicGlwZWxpbmsiLCJkIjp7Im4iOjgsImUiOiIyLDMsNCw4LDI0LDI3LDI5LDMzLDM3LDQwLDQyLDQ0LDQ1LDQ3LDUwLDUxLDUyLDUzLDU0LDY0LDY1LDcxLDcyLDczLDc0LDc3LDc4LDc5LDgxLDgyLDgzLDg0LDg1LDkxLDkyLDEwMiJ9fQ',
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
    { hint: "This cell already has its two lines.",
      set: [[20,2]] },
    // 9
    { hint: "This cell already has its two lines.",
      set: [[25,2]] },
    // 10
    { hint: "This cell already has its two lines.",
      set: [[26,2]] },
    // 11
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[34,1]] },
    // 12
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[35,1]] },
    // 13
    { hint: "This cell already has its two lines.",
      set: [[38,2]] },
    // 14
    { hint: "This cell already has its two lines.",
      set: [[41,2]] },
    // 15
    { hint: "This cell already has its two lines.",
      set: [[48,2]] },
    // 16
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[49,1]] },
    // 17
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[55,1]] },
    // 18
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[56,1]] },
    // 19
    { hint: "This cell already has its two lines.",
      set: [[57,2]] },
    // 20
    { hint: "This cell already has its two lines.",
      set: [[58,2]] },
    // 21
    { hint: "This cell already has its two lines.",
      set: [[59,2]] },
    // 22
    { hint: "This cell already has its two lines.",
      set: [[60,2]] },
    // 23
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[63,1]] },
    // 24
    { hint: "This cell already has its two lines.",
      set: [[76,2]] },
    // 25
    { hint: "This cell already has its two lines.",
      set: [[86,2]] },
    // 26
    { hint: "This cell already has its two lines.",
      set: [[87,2]] },
    // 27
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[88,1]] },
    // 28
    { hint: "This cell already has its two lines.",
      set: [[94,2]] },
    // 29
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[95,1]] },
    // 30
    { hint: "This cell already has its two lines.",
      set: [[96,2]] },
    // 31
    { hint: "This cell already has its two lines.",
      set: [[99,2]] },
    // 32
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[103,1]] },
    // 33
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[104,1]] },
    // 34
    { hint: "This cell already has its two lines.",
      set: [[105,2]] },
    // 35
    { hint: "This cell already has its two lines.",
      set: [[106,2]] },
    // 36
    { hint: "This cell already has its two lines.",
      set: [[107,2]] },
    // 37
    { hint: "This cell already has its two lines.",
      set: [[108,2]] },
    // 38
    { hint: "This cell already has its two lines.",
      set: [[109,2]] },
    // 39
    { hint: "This cell already has its two lines.",
      set: [[110,2]] },
    // 40
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[111,1]] },
    // 41
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[5,1]] },
    // 42
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[12,1]] },
    // 43
    { hint: "This cell already has its two lines.",
      set: [[19,2]] },
    // 44
    { hint: "This cell already has its two lines.",
      set: [[61,2]] },
    // 45
    { hint: "This cell already has its two lines.",
      set: [[62,2]] },
    // 46
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[70,1]] },
    // 47
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[9,1]] },
    // 48
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[16,1]] },
    // 49
    { hint: "This cell already has its two lines.",
      set: [[66,2]] },
    // 50
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[10,1]] },
    // 51
    { hint: "This cell already has its two lines.",
      set: [[67,2]] },
    // 52
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[11,1]] },
    // 53
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[17,1]] },
    // 54
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[18,1]] },
    // 55
    { hint: "This cell already has its two lines.",
      set: [[21,2]] },
    // 56
    { hint: "This cell already has its two lines.",
      set: [[22,2]] },
    // 57
    { hint: "This cell already has its two lines.",
      set: [[23,2]] },
    // 58
    { hint: "This cell already has its two lines.",
      set: [[28,2]] },
    // 59
    { hint: "This cell already has its two lines.",
      set: [[68,2]] },
    // 60
    { hint: "This cell already has its two lines.",
      set: [[69,2]] },
    // 61
    { hint: "This cell already has its two lines.",
      set: [[75,2]] },
    // 62
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[80,1]] },
    // 63
    { hint: "This cell already has its two lines.",
      set: [[89,2]] },
    // 64
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[36,1]] },
    // 65
    { hint: "This cell already has its two lines.",
      set: [[30,2]] },
    // 66
    { hint: "This cell already has its two lines.",
      set: [[31,2]] },
    // 67
    { hint: "This cell already has its two lines.",
      set: [[32,2]] },
    // 68
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[43,1]] },
    // 69
    { hint: "This cell already has its two lines.",
      set: [[90,2]] },
    // 70
    { hint: "This cell already has its two lines.",
      set: [[93,2]] },
    // 71
    { hint: "This cell already has its two lines.",
      set: [[97,2]] },
    // 72
    { hint: "This cell already has its two lines.",
      set: [[98,2]] },
    // 73
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[39,1]] },
    // 74
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[46,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
