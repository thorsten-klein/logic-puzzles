// From 1 To X, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('from-1-to-x', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiZnJvbS0xLXRvLXgiLCJkIjp7InIiOjgsImMiOjgsImciOiIwMDAxMDEwMTAxMDIwMzAzMDAwMDA0MDUwMTAyMDMwNjAwMDAwNDA1MDUwMjA2MDYwNzA4MDQwOTA5MDYwNjBhMDcwODA4MDkwYjBiMGMwYTBkMDgwZTBlMGIwYjBjMGEwZDBmMGUwZTBiMGMwYzBnMGQwZjBmMGYwZjBjMGcwZyIsInYiOiIxMDAwMzAyMDQwMjAwMDAwMDAwMDAwMDAwMDEwMDAxMDAwMDAwMDAzMDA0MDAwMzAwMDAwMDAwMDAwMDAwMDAwIiwieCI6IjE3LDI3LDE3LDE5LDI0LDE2LDIzLDE4LDIwLDIyLDIxLDE3LDIyLDE4LDI2LDE1In19',
  steps: [
    // 1
    { hint: "Only 4 fits here, because of its region and the sums.",
      set: [[1,4]] },
    // 2
    { hint: "Only 1 fits here, because of its region and the sums.",
      set: [[2,1]] },
    // 3
    { hint: "Only 5 fits here, because of its region and the sums.",
      set: [[3,5]] },
    // 4
    { hint: "Only 1 fits here, because of its region and the sums.",
      set: [[5,1]] },
    // 5
    { hint: "Only 3 fits here, because of its region and the sums.",
      set: [[7,3]] },
    // 6
    { hint: "Only 5 fits here, because of its region and the sums.",
      set: [[9,5]] },
    // 7
    { hint: "Only 3 fits here, because of its region and the sums.",
      set: [[11,3]] },
    // 8
    { hint: "Only 2 fits here, because of its region and the sums.",
      set: [[12,2]] },
    // 9
    { hint: "Only 3 fits here, because of its region and the sums.",
      set: [[13,3]] },
    // 10
    { hint: "Only 1 fits here, because of its region and the sums.",
      set: [[14,1]] },
    // 11
    { hint: "Only 2 fits here, because of its region and the sums.",
      set: [[15,2]] },
    // 12
    { hint: "Only 3 fits here, because of its region and the sums.",
      set: [[16,3]] },
    // 13
    { hint: "Only 2 fits here, because of its region and the sums.",
      set: [[17,2]] },
    // 14
    { hint: "Only 3 fits here, because of its region and the sums.",
      set: [[18,3]] },
    // 15
    { hint: "Only 2 fits here, because of its region and the sums.",
      set: [[19,2]] },
    // 16
    { hint: "Only 1 fits here, because of its region and the sums.",
      set: [[20,1]] },
    // 17
    { hint: "Only 2 fits here, because of its region and the sums.",
      set: [[21,2]] },
    // 18
    { hint: "Only 5 fits here, because of its region and the sums.",
      set: [[22,5]] },
    // 19
    { hint: "Only 3 fits here, because of its region and the sums.",
      set: [[23,3]] },
    // 20
    { hint: "Only 1 fits here, because of its region and the sums.",
      set: [[24,1]] },
    // 21
    { hint: "Only 3 fits here, because of its region and the sums.",
      set: [[25,3]] },
    // 22
    { hint: "Only 3 fits here, because of its region and the sums.",
      set: [[27,3]] },
    // 23
    { hint: "Only 2 fits here, because of its region and the sums.",
      set: [[28,2]] },
    // 24
    { hint: "Only 4 fits here, because of its region and the sums.",
      set: [[29,4]] },
    // 25
    { hint: "Only 2 fits here, because of its region and the sums.",
      set: [[31,2]] },
    // 26
    { hint: "Only 2 fits here, because of its region and the sums.",
      set: [[32,2]] },
    // 27
    { hint: "Only 4 fits here, because of its region and the sums.",
      set: [[33,4]] },
    // 28
    { hint: "Only 2 fits here, because of its region and the sums.",
      set: [[34,2]] },
    // 29
    { hint: "Only 1 fits here, because of its region and the sums.",
      set: [[35,1]] },
    // 30
    { hint: "Only 4 fits here, because of its region and the sums.",
      set: [[36,4]] },
    // 31
    { hint: "Only 2 fits here, because of its region and the sums.",
      set: [[37,2]] },
    // 32
    { hint: "Only 4 fits here, because of its region and the sums.",
      set: [[38,4]] },
    // 33
    { hint: "Only 3 fits here, because of its region and the sums.",
      set: [[40,3]] },
    // 34
    { hint: "Only 1 fits here, because of its region and the sums.",
      set: [[41,1]] },
    // 35
    { hint: "Only 2 fits here, because of its region and the sums.",
      set: [[43,2]] },
    // 36
    { hint: "Only 3 fits here, because of its region and the sums.",
      set: [[44,3]] },
    // 37
    { hint: "Only 1 fits here, because of its region and the sums.",
      set: [[45,1]] },
    // 38
    { hint: "Only 1 fits here, because of its region and the sums.",
      set: [[47,1]] },
    // 39
    { hint: "Only 2 fits here, because of its region and the sums.",
      set: [[48,2]] },
    // 40
    { hint: "Only 5 fits here, because of its region and the sums.",
      set: [[49,5]] },
    // 41
    { hint: "Only 3 fits here, because of its region and the sums.",
      set: [[50,3]] },
    // 42
    { hint: "Only 1 fits here, because of its region and the sums.",
      set: [[51,1]] },
    // 43
    { hint: "Only 5 fits here, because of its region and the sums.",
      set: [[52,5]] },
    // 44
    { hint: "Only 2 fits here, because of its region and the sums.",
      set: [[53,2]] },
    // 45
    { hint: "Only 5 fits here, because of its region and the sums.",
      set: [[54,5]] },
    // 46
    { hint: "Only 3 fits here, because of its region and the sums.",
      set: [[55,3]] },
    // 47
    { hint: "Only 1 fits here, because of its region and the sums.",
      set: [[56,1]] },
    // 48
    { hint: "Only 3 fits here, because of its region and the sums.",
      set: [[57,3]] },
    // 49
    { hint: "Only 1 fits here, because of its region and the sums.",
      set: [[58,1]] },
    // 50
    { hint: "Only 2 fits here, because of its region and the sums.",
      set: [[59,2]] },
    // 51
    { hint: "Only 4 fits here, because of its region and the sums.",
      set: [[60,4]] },
    // 52
    { hint: "Only 1 fits here, because of its region and the sums.",
      set: [[61,1]] },
    // 53
    { hint: "Only 2 fits here, because of its region and the sums.",
      set: [[62,2]] },
    // 54
    { hint: "Only 1 fits here, because of its region and the sums.",
      set: [[63,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
