// Pipelink, board 02 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('pipelink', 2, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoicGlwZWxpbmsiLCJkIjp7Im4iOjYsImUiOiIzLDgsOSwyMSwyNiwyNywzMSwzNiwzNyw0Miw0NSw0Niw0OSw1MCw1Miw1MyJ9fQ',
  steps: [
    // 1
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[0,1]] },
    // 2
    { hint: "This cell already has its two lines.",
      set: [[1,2]] },
    // 3
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[2,1]] },
    // 4
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[4,1]] },
    // 5
    { hint: "This cell already has its two lines.",
      set: [[5,2]] },
    // 6
    { hint: "This cell already has its two lines.",
      set: [[6,2]] },
    // 7
    { hint: "This cell already has its two lines.",
      set: [[10,2]] },
    // 8
    { hint: "This cell already has its two lines.",
      set: [[13,2]] },
    // 9
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[14,1]] },
    // 10
    { hint: "This cell already has its two lines.",
      set: [[15,2]] },
    // 11
    { hint: "This cell already has its two lines.",
      set: [[18,2]] },
    // 12
    { hint: "This cell already has its two lines.",
      set: [[19,2]] },
    // 13
    { hint: "This cell already has its two lines.",
      set: [[20,2]] },
    // 14
    { hint: "This cell already has its two lines.",
      set: [[22,2]] },
    // 15
    { hint: "This cell already has its two lines.",
      set: [[24,2]] },
    // 16
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[25,1]] },
    // 17
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[29,1]] },
    // 18
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[30,1]] },
    // 19
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[32,1]] },
    // 20
    { hint: "This cell already has its two lines.",
      set: [[33,2]] },
    // 21
    { hint: "This cell already has its two lines.",
      set: [[34,2]] },
    // 22
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[35,1]] },
    // 23
    { hint: "This cell already has its two lines.",
      set: [[40,2]] },
    // 24
    { hint: "This cell already has its two lines.",
      set: [[41,2]] },
    // 25
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[47,1]] },
    // 26
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[48,1]] },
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
      set: [[59,1]] },
    // 31
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[23,1]] },
    // 32
    { hint: "This cell already has its two lines.",
      set: [[17,2]] },
    // 33
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[28,1]] },
    // 34
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[51,1]] },
    // 35
    { hint: "This cell already has its two lines.",
      set: [[57,2]] },
    // 36
    { hint: "This cell already has its two lines.",
      set: [[58,2]] },
    // 37
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[38,1]] },
    // 38
    { hint: "This cell already has its two lines.",
      set: [[7,2]] },
    // 39
    { hint: "This cell already has its two lines.",
      set: [[12,2]] },
    // 40
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[39,1]] },
    // 41
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[43,1]] },
    // 42
    { hint: "This cell already has its two lines.",
      set: [[11,2]] },
    // 43
    { hint: "This cell already has its two lines.",
      set: [[16,2]] },
    // 44
    { hint: "Every cell needs two lines (or four at a crossing), and this side is needed.",
      set: [[44,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
