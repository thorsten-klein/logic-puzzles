// Stitches, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('stitches', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoic3RpdGNoZXMiLCJkIjp7Im4iOjgsImciOiIwMDAwMDgwODA5MDkwOTBhMDAwMDA4MDgwNTA1MDUwYTAwMDAwODA4MDUwMjA1MGEwMDBiMDgwNzAzMDIwMjAyMGIwYjA3MDcwMzAzMDMwMzA3MDcwNzA3MDMwYzAxMDEwNzA2MDYwNjBjMGMwNDAxMDYwNjA2MDYwNjBjMDQwMSIsInIiOiI3LC0xLC0xLC0xLC0xLDQsLTEsNSIsImMiOiItMSwtMSwtMSwtMSwtMSw3LC0xLC0xIn19',
  steps: [
    // 1
    { hint: "No simple step is left. A stitch goes here.",
      set: [[0,1]] },
    // 2
    { hint: "No simple step is left. A stitch goes here.",
      set: [[1,1]] },
    // 3
    { hint: "No simple step is left. A stitch goes here.",
      set: [[3,1]] },
    // 4
    { hint: "No simple step is left. A stitch goes here.",
      set: [[4,1]] },
    // 5
    { hint: "No simple step is left. A stitch goes here.",
      set: [[7,1]] },
    // 6
    { hint: "No simple step is left. A stitch goes here.",
      set: [[9,1]] },
    // 7
    { hint: "No simple step is left. A stitch goes here.",
      set: [[13,1]] },
    // 8
    { hint: "No simple step is left. A stitch goes here.",
      set: [[15,1]] },
    // 9
    { hint: "No simple step is left. A stitch goes here.",
      set: [[18,1]] },
    // 10
    { hint: "No simple step is left. A stitch goes here.",
      set: [[19,1]] },
    // 11
    { hint: "No simple step is left. A stitch goes here.",
      set: [[21,1]] },
    // 12
    { hint: "No simple step is left. A stitch goes here.",
      set: [[22,1]] },
    // 13
    { hint: "No simple step is left. A stitch goes here.",
      set: [[27,1]] },
    // 14
    { hint: "No simple step is left. A stitch goes here.",
      set: [[31,1]] },
    // 15
    { hint: "No simple step is left. A stitch goes here.",
      set: [[33,1]] },
    // 16
    { hint: "No simple step is left. A stitch goes here.",
      set: [[36,1]] },
    // 17
    { hint: "No simple step is left. A stitch goes here.",
      set: [[42,1]] },
    // 18
    { hint: "No simple step is left. A stitch goes here.",
      set: [[43,1]] },
    // 19
    { hint: "No simple step is left. A stitch goes here.",
      set: [[46,1]] },
    // 20
    { hint: "No simple step is left. A stitch goes here.",
      set: [[49,1]] },
    // 21
    { hint: "No simple step is left. A stitch goes here.",
      set: [[51,1]] },
    // 22
    { hint: "No simple step is left. A stitch goes here.",
      set: [[53,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
