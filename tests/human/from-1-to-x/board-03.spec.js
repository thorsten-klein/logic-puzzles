// From 1 To X, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('from-1-to-x', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZnJvbS0xLXRvLXgiLCJkIjp7InIiOjYsImMiOjYsImciOiIwMDAwMDEwMTAxMDIwMzA0MDEwMTA1MDIwMzA0MDQwNDA1MDUwMzA0MDYwNTA1MDcwMzA2MDYwNjA3MDcwODA4MDgwODA3MDciLCJ2IjoiMDAwMDAwMDA1MDAyMDUyNDAwMDAwMDAwMDAyMDAwMzAwMDEwIiwieCI6IjE0LDE1LDIxLDE0LDE3LDE1LDEzLDE5LDE2LDE4LDE1LDE1In19',
  steps: [
    // 1
    { hint: "Only 1 fits here, because of its region and the sums.",
      set: [[0,1]] },
    // 2
    { hint: "Only 2 fits here, because of its region and the sums.",
      set: [[1,2]] },
    // 3
    { hint: "Only 4 fits here, because of its region and the sums.",
      set: [[2,4]] },
    // 4
    { hint: "Only 3 fits here, because of its region and the sums.",
      set: [[3,3]] },
    // 5
    { hint: "Only 2 fits here, because of its region and the sums.",
      set: [[4,2]] },
    // 6
    { hint: "Only 1 fits here, because of its region and the sums.",
      set: [[5,1]] },
    // 7
    { hint: "Only 4 fits here, because of its region and the sums.",
      set: [[6,4]] },
    // 8
    { hint: "Only 3 fits here, because of its region and the sums.",
      set: [[7,3]] },
    // 9
    { hint: "Only 1 fits here, because of its region and the sums.",
      set: [[9,1]] },
    // 10
    { hint: "Only 4 fits here, because of its region and the sums.",
      set: [[10,4]] },
    // 11
    { hint: "Only 2 fits here, because of its region and the sums.",
      set: [[12,2]] },
    // 12
    { hint: "Only 2 fits here, because of its region and the sums.",
      set: [[16,2]] },
    // 13
    { hint: "Only 1 fits here, because of its region and the sums.",
      set: [[17,1]] },
    // 14
    { hint: "Only 3 fits here, because of its region and the sums.",
      set: [[18,3]] },
    // 15
    { hint: "Only 1 fits here, because of its region and the sums.",
      set: [[19,1]] },
    // 16
    { hint: "Only 4 fits here, because of its region and the sums.",
      set: [[20,4]] },
    // 17
    { hint: "Only 3 fits here, because of its region and the sums.",
      set: [[21,3]] },
    // 18
    { hint: "Only 5 fits here, because of its region and the sums.",
      set: [[22,5]] },
    // 19
    { hint: "Only 2 fits here, because of its region and the sums.",
      set: [[23,2]] },
    // 20
    { hint: "Only 1 fits here, because of its region and the sums.",
      set: [[24,1]] },
    // 21
    { hint: "Only 3 fits here, because of its region and the sums.",
      set: [[25,3]] },
    // 22
    { hint: "Only 1 fits here, because of its region and the sums.",
      set: [[27,1]] },
    // 23
    { hint: "Only 3 fits here, because of its region and the sums.",
      set: [[28,3]] },
    // 24
    { hint: "Only 5 fits here, because of its region and the sums.",
      set: [[29,5]] },
    // 25
    { hint: "Only 1 fits here, because of its region and the sums.",
      set: [[31,1]] },
    // 26
    { hint: "Only 4 fits here, because of its region and the sums.",
      set: [[32,4]] },
    // 27
    { hint: "Only 2 fits here, because of its region and the sums.",
      set: [[33,2]] },
    // 28
    { hint: "Only 4 fits here, because of its region and the sums.",
      set: [[35,4]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
