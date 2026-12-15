// Meandering Numbers, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('meandering-numbers', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibWVhbmRlcmluZy1udW1iZXJzIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMDAwMDAxMDEwMjAyMDAwMDAxMDEwMTAyMDMwMzA0MDQwNTA1MDMwMzA0MDUwNTA1MDYwNzA3MDcwODA4MDYwNjA3MDcwODA4IiwidiI6IjMwMDAwMDIwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Only 4 fits here, because of its region and its neighbours and its region.",
      set: [[1,4]] },
    // 2
    { hint: "Only 2 fits here, because of its region and its neighbours and its region.",
      set: [[2,2]] },
    // 3
    { hint: "Only 1 fits here, because of its region and its neighbours and its region.",
      set: [[3,1]] },
    // 4
    { hint: "Only 3 fits here, because of its region and its neighbours and its region.",
      set: [[4,3]] },
    // 5
    { hint: "Only 2 fits here, because of its region and its neighbours and its region.",
      set: [[5,2]] },
    // 6
    { hint: "Only 1 fits here, because of its region and its neighbours and its region.",
      set: [[7,1]] },
    // 7
    { hint: "Only 3 fits here, because of its region and its neighbours and its region.",
      set: [[8,3]] },
    // 8
    { hint: "Only 4 fits here, because of its region and its neighbours and its region.",
      set: [[9,4]] },
    // 9
    { hint: "Only 5 fits here, because of its region and its neighbours and its region.",
      set: [[10,5]] },
    // 10
    { hint: "Only 1 fits here, because of its region and its neighbours and its region.",
      set: [[11,1]] },
    // 11
    { hint: "Only 3 fits here, because of its region and its neighbours and its region.",
      set: [[12,3]] },
    // 12
    { hint: "Only 4 fits here, because of its region and its neighbours and its region.",
      set: [[13,4]] },
    // 13
    { hint: "Only 2 fits here, because of its region and its neighbours and its region.",
      set: [[14,2]] },
    // 14
    { hint: "Only 1 fits here, because of its region and its neighbours and its region.",
      set: [[15,1]] },
    // 15
    { hint: "Only 3 fits here, because of its region and its neighbours and its region.",
      set: [[16,3]] },
    // 16
    { hint: "Only 2 fits here, because of its region and its neighbours and its region.",
      set: [[17,2]] },
    // 17
    { hint: "Only 2 fits here, because of its region and its neighbours and its region.",
      set: [[18,2]] },
    // 18
    { hint: "Only 1 fits here, because of its region and its neighbours and its region.",
      set: [[19,1]] },
    // 19
    { hint: "Only 3 fits here, because of its region and its neighbours and its region.",
      set: [[20,3]] },
    // 20
    { hint: "Only 5 fits here, because of its region and its neighbours and its region.",
      set: [[21,5]] },
    // 21
    { hint: "Only 4 fits here, because of its region and its neighbours and its region.",
      set: [[22,4]] },
    // 22
    { hint: "Only 1 fits here, because of its region and its neighbours and its region.",
      set: [[23,1]] },
    // 23
    { hint: "Only 3 fits here, because of its region and its neighbours and its region.",
      set: [[24,3]] },
    // 24
    { hint: "Only 5 fits here, because of its region and its neighbours and its region.",
      set: [[25,5]] },
    // 25
    { hint: "Only 4 fits here, because of its region and its neighbours and its region.",
      set: [[26,4]] },
    // 26
    { hint: "Only 1 fits here, because of its region and its neighbours and its region.",
      set: [[27,1]] },
    // 27
    { hint: "Only 3 fits here, because of its region and its neighbours and its region.",
      set: [[28,3]] },
    // 28
    { hint: "Only 2 fits here, because of its region and its neighbours and its region.",
      set: [[29,2]] },
    // 29
    { hint: "Only 2 fits here, because of its region and its neighbours and its region.",
      set: [[30,2]] },
    // 30
    { hint: "Only 1 fits here, because of its region and its neighbours and its region.",
      set: [[31,1]] },
    // 31
    { hint: "Only 3 fits here, because of its region and its neighbours and its region.",
      set: [[32,3]] },
    // 32
    { hint: "Only 2 fits here, because of its region and its neighbours and its region.",
      set: [[33,2]] },
    // 33
    { hint: "Only 4 fits here, because of its region and its neighbours and its region.",
      set: [[34,4]] },
    // 34
    { hint: "Only 1 fits here, because of its region and its neighbours and its region.",
      set: [[35,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
