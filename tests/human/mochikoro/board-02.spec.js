// Mochikoro, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mochikoro', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibW9jaGlrb3JvIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMDAwMDAwMDAwMTAwMDAwMDAwMDEwMDAwMDAwMTAwMDAwMDAxMDAwMDAwMDAwMTAwMDAwNDAwMDAwMDAwMDAwMDAwMDIwMDAyIn19',
  steps: [
    // 1
    { hint: "Suppose D1 is a white cell.\nNow the white area of the 1 at E1 is too big. So D1 is a shaded cell.",
      set: [[3,1]] },
    // 2
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[10,1]] },
    // 3
    { hint: "Suppose F1 is a white cell.\nNow the white area of the 1 at E1 is too big. So F1 is a shaded cell.",
      set: [[5,1]] },
    // 4
    { hint: "Suppose B2 is a white cell.\nNow the white area of the 1 at B3 is too big. So B2 is a shaded cell.",
      set: [[7,1]] },
    // 5
    { hint: "Suppose C2 is a white cell.\nNow the white area of the 1 at D2 is too big. So C2 is a shaded cell.",
      set: [[8,1]] },
    // 6
    { hint: "Suppose F2 is a white cell.\nNow the white area of the 1 at F3 is too big. So F2 is a shaded cell.",
      set: [[11,1]] },
    // 7
    { hint: "Suppose A3 is a white cell.\nNow the white area of the 1 at B3 is too big. So A3 is a shaded cell.",
      set: [[12,1]] },
    // 8
    { hint: "Suppose C3 is a white cell.\nNow the white area of the 1 at B3 is too big. So C3 is a shaded cell.",
      set: [[14,1]] },
    // 9
    { hint: "Suppose D3 is a white cell.\nNow the white area of the 1 at D2 is too big. So D3 is a shaded cell.",
      set: [[15,1]] },
    // 10
    { hint: "Suppose E3 is a white cell.\nNow the white area of the 1 at F3 is too big. So E3 is a shaded cell.",
      set: [[16,1]] },
    // 11
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[23,1]] },
    // 12
    { hint: "Suppose B1 is a shaded cell.\nNow the white cells at E1 and B3 can no longer connect. So B1 is a white cell.",
      set: [[1,2]] },
    // 13
    { hint: "Suppose C1 is a shaded cell.\nNow the white cells at B1 and E1 can no longer connect. So C1 is a white cell.",
      set: [[2,2]] },
    // 14
    { hint: "Suppose A2 is a shaded cell.\nNow the white cells at B1 and B3 can no longer connect. So A2 is a white cell.",
      set: [[6,2]] },
    // 15
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[0,1]] },
    // 16
    { hint: "Suppose B4 is a white cell.\nNow the white area of the 1 at B3 is too big. So B4 is a shaded cell.",
      set: [[19,1]] },
    // 17
    { hint: "Suppose D4 is a white cell.\nNow the white area of the 1 at E4 is too big. So D4 is a shaded cell.",
      set: [[21,1]] },
    // 18
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[20,2]] },
    // 19
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[26,1]] },
    // 20
    { hint: "Suppose E5 is a white cell.\nNow the white area of the 1 at E4 is too big. So E5 is a shaded cell.",
      set: [[28,1]] },
    // 21
    { hint: "Suppose E6 is a white cell.\nNow the white area of the 2 at D6 is too big. So E6 is a shaded cell.",
      set: [[34,1]] },
    // 22
    { hint: "Suppose D5 is a shaded cell.\nNow the white cells at B1 and F3 can no longer connect. So D5 is a white cell.",
      set: [[27,2]] },
    // 23
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[32,1]] },
    // 24
    { hint: "Suppose A5 is a shaded cell.\nNow the white area of the 4 at B5 can not get big enough. So A5 is a white cell.",
      set: [[24,2]] },
    // 25
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[18,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
