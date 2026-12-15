// Pipelink, board 03 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('pipelink', 3, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoicGlwZWxpbmsiLCJkIjp7Im4iOjYsImUiOiIxLDIsOSwxMywxNywxOCwyMSwyNywyOCwzNiw0Myw0NCw0OCw0OSw1MyJ9fQ',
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
      set: [[14,1]] },
    // 6
    { hint: "This cell already has its two lines.",
      set: [[19,2]] },
    // 7
    { hint: "This cell already has its two lines.",
      set: [[20,2]] },
    // 8
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[23,1]] },
    // 9
    { hint: "This cell already has its two lines.",
      set: [[24,2]] },
    // 10
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[25,1]] },
    // 11
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[26,1]] },
    // 12
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[29,1]] },
    // 13
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[30,1]] },
    // 14
    { hint: "This cell already has its two lines.",
      set: [[31,2]] },
    // 15
    { hint: "This cell already has its two lines.",
      set: [[32,2]] },
    // 16
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[35,1]] },
    // 17
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[37,1]] },
    // 18
    { hint: "This cell already has its two lines.",
      set: [[40,2]] },
    // 19
    { hint: "This cell already has its two lines.",
      set: [[41,2]] },
    // 20
    { hint: "This cell already has its two lines.",
      set: [[46,2]] },
    // 21
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[47,1]] },
    // 22
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[52,1]] },
    // 23
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[54,1]] },
    // 24
    { hint: "This cell already has its two lines.",
      set: [[55,2]] },
    // 25
    { hint: "This cell already has its two lines.",
      set: [[56,2]] },
    // 26
    { hint: "This cell already has its two lines.",
      set: [[57,2]] },
    // 27
    { hint: "This cell already has its two lines.",
      set: [[58,2]] },
    // 28
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[59,1]] },
    // 29
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[3,1]] },
    // 30
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[8,1]] },
    // 31
    { hint: "This cell already has its two lines.",
      set: [[33,2]] },
    // 32
    { hint: "This cell already has its two lines.",
      set: [[34,2]] },
    // 33
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[7,1]] },
    // 34
    { hint: "This cell already has its two lines.",
      set: [[38,2]] },
    // 35
    { hint: "This cell already has its two lines.",
      set: [[39,2]] },
    // 36
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[12,1]] },
    // 37
    { hint: "This cell already has its two lines.",
      set: [[10,2]] },
    // 38
    { hint: "This cell already has its two lines.",
      set: [[11,2]] },
    // 39
    { hint: "This cell already has its two lines.",
      set: [[15,2]] },
    // 40
    { hint: "This cell already has its two lines.",
      set: [[16,2]] },
    // 41
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[22,1]] },
    // 42
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[42,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
