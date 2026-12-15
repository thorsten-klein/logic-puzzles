// Hakyuu, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hakyuu', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiaGFreXV1IiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMDAwMDAxMDEwMjAwMDMwMTAyMDIwMDAzMDQwNDA1MDAwMzA1MDUwNTA2MDMwMzA1MDciLCJ2IjoiNTAwMDAwMDAwMDAwMDAwMzAwMDQwMDQyMCJ9fQ',
  steps: [
    // 1
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[1,1]] },
    // 2
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[2,3]] },
    // 3
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[3,2]] },
    // 4
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[4,1]] },
    // 5
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[5,2]] },
    // 6
    { hint: "Only 5 fits here, because of its region and the ripple rule.",
      set: [[6,5]] },
    // 7
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[7,1]] },
    // 8
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[8,3]] },
    // 9
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[9,2]] },
    // 10
    { hint: "Only 4 fits here, because of its region and the ripple rule.",
      set: [[10,4]] },
    // 11
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[11,1]] },
    // 12
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[12,2]] },
    // 13
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[13,1]] },
    // 14
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[14,3]] },
    // 15
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[16,2]] },
    // 16
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[17,1]] },
    // 17
    { hint: "Only 5 fits here, because of its region and the ripple rule.",
      set: [[18,5]] },
    // 18
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[20,1]] },
    // 19
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[21,3]] },
    // 20
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[24,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
