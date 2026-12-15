// From 1 To X, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('from-1-to-x', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZnJvbS0xLXRvLXgiLCJkIjp7InIiOjUsImMiOjUsImciOiIwMDAxMDEwMTAyMDAwMDAwMDEwMjAzMDAwNDA0MDIwMzAzMDQwNDA0MDMwMzA1MDUwNSIsInYiOiIwMDA0MjA1MDAwMDAwNDAyMDAwMzAwMzAwIiwieCI6IjEzLDE1LDEzLDE1LDExLDEyLDE1LDE0LDE2LDEwIn19',
  steps: [
    // 1
    { hint: "Only 1 fits here, because of its region and the sums.",
      set: [[0,1]] },
    // 2
    { hint: "Only 2 fits here, because of its region and the sums.",
      set: [[1,2]] },
    // 3
    { hint: "Only 3 fits here, because of its region and the sums.",
      set: [[2,3]] },
    // 4
    { hint: "Only 2 fits here, because of its region and the sums.",
      set: [[5,2]] },
    // 5
    { hint: "Only 4 fits here, because of its region and the sums.",
      set: [[7,4]] },
    // 6
    { hint: "Only 1 fits here, because of its region and the sums.",
      set: [[8,1]] },
    // 7
    { hint: "Only 3 fits here, because of its region and the sums.",
      set: [[9,3]] },
    // 8
    { hint: "Only 5 fits here, because of its region and the sums.",
      set: [[10,5]] },
    // 9
    { hint: "Only 3 fits here, because of its region and the sums.",
      set: [[11,3]] },
    // 10
    { hint: "Only 1 fits here, because of its region and the sums.",
      set: [[12,1]] },
    // 11
    { hint: "Only 1 fits here, because of its region and the sums.",
      set: [[14,1]] },
    // 12
    { hint: "Only 4 fits here, because of its region and the sums.",
      set: [[16,4]] },
    // 13
    { hint: "Only 2 fits here, because of its region and the sums.",
      set: [[17,2]] },
    // 14
    { hint: "Only 5 fits here, because of its region and the sums.",
      set: [[18,5]] },
    // 15
    { hint: "Only 3 fits here, because of its region and the sums.",
      set: [[20,3]] },
    // 16
    { hint: "Only 1 fits here, because of its region and the sums.",
      set: [[21,1]] },
    // 17
    { hint: "Only 1 fits here, because of its region and the sums.",
      set: [[23,1]] },
    // 18
    { hint: "Only 2 fits here, because of its region and the sums.",
      set: [[24,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
