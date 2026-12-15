// Stitches, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('stitches', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic3RpdGNoZXMiLCJkIjp7Im4iOjUsImciOiIwMjAyMDMwMzAzMDIwMzAzMDMwMzAxMDEwMzAzMDMwMTAxMDEwMDAwMDQwNDA0MDAwMCIsInIiOiIyLC0xLC0xLC0xLC0xIiwiYyI6Ii0xLDUsLTEsLTEsLTEifX0',
  steps: [
    // 1
    { hint: "No simple step is left. A stitch goes here.",
      set: [[0,1]] },
    // 2
    { hint: "No simple step is left. A stitch goes here.",
      set: [[3,1]] },
    // 3
    { hint: "No simple step is left. A stitch goes here.",
      set: [[4,1]] },
    // 4
    { hint: "No simple step is left. A stitch goes here.",
      set: [[8,1]] },
    // 5
    { hint: "No simple step is left. A stitch goes here.",
      set: [[10,1]] },
    // 6
    { hint: "No simple step is left. A stitch goes here.",
      set: [[11,1]] },
    // 7
    { hint: "No simple step is left. A stitch goes here.",
      set: [[13,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
