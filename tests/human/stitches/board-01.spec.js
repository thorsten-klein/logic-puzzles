// Stitches, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('stitches', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoic3RpdGNoZXMiLCJkIjp7Im4iOjQsImciOiIwMDAyMDIwMTAwMDIwMjAyMDIwMjAyMDIwMjAyMDIwMiIsInIiOiIxLC0xLC0xLC0xIiwiYyI6IjEsLTEsLTEsLTEifX0',
  steps: [
    // 1
    { hint: "No simple step is left. A stitch goes here.",
      set: [[2,1]] },
    // 2
    { hint: "No simple step is left. A stitch goes here.",
      set: [[3,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
