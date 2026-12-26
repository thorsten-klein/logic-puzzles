// Mochikoro, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mochikoro', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibW9jaGlrb3JvIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMDAwMDAwMDAwMTAwMDAwNjAwMDAwMDAwMDAwMDAwMDAwMDAwMDEwMDAwMDAwMjAwMDAwMjAwMDAwMDAxMDEwMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "Suppose D1 is a white cell.\nNow the white area of the 1 at E1 is too big. So D1 is a shaded cell.",
      set: [[3,1]] },
    // 2
    { hint: "Suppose F1 is a white cell.\nNow the white area of the 1 at E1 is too big. So F1 is a shaded cell.",
      set: [[5,1]] },
    // 3
    { hint: "Suppose E2 is a white cell.\nNow the white area of the 1 at E1 is too big. So E2 is a shaded cell.",
      set: [[10,1]] },
    // 4
    { hint: "Suppose A3 is a white cell.\nNow the white area of the 1 at A4 is too big. So A3 is a shaded cell.",
      set: [[12,1]] },
    // 5
    { hint: "Suppose B4 is a white cell.\nNow the white area of the 1 at A4 is too big. So B4 is a shaded cell.",
      set: [[19,1]] },
    // 6
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[24,1]] },
    // 7
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[31,1]] },
    // 8
    { hint: "Suppose F4 is a white cell.\nNow the white area of the 2 at E4 is too big. So F4 is a shaded cell.",
      set: [[23,1]] },
    // 9
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[28,1]] },
    // 10
    { hint: "Suppose C5 is a shaded cell.\nNow the white area of the 2 at B5 can not get big enough. So C5 is a white cell.",
      set: [[26,2]] },
    // 11
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[20,1]] },
    // 12
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[32,1]] },
    // 13
    { hint: "Suppose D5 is a white cell.\nNow the white area of the 2 at B5 is too big. So D5 is a shaded cell.",
      set: [[27,1]] },
    // 14
    { hint: "Suppose F6 is a white cell.\nNow the white area of the 1 at F5 is too big. So F6 is a shaded cell.",
      set: [[35,1]] },
    // 15
    { hint: "Suppose B3 is a shaded cell.\nThen C2 is a shaded cell, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the white area of the 6 at B2 can not get big enough. So B3 is a white cell.",
      set: [[13,2]] },
    // 16
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[6,1]] },
    // 17
    { hint: "Suppose C2 is a shaded cell.\nThen C3 is a shaded cell, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the white area of the 6 at B2 can not get big enough. So C2 is a white cell.",
      set: [[8,2]] },
    // 18
    { hint: "White areas are rectangles. Three white cells in a 2×2 block need the fourth.",
      set: [[14,2]] },
    // 19
    { hint: "Suppose D4 is a white cell.\nThen E3 is a white cell, since a 2×2 block may not be fully shaded.\nNow the white area of the 2 at E4 is too big. So D4 is a shaded cell.",
      set: [[21,1]] },
    // 20
    { hint: "Suppose E3 is a shaded cell.\nNow the white area of the 2 at E4 can not get big enough. So E3 is a white cell.",
      set: [[16,2]] },
    // 21
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[15,1]] },
    // 22
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[9,1]] },
    // 23
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[17,1]] },
    // 24
    { hint: "Suppose B1 is a shaded cell.\nNow the white area of the 6 at B2 can not get big enough. So B1 is a white cell.",
      set: [[1,2]] },
    // 25
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[0,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
