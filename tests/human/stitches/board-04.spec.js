// Stitches, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('stitches', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoic3RpdGNoZXMiLCJkIjp7Im4iOjcsImciOiIwMzA1MDUwNzA3MDYwNjA1MDUwMDA3MDcwOTA2MDAwMDAwMDAwOTA5MDYwMDAwMDAwOTA5MDkwNjA0MDQwMDAwMDkwMTAxMDQwNDAwMDIwMjAyMDEwODA0MDIwMjAyMDIwMiIsInIiOiItMSwtMSwtMSwtMSwtMSwtMSwtMSIsImMiOiI0LDUsLTEsNSw1LDYsLTEifX0',
  steps: [
    // 1
    { hint: "No simple step is left. A stitch goes here.",
      set: [[1,1]] },
    // 2
    { hint: "No simple step is left. A stitch goes here.",
      set: [[2,1]] },
    // 3
    { hint: "No simple step is left. A stitch goes here.",
      set: [[4,1]] },
    // 4
    { hint: "No simple step is left. A stitch goes here.",
      set: [[8,1]] },
    // 5
    { hint: "No simple step is left. A stitch goes here.",
      set: [[9,1]] },
    // 6
    { hint: "No simple step is left. A stitch goes here.",
      set: [[11,1]] },
    // 7
    { hint: "No simple step is left. A stitch goes here.",
      set: [[14,1]] },
    // 8
    { hint: "No simple step is left. A stitch goes here.",
      set: [[16,1]] },
    // 9
    { hint: "No simple step is left. A stitch goes here.",
      set: [[18,1]] },
    // 10
    { hint: "No simple step is left. A stitch goes here.",
      set: [[22,1]] },
    // 11
    { hint: "No simple step is left. A stitch goes here.",
      set: [[23,1]] },
    // 12
    { hint: "No simple step is left. A stitch goes here.",
      set: [[26,1]] },
    // 13
    { hint: "No simple step is left. A stitch goes here.",
      set: [[28,1]] },
    // 14
    { hint: "No simple step is left. A stitch goes here.",
      set: [[30,1]] },
    // 15
    { hint: "No simple step is left. A stitch goes here.",
      set: [[34,1]] },
    // 16
    { hint: "No simple step is left. A stitch goes here.",
      set: [[37,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
