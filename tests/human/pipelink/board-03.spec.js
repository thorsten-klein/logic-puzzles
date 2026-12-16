// Pipelink, board 03 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('pipelink', 3, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoicGlwZWxpbmsiLCJkIjp7Im4iOjYsImUiOiIxLDE4LDIxLDIyLDI3LDM0LDM2LDM5LDQxLDQyLDQzLDQ3LDQ4LDQ5LDUyLDU3In19',
  steps: [
    // 1
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[0,1]] },
    // 2
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[2,1]] },
    // 3
    { hint: "This cell already has its two lines.",
      set: [[3,2]] },
    // 4
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[4,1]] },
    // 5
    { hint: "This cell already has its two lines.",
      set: [[5,2]] },
    // 6
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[6,1]] },
    // 7
    { hint: "This cell already has its two lines.",
      set: [[9,2]] },
    // 8
    { hint: "This cell already has its two lines.",
      set: [[10,2]] },
    // 9
    { hint: "This cell already has its two lines.",
      set: [[11,2]] },
    // 10
    { hint: "This cell already has its two lines.",
      set: [[14,2]] },
    // 11
    { hint: "This cell already has its two lines.",
      set: [[15,2]] },
    // 12
    { hint: "This cell already has its two lines.",
      set: [[16,2]] },
    // 13
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[17,1]] },
    // 14
    { hint: "This cell already has its two lines.",
      set: [[20,2]] },
    // 15
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[25,1]] },
    // 16
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[26,1]] },
    // 17
    { hint: "This cell already has its two lines.",
      set: [[28,2]] },
    // 18
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[29,1]] },
    // 19
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[30,1]] },
    // 20
    { hint: "This cell already has its two lines.",
      set: [[31,2]] },
    // 21
    { hint: "This cell already has its two lines.",
      set: [[32,2]] },
    // 22
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[33,1]] },
    // 23
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[35,1]] },
    // 24
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[37,1]] },
    // 25
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[44,1]] },
    // 26
    { hint: "This cell already has its two lines.",
      set: [[50,2]] },
    // 27
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[54,1]] },
    // 28
    { hint: "This cell already has its two lines.",
      set: [[55,2]] },
    // 29
    { hint: "This cell already has its two lines.",
      set: [[56,2]] },
    // 30
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[58,1]] },
    // 31
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[59,1]] },
    // 32
    { hint: "Suppose a line goes here. Then the lines form more than one loop. So this gets a cross.",
      set: [[7,2]] },
    // 33
    { hint: "This cell already has its two lines.",
      set: [[8,2]] },
    // 34
    { hint: "This cell already has its two lines.",
      set: [[12,2]] },
    // 35
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[38,1]] },
    // 36
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[40,1]] },
    // 37
    { hint: "Suppose this gets a cross. Then the lines form more than one loop. So a line goes here.",
      set: [[13,1]] },
    // 38
    { hint: "This cell already has its two lines.",
      set: [[19,2]] },
    // 39
    { hint: "This cell already has its two lines.",
      set: [[23,2]] },
    // 40
    { hint: "This cell already has its two lines.",
      set: [[24,2]] },
    // 41
    { hint: "This cell already has its two lines.",
      set: [[45,2]] },
    // 42
    { hint: "This cell already has its two lines.",
      set: [[46,2]] },
    // 43
    { hint: "This cell already has its two lines.",
      set: [[51,2]] },
    // 44
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[53,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
