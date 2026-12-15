// Meandering Numbers, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('meandering-numbers', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoibWVhbmRlcmluZy1udW1iZXJzIiwiZCI6eyJyIjo0LCJjIjo0LCJnIjoiMDAwMDAxMDEwMDAwMDEwMTAyMDIwMzAzMDIwMjAzMDMiLCJ2IjoiMDAwMDQwMDIwMDAwMDAzMCJ9fQ',
  steps: [
    // 1
    { hint: "Only 3 fits here, because of its region and its neighbours and its region.",
      set: [[0,3]] },
    // 2
    { hint: "Only 2 fits here, because of its region and its neighbours and its region.",
      set: [[1,2]] },
    // 3
    { hint: "Only 4 fits here, because of its region and its neighbours and its region.",
      set: [[2,4]] },
    // 4
    { hint: "Only 1 fits here, because of its region and its neighbours and its region.",
      set: [[3,1]] },
    // 5
    { hint: "Only 1 fits here, because of its region and its neighbours and its region.",
      set: [[5,1]] },
    // 6
    { hint: "Only 3 fits here, because of its region and its neighbours and its region.",
      set: [[6,3]] },
    // 7
    { hint: "Only 3 fits here, because of its region and its neighbours and its region.",
      set: [[8,3]] },
    // 8
    { hint: "Only 2 fits here, because of its region and its neighbours and its region.",
      set: [[9,2]] },
    // 9
    { hint: "Only 4 fits here, because of its region and its neighbours and its region.",
      set: [[10,4]] },
    // 10
    { hint: "Only 1 fits here, because of its region and its neighbours and its region.",
      set: [[11,1]] },
    // 11
    { hint: "Only 4 fits here, because of its region and its neighbours and its region.",
      set: [[12,4]] },
    // 12
    { hint: "Only 1 fits here, because of its region and its neighbours and its region.",
      set: [[13,1]] },
    // 13
    { hint: "Only 2 fits here, because of its region and its neighbours and its region.",
      set: [[15,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
