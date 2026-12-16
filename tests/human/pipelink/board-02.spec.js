// Pipelink, board 02 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('pipelink', 2, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoicGlwZWxpbmsiLCJkIjp7Im4iOjYsImUiOiIxLDIsMyw3LDI3LDI4LDM2LDQxLDQyLDQzLDQ1LDQ3LDQ4LDQ5LDUzLDU2In19',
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
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[8,1]] },
    // 6
    { hint: "This cell already has its two lines.",
      set: [[9,2]] },
    // 7
    { hint: "This cell already has its two lines.",
      set: [[10,2]] },
    // 8
    { hint: "This cell already has its two lines.",
      set: [[11,2]] },
    // 9
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[12,1]] },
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
      set: [[16,2]] },
    // 14
    { hint: "This cell already has its two lines.",
      set: [[18,2]] },
    // 15
    { hint: "This cell already has its two lines.",
      set: [[19,2]] },
    // 16
    { hint: "This cell already has its two lines.",
      set: [[20,2]] },
    // 17
    { hint: "This cell already has its two lines.",
      set: [[21,2]] },
    // 18
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[23,1]] },
    // 19
    { hint: "This cell already has its two lines.",
      set: [[24,2]] },
    // 20
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[25,1]] },
    // 21
    { hint: "This cell already has its two lines.",
      set: [[26,2]] },
    // 22
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[29,1]] },
    // 23
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[30,1]] },
    // 24
    { hint: "This cell already has its two lines.",
      set: [[31,2]] },
    // 25
    { hint: "This cell already has its two lines.",
      set: [[32,2]] },
    // 26
    { hint: "This cell already has its two lines.",
      set: [[33,2]] },
    // 27
    { hint: "This cell already has its two lines.",
      set: [[34,2]] },
    // 28
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[35,1]] },
    // 29
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[37,1]] },
    // 30
    { hint: "This cell already has its two lines.",
      set: [[38,2]] },
    // 31
    { hint: "This cell already has its two lines.",
      set: [[39,2]] },
    // 32
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[40,1]] },
    // 33
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[44,1]] },
    // 34
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[46,1]] },
    // 35
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[52,1]] },
    // 36
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[54,1]] },
    // 37
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[55,1]] },
    // 38
    { hint: "This cell already has its two lines.",
      set: [[57,2]] },
    // 39
    { hint: "This cell already has its two lines.",
      set: [[58,2]] },
    // 40
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[59,1]] },
    // 41
    { hint: "Suppose a line goes here. Then the lines form more than one loop. So this gets a cross.",
      set: [[17,2]] },
    // 42
    { hint: "This cell already has its two lines.",
      set: [[22,2]] },
    // 43
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[50,1]] },
    // 44
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[51,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
