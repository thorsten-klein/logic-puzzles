// Mochikoro, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mochikoro', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibW9jaGlrb3JvIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMDAwMTAwMDQwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMTAxMDAwMDAyMDAifX0',
  steps: [
    // 1
    { hint: "Suppose A1 is a white cell.\nNow the white area of the 1 at B1 is too big. So A1 is a shaded cell.",
      set: [[0,1]] },
    // 2
    { hint: "Suppose C1 is a white cell.\nNow the white area of the 1 at B1 is too big. So C1 is a shaded cell.",
      set: [[2,1]] },
    // 3
    { hint: "Suppose B2 is a white cell.\nNow the white area of the 1 at B1 is too big. So B2 is a shaded cell.",
      set: [[6,1]] },
    // 4
    { hint: "Suppose E3 is a white cell.\nNow the white area of the 1 at E4 is too big. So E3 is a shaded cell.",
      set: [[14,1]] },
    // 5
    { hint: "Suppose D2 is a shaded cell.\nNow the white area of the 4 at D1 can not get big enough. So D2 is a white cell.",
      set: [[8,2]] },
    // 6
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[7,1]] },
    // 7
    { hint: "Suppose A2 is a shaded cell.\nNow the white cells at B1 and D1 can no longer connect. So A2 is a white cell.",
      set: [[5,2]] },
    // 8
    { hint: "Suppose A4 is a white cell.\nNow the white area of the 1 at A5 is too big. So A4 is a shaded cell.",
      set: [[15,1]] },
    // 9
    { hint: "Suppose D4 is a white cell.\nNow the white area of the 1 at E4 is too big. So D4 is a shaded cell.",
      set: [[18,1]] },
    // 10
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[24,1]] },
    // 11
    { hint: "Suppose B5 is a white cell.\nNow the white area of the 1 at A5 is too big. So B5 is a shaded cell.",
      set: [[21,1]] },
    // 12
    { hint: "Suppose B4 is a shaded cell.\nNow the white cells at B1 and A5 can no longer connect. So B4 is a white cell.",
      set: [[16,2]] },
    // 13
    { hint: "Suppose C5 is a shaded cell.\nNow the white area of the 2 at D5 can not get big enough. So C5 is a white cell.",
      set: [[22,2]] },
    // 14
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[17,1]] },
    // 15
    { hint: "Suppose C3 is a shaded cell.\nThen E2 and E1 are shaded cells, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the white area of the 4 at D1 can not get big enough. So C3 is a white cell.",
      set: [[12,2]] },
    // 16
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[13,1]] },
    // 17
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[11,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
