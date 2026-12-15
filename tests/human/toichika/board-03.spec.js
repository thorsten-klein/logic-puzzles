// Toichika, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('toichika', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoidG9pY2hpa2EiLCJkIjp7Im4iOjYsImciOiIwNDAwMDAwMDAwMDIwMDAwMDEwMTAxMDIwMDA1MDMwMzAyMDIwNjA1MDUwMzAzMDcwNjA2MDcwNzA3MDcwNjA2MDcwNzA3MDciLCJ2IjoiMzB1LDI4dSJ9fQ',
  steps: [
    // 1
    { hint: "This region can only get its arrow from this pair.",
      set: [[0,"d"]] },
    // 2
    { hint: "No simple step is left. Here is one arrow.",
      set: [[3,"d"]] },
    // 3
    { hint: "No simple step is left. Here is one arrow.",
      set: [[21,"u"]] },
    // 4
    { hint: "This region can only get its arrow from this pair.",
      set: [[10,"d"]] },
    // 5
    { hint: "This region can only get its arrow from this pair.",
      set: [[13,"r"],[17,"l"]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
