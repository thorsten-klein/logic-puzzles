// Meandering Numbers, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('meandering-numbers', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibWVhbmRlcmluZy1udW1iZXJzIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMDAwMDAxMDEwMjAwMDAwMzAzMDIwNDAwMDMwMzAyMDQwNDAzMDUwNTA0MDQwNTA1MDUiLCJ2IjoiMDAwMDAwMDAwMDAwMjAwMDMwMDAwNDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Only 2 fits here, because of its region and its neighbours and its region.",
      set: [[0,2]] },
    // 2
    { hint: "Only 1 fits here, because of its region and its neighbours and its region.",
      set: [[1,1]] },
    // 3
    { hint: "Only 2 fits here, because of its region and its neighbours and its region.",
      set: [[2,2]] },
    // 4
    { hint: "Only 1 fits here, because of its region and its neighbours and its region.",
      set: [[3,1]] },
    // 5
    { hint: "Only 3 fits here, because of its region and its neighbours and its region.",
      set: [[4,3]] },
    // 6
    { hint: "Only 3 fits here, because of its region and its neighbours and its region.",
      set: [[5,3]] },
    // 7
    { hint: "Only 4 fits here, because of its region and its neighbours and its region.",
      set: [[6,4]] },
    // 8
    { hint: "Only 3 fits here, because of its region and its neighbours and its region.",
      set: [[7,3]] },
    // 9
    { hint: "Only 4 fits here, because of its region and its neighbours and its region.",
      set: [[8,4]] },
    // 10
    { hint: "Only 2 fits here, because of its region and its neighbours and its region.",
      set: [[9,2]] },
    // 11
    { hint: "Only 1 fits here, because of its region and its neighbours and its region.",
      set: [[10,1]] },
    // 12
    { hint: "Only 5 fits here, because of its region and its neighbours and its region.",
      set: [[11,5]] },
    // 13
    { hint: "Only 5 fits here, because of its region and its neighbours and its region.",
      set: [[13,5]] },
    // 14
    { hint: "Only 1 fits here, because of its region and its neighbours and its region.",
      set: [[14,1]] },
    // 15
    { hint: "Only 2 fits here, because of its region and its neighbours and its region.",
      set: [[15,2]] },
    // 16
    { hint: "Only 1 fits here, because of its region and its neighbours and its region.",
      set: [[17,1]] },
    // 17
    { hint: "Only 3 fits here, because of its region and its neighbours and its region.",
      set: [[18,3]] },
    // 18
    { hint: "Only 2 fits here, because of its region and its neighbours and its region.",
      set: [[19,2]] },
    // 19
    { hint: "Only 5 fits here, because of its region and its neighbours and its region.",
      set: [[20,5]] },
    // 20
    { hint: "Only 5 fits here, because of its region and its neighbours and its region.",
      set: [[22,5]] },
    // 21
    { hint: "Only 4 fits here, because of its region and its neighbours and its region.",
      set: [[23,4]] },
    // 22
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
