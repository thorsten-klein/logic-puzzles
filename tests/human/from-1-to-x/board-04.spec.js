// From 1 To X, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('from-1-to-x', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiZnJvbS0xLXRvLXgiLCJkIjp7InIiOjcsImMiOjcsImciOiIwMDAxMDEwMTAyMDMwMzA0MDEwNTA2MDYwMzA3MDQwNDA1MDUwNjA2MDcwODA5MGEwYTA2MGIwNzA4MDkwYzBjMGQwYjA3MDgwZTBjMGMwZDBiMGIwZTBlMGUwZjBkMGcwZyIsInYiOiIwMDAwMDAwMDIwMDAwMDAwMDAwMDAwMDAwNTAwMDAwMDAwMzAwMDAwMDAwMDAwMDAwIiwieCI6IjE0LDEzLDE0LDE3LDE5LDEzLDE3LDEzLDIxLDEyLDE2LDE2LDE2LDEzIn19',
  steps: [
    // 1
    { hint: "Only 1 fits here, because of its region and the sums.",
      set: [[0,1]] },
    // 2
    { hint: "Only 3 fits here, because of its region and the sums.",
      set: [[1,3]] },
    // 3
    { hint: "Only 1 fits here, because of its region and the sums.",
      set: [[2,1]] },
    // 4
    { hint: "Only 4 fits here, because of its region and the sums.",
      set: [[3,4]] },
    // 5
    { hint: "Only 1 fits here, because of its region and the sums.",
      set: [[4,1]] },
    // 6
    { hint: "Only 2 fits here, because of its region and the sums.",
      set: [[5,2]] },
    // 7
    { hint: "Only 1 fits here, because of its region and the sums.",
      set: [[6,1]] },
    // 8
    { hint: "Only 3 fits here, because of its region and the sums.",
      set: [[7,3]] },
    // 9
    { hint: "Only 3 fits here, because of its region and the sums.",
      set: [[9,3]] },
    // 10
    { hint: "Only 2 fits here, because of its region and the sums.",
      set: [[10,2]] },
    // 11
    { hint: "Only 4 fits here, because of its region and the sums.",
      set: [[11,4]] },
    // 12
    { hint: "Only 3 fits here, because of its region and the sums.",
      set: [[12,3]] },
    // 13
    { hint: "Only 4 fits here, because of its region and the sums.",
      set: [[13,4]] },
    // 14
    { hint: "Only 2 fits here, because of its region and the sums.",
      set: [[14,2]] },
    // 15
    { hint: "Only 1 fits here, because of its region and the sums.",
      set: [[15,1]] },
    // 16
    { hint: "Only 2 fits here, because of its region and the sums.",
      set: [[16,2]] },
    // 17
    { hint: "Only 1 fits here, because of its region and the sums.",
      set: [[17,1]] },
    // 18
    { hint: "Only 3 fits here, because of its region and the sums.",
      set: [[18,3]] },
    // 19
    { hint: "Only 1 fits here, because of its region and the sums.",
      set: [[19,1]] },
    // 20
    { hint: "Only 2 fits here, because of its region and the sums.",
      set: [[20,2]] },
    // 21
    { hint: "Only 3 fits here, because of its region and the sums.",
      set: [[21,3]] },
    // 22
    { hint: "Only 2 fits here, because of its region and the sums.",
      set: [[22,2]] },
    // 23
    { hint: "Only 1 fits here, because of its region and the sums.",
      set: [[23,1]] },
    // 24
    { hint: "Only 2 fits here, because of its region and the sums.",
      set: [[24,2]] },
    // 25
    { hint: "Only 2 fits here, because of its region and the sums.",
      set: [[26,2]] },
    // 26
    { hint: "Only 1 fits here, because of its region and the sums.",
      set: [[27,1]] },
    // 27
    { hint: "Only 2 fits here, because of its region and the sums.",
      set: [[28,2]] },
    // 28
    { hint: "Only 1 fits here, because of its region and the sums.",
      set: [[29,1]] },
    // 29
    { hint: "Only 2 fits here, because of its region and the sums.",
      set: [[30,2]] },
    // 30
    { hint: "Only 4 fits here, because of its region and the sums.",
      set: [[31,4]] },
    // 31
    { hint: "Only 3 fits here, because of its region and the sums.",
      set: [[32,3]] },
    // 32
    { hint: "Only 1 fits here, because of its region and the sums.",
      set: [[33,1]] },
    // 33
    { hint: "Only 1 fits here, because of its region and the sums.",
      set: [[35,1]] },
    // 34
    { hint: "Only 3 fits here, because of its region and the sums.",
      set: [[36,3]] },
    // 35
    { hint: "Only 1 fits here, because of its region and the sums.",
      set: [[37,1]] },
    // 36
    { hint: "Only 3 fits here, because of its region and the sums.",
      set: [[38,3]] },
    // 37
    { hint: "Only 1 fits here, because of its region and the sums.",
      set: [[39,1]] },
    // 38
    { hint: "Only 3 fits here, because of its region and the sums.",
      set: [[40,3]] },
    // 39
    { hint: "Only 4 fits here, because of its region and the sums.",
      set: [[41,4]] },
    // 40
    { hint: "Only 2 fits here, because of its region and the sums.",
      set: [[42,2]] },
    // 41
    { hint: "Only 1 fits here, because of its region and the sums.",
      set: [[43,1]] },
    // 42
    { hint: "Only 4 fits here, because of its region and the sums.",
      set: [[44,4]] },
    // 43
    { hint: "Only 1 fits here, because of its region and the sums.",
      set: [[45,1]] },
    // 44
    { hint: "Only 2 fits here, because of its region and the sums.",
      set: [[46,2]] },
    // 45
    { hint: "Only 1 fits here, because of its region and the sums.",
      set: [[47,1]] },
    // 46
    { hint: "Only 2 fits here, because of its region and the sums.",
      set: [[48,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
