// Stitches, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('stitches', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic3RpdGNoZXMiLCJkIjp7Im4iOjYsImciOiIwNDA0MDIwMjAwMDEwNTA1MDIwMjAwMDAwNTA1MDAwMDAwMDAwMzA1MDAwMDAwMDYwMzAzMDMwMzA2MDYwMzAzMDMwNjA2MDYiLCJyIjoiLTEsNiwtMSw1LC0xLC0xIiwiYyI6Ii0xLC0xLDYsLTEsLTEsLTEifX0',
  steps: [
    // 1
    { hint: "No simple step is left. A stitch goes here.",
      set: [[0,1]] },
    // 2
    { hint: "No simple step is left. A stitch goes here.",
      set: [[1,1]] },
    // 3
    { hint: "No simple step is left. A stitch goes here.",
      set: [[5,1]] },
    // 4
    { hint: "No simple step is left. A stitch goes here.",
      set: [[6,1]] },
    // 5
    { hint: "No simple step is left. A stitch goes here.",
      set: [[8,1]] },
    // 6
    { hint: "No simple step is left. A stitch goes here.",
      set: [[11,1]] },
    // 7
    { hint: "No simple step is left. A stitch goes here.",
      set: [[13,1]] },
    // 8
    { hint: "No simple step is left. A stitch goes here.",
      set: [[16,1]] },
    // 9
    { hint: "No simple step is left. A stitch goes here.",
      set: [[18,1]] },
    // 10
    { hint: "No simple step is left. A stitch goes here.",
      set: [[22,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
