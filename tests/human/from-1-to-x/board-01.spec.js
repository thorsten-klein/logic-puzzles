// From 1 To X, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('from-1-to-x', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiZnJvbS0xLXRvLXgiLCJkIjp7InIiOjQsImMiOjQsImciOiIwMDAxMDIwMjAzMDEwMjA0MDMwNTA1MDQwMzA1MDUwNiIsInYiOiIwMDAwMDAwMDIwMDAwMDAwIiwieCI6IjcsOCw4LDcsNyw3LDgsOCJ9fQ',
  steps: [
    // 1
    { hint: "Only 1 fits here, because of its region and the sums.",
      set: [[0,1]] },
    // 2
    { hint: "Only 2 fits here, because of its region and the sums.",
      set: [[1,2]] },
    // 3
    { hint: "Only 1 fits here, because of its region and the sums.",
      set: [[2,1]] },
    // 4
    { hint: "Only 3 fits here, because of its region and the sums.",
      set: [[3,3]] },
    // 5
    { hint: "Only 3 fits here, because of its region and the sums.",
      set: [[4,3]] },
    // 6
    { hint: "Only 1 fits here, because of its region and the sums.",
      set: [[5,1]] },
    // 7
    { hint: "Only 2 fits here, because of its region and the sums.",
      set: [[6,2]] },
    // 8
    { hint: "Only 1 fits here, because of its region and the sums.",
      set: [[7,1]] },
    // 9
    { hint: "Only 3 fits here, because of its region and the sums.",
      set: [[9,3]] },
    // 10
    { hint: "Only 1 fits here, because of its region and the sums.",
      set: [[10,1]] },
    // 11
    { hint: "Only 2 fits here, because of its region and the sums.",
      set: [[11,2]] },
    // 12
    { hint: "Only 1 fits here, because of its region and the sums.",
      set: [[12,1]] },
    // 13
    { hint: "Only 2 fits here, because of its region and the sums.",
      set: [[13,2]] },
    // 14
    { hint: "Only 4 fits here, because of its region and the sums.",
      set: [[14,4]] },
    // 15
    { hint: "Only 1 fits here, because of its region and the sums.",
      set: [[15,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
