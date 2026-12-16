// Pipelink, board 04 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('pipelink', 4, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoicGlwZWxpbmsiLCJkIjp7Im4iOjgsImUiOiIxLDIsMywxMSwxNywxOCwxOSwyNCwyNSwyNiwyNywzMSwzMiwzMywzNywzOCw0Niw0Nyw1MCw1MSw1Miw1Myw2Miw2NCw2Niw3MCw3MSw3Miw3Myw3OSw4MCw4MSw4OCw4OSw5MCw5NiwxMDMifX0',
  steps: [
    // 1
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[0,1]] },
    // 2
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[4,1]] },
    // 3
    { hint: "This cell already has its two lines.",
      set: [[5,2]] },
    // 4
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[6,1]] },
    // 5
    { hint: "This cell already has its two lines.",
      set: [[7,2]] },
    // 6
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[8,1]] },
    // 7
    { hint: "This cell already has its two lines.",
      set: [[9,2]] },
    // 8
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[10,1]] },
    // 9
    { hint: "This cell already has its two lines.",
      set: [[12,2]] },
    // 10
    { hint: "This cell already has its two lines.",
      set: [[13,2]] },
    // 11
    { hint: "This cell already has its two lines.",
      set: [[14,2]] },
    // 12
    { hint: "This cell already has its two lines.",
      set: [[15,2]] },
    // 13
    { hint: "This cell already has its two lines.",
      set: [[20,2]] },
    // 14
    { hint: "This cell already has its two lines.",
      set: [[21,2]] },
    // 15
    { hint: "This cell already has its two lines.",
      set: [[22,2]] },
    // 16
    { hint: "This cell already has its two lines.",
      set: [[28,2]] },
    // 17
    { hint: "This cell already has its two lines.",
      set: [[29,2]] },
    // 18
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[34,1]] },
    // 19
    { hint: "This cell already has its two lines.",
      set: [[35,2]] },
    // 20
    { hint: "This cell already has its two lines.",
      set: [[36,2]] },
    // 21
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[39,1]] },
    // 22
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[40,1]] },
    // 23
    { hint: "This cell already has its two lines.",
      set: [[41,2]] },
    // 24
    { hint: "This cell already has its two lines.",
      set: [[42,2]] },
    // 25
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[43,1]] },
    // 26
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[44,1]] },
    // 27
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[45,1]] },
    // 28
    { hint: "This cell already has its two lines.",
      set: [[48,2]] },
    // 29
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[49,1]] },
    // 30
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[54,1]] },
    // 31
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[55,1]] },
    // 32
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[56,1]] },
    // 33
    { hint: "This cell already has its two lines.",
      set: [[57,2]] },
    // 34
    { hint: "This cell already has its two lines.",
      set: [[58,2]] },
    // 35
    { hint: "This cell already has its two lines.",
      set: [[59,2]] },
    // 36
    { hint: "This cell already has its two lines.",
      set: [[60,2]] },
    // 37
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[61,1]] },
    // 38
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[63,1]] },
    // 39
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[65,1]] },
    // 40
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[67,1]] },
    // 41
    { hint: "This cell already has its two lines.",
      set: [[68,2]] },
    // 42
    { hint: "This cell already has its two lines.",
      set: [[69,2]] },
    // 43
    { hint: "This cell already has its two lines.",
      set: [[76,2]] },
    // 44
    { hint: "This cell already has its two lines.",
      set: [[77,2]] },
    // 45
    { hint: "This cell already has its two lines.",
      set: [[78,2]] },
    // 46
    { hint: "This cell already has its two lines.",
      set: [[84,2]] },
    // 47
    { hint: "This cell already has its two lines.",
      set: [[85,2]] },
    // 48
    { hint: "This cell already has its two lines.",
      set: [[86,2]] },
    // 49
    { hint: "This cell already has its two lines.",
      set: [[87,2]] },
    // 50
    { hint: "This cell already has its two lines.",
      set: [[91,2]] },
    // 51
    { hint: "This cell already has its two lines.",
      set: [[92,2]] },
    // 52
    { hint: "This cell already has its two lines.",
      set: [[93,2]] },
    // 53
    { hint: "This cell already has its two lines.",
      set: [[94,2]] },
    // 54
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[95,1]] },
    // 55
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[97,1]] },
    // 56
    { hint: "This cell already has its two lines.",
      set: [[98,2]] },
    // 57
    { hint: "This cell already has its two lines.",
      set: [[99,2]] },
    // 58
    { hint: "This cell already has its two lines.",
      set: [[100,2]] },
    // 59
    { hint: "This cell already has its two lines.",
      set: [[101,2]] },
    // 60
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[102,1]] },
    // 61
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[104,1]] },
    // 62
    { hint: "This cell already has its two lines.",
      set: [[105,2]] },
    // 63
    { hint: "This cell already has its two lines.",
      set: [[106,2]] },
    // 64
    { hint: "This cell already has its two lines.",
      set: [[107,2]] },
    // 65
    { hint: "This cell already has its two lines.",
      set: [[108,2]] },
    // 66
    { hint: "This cell already has its two lines.",
      set: [[109,2]] },
    // 67
    { hint: "This cell already has its two lines.",
      set: [[110,2]] },
    // 68
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[111,1]] },
    // 69
    { hint: "Suppose a line goes here. Then the lines form more than one loop. So this gets a cross.",
      set: [[16,2]] },
    // 70
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[74,1]] },
    // 71
    { hint: "This cell already has its two lines.",
      set: [[75,2]] },
    // 72
    { hint: "Suppose this gets a cross. Then the lines form more than one loop. So a line goes here.",
      set: [[23,1]] },
    // 73
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[30,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
