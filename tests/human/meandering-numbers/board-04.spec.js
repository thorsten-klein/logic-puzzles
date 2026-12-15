// Meandering Numbers, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('meandering-numbers', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibWVhbmRlcmluZy1udW1iZXJzIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMDAwMTAxMDIwMzAzMDAwMTAxMDEwNDA0MDAwMDA1MDUwNDA0MDYwMDA3MDUwODA0MDYwNjA3MDcwODA4MDYwNjA3MDcwODA4IiwidiI6IjAwMDAwMDAwMDAwMDAwMDAwMDAwMDEwMDAwMDAwMDAwMDAwMiJ9fQ',
  steps: [
    // 1
    { hint: "Only 5 fits here, because of its region and its neighbours and its region.",
      set: [[0,5]] },
    // 2
    { hint: "Only 2 fits here, because of its region and its neighbours and its region.",
      set: [[1,2]] },
    // 3
    { hint: "Only 3 fits here, because of its region and its neighbours and its region.",
      set: [[2,3]] },
    // 4
    { hint: "Only 1 fits here, because of its region and its neighbours and its region.",
      set: [[3,1]] },
    // 5
    { hint: "Only 2 fits here, because of its region and its neighbours and its region.",
      set: [[4,2]] },
    // 6
    { hint: "Only 1 fits here, because of its region and its neighbours and its region.",
      set: [[5,1]] },
    // 7
    { hint: "Only 4 fits here, because of its region and its neighbours and its region.",
      set: [[6,4]] },
    // 8
    { hint: "Only 1 fits here, because of its region and its neighbours and its region.",
      set: [[7,1]] },
    // 9
    { hint: "Only 4 fits here, because of its region and its neighbours and its region.",
      set: [[8,4]] },
    // 10
    { hint: "Only 5 fits here, because of its region and its neighbours and its region.",
      set: [[9,5]] },
    // 11
    { hint: "Only 4 fits here, because of its region and its neighbours and its region.",
      set: [[10,4]] },
    // 12
    { hint: "Only 5 fits here, because of its region and its neighbours and its region.",
      set: [[11,5]] },
    // 13
    { hint: "Only 3 fits here, because of its region and its neighbours and its region.",
      set: [[12,3]] },
    // 14
    { hint: "Only 2 fits here, because of its region and its neighbours and its region.",
      set: [[13,2]] },
    // 15
    { hint: "Only 3 fits here, because of its region and its neighbours and its region.",
      set: [[14,3]] },
    // 16
    { hint: "Only 2 fits here, because of its region and its neighbours and its region.",
      set: [[15,2]] },
    // 17
    { hint: "Only 3 fits here, because of its region and its neighbours and its region.",
      set: [[16,3]] },
    // 18
    { hint: "Only 2 fits here, because of its region and its neighbours and its region.",
      set: [[17,2]] },
    // 19
    { hint: "Only 5 fits here, because of its region and its neighbours and its region.",
      set: [[18,5]] },
    // 20
    { hint: "Only 1 fits here, because of its region and its neighbours and its region.",
      set: [[19,1]] },
    // 21
    { hint: "Only 5 fits here, because of its region and its neighbours and its region.",
      set: [[20,5]] },
    // 22
    { hint: "Only 5 fits here, because of its region and its neighbours and its region.",
      set: [[22,5]] },
    // 23
    { hint: "Only 1 fits here, because of its region and its neighbours and its region.",
      set: [[23,1]] },
    // 24
    { hint: "Only 4 fits here, because of its region and its neighbours and its region.",
      set: [[24,4]] },
    // 25
    { hint: "Only 3 fits here, because of its region and its neighbours and its region.",
      set: [[25,3]] },
    // 26
    { hint: "Only 4 fits here, because of its region and its neighbours and its region.",
      set: [[26,4]] },
    // 27
    { hint: "Only 3 fits here, because of its region and its neighbours and its region.",
      set: [[27,3]] },
    // 28
    { hint: "Only 4 fits here, because of its region and its neighbours and its region.",
      set: [[28,4]] },
    // 29
    { hint: "Only 3 fits here, because of its region and its neighbours and its region.",
      set: [[29,3]] },
    // 30
    { hint: "Only 1 fits here, because of its region and its neighbours and its region.",
      set: [[30,1]] },
    // 31
    { hint: "Only 2 fits here, because of its region and its neighbours and its region.",
      set: [[31,2]] },
    // 32
    { hint: "Only 1 fits here, because of its region and its neighbours and its region.",
      set: [[32,1]] },
    // 33
    { hint: "Only 2 fits here, because of its region and its neighbours and its region.",
      set: [[33,2]] },
    // 34
    { hint: "Only 1 fits here, because of its region and its neighbours and its region.",
      set: [[34,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
