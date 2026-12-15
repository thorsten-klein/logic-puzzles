// Meandering Numbers, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('meandering-numbers', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibWVhbmRlcmluZy1udW1iZXJzIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMDAwMDAwMDEwMTAyMDIwMjAxMDEwMjAyMDMwMzAxMDQwNDA0MDMwMzA0MDQwNTA2MDYiLCJ2IjoiMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Only 3 fits here, because of its region and its neighbours and its region.",
      set: [[0,3]] },
    // 2
    { hint: "Only 2 fits here, because of its region and its neighbours and its region.",
      set: [[1,2]] },
    // 3
    { hint: "Only 1 fits here, because of its region and its neighbours and its region.",
      set: [[2,1]] },
    // 4
    { hint: "Only 2 fits here, because of its region and its neighbours and its region.",
      set: [[3,2]] },
    // 5
    { hint: "Only 1 fits here, because of its region and its neighbours and its region.",
      set: [[4,1]] },
    // 6
    { hint: "Only 1 fits here, because of its region and its neighbours and its region.",
      set: [[5,1]] },
    // 7
    { hint: "Only 4 fits here, because of its region and its neighbours and its region.",
      set: [[6,4]] },
    // 8
    { hint: "Only 5 fits here, because of its region and its neighbours and its region.",
      set: [[7,5]] },
    // 9
    { hint: "Only 3 fits here, because of its region and its neighbours and its region.",
      set: [[8,3]] },
    // 10
    { hint: "Only 4 fits here, because of its region and its neighbours and its region.",
      set: [[9,4]] },
    // 11
    { hint: "Only 2 fits here, because of its region and its neighbours and its region.",
      set: [[10,2]] },
    // 12
    { hint: "Only 3 fits here, because of its region and its neighbours and its region.",
      set: [[11,3]] },
    // 13
    { hint: "Only 1 fits here, because of its region and its neighbours and its region.",
      set: [[12,1]] },
    // 14
    { hint: "Only 2 fits here, because of its region and its neighbours and its region.",
      set: [[13,2]] },
    // 15
    { hint: "Only 5 fits here, because of its region and its neighbours and its region.",
      set: [[14,5]] },
    // 16
    { hint: "Only 1 fits here, because of its region and its neighbours and its region.",
      set: [[15,1]] },
    // 17
    { hint: "Only 4 fits here, because of its region and its neighbours and its region.",
      set: [[16,4]] },
    // 18
    { hint: "Only 5 fits here, because of its region and its neighbours and its region.",
      set: [[17,5]] },
    // 19
    { hint: "Only 3 fits here, because of its region and its neighbours and its region.",
      set: [[18,3]] },
    // 20
    { hint: "Only 4 fits here, because of its region and its neighbours and its region.",
      set: [[19,4]] },
    // 21
    { hint: "Only 2 fits here, because of its region and its neighbours and its region.",
      set: [[20,2]] },
    // 22
    { hint: "Only 3 fits here, because of its region and its neighbours and its region.",
      set: [[21,3]] },
    // 23
    { hint: "Only 1 fits here, because of its region and its neighbours and its region.",
      set: [[22,1]] },
    // 24
    { hint: "Only 2 fits here, because of its region and its neighbours and its region.",
      set: [[23,2]] },
    // 25
    { hint: "Only 1 fits here, because of its region and its neighbours and its region.",
      set: [[24,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
