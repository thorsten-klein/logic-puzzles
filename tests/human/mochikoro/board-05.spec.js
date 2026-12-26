// Mochikoro, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mochikoro', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibW9jaGlrb3JvIiwiZCI6eyJyIjo3LCJjIjo3LCJnIjoiMDAwMDAwMDAwMzAwMDAwMDAwMDAwMjAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMjAwMDAwMDAwMDIwMDAwMDAwMDAzMDAwMDAzMDAwMTAwMDAwMDAxMDAwMDAwMDAwMzAwMDAifX0',
  steps: [
    // 1
    { hint: "Suppose D1 is a white cell.\nNow the numbers at E1 and D2 are in one white area. So D1 is a shaded cell.",
      set: [[3,1]] },
    // 2
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[11,1]] },
    // 3
    { hint: "Suppose F1 is a shaded cell.\nNow the white area of the 3 at E1 can not get big enough. So F1 is a white cell.",
      set: [[5,2]] },
    // 4
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[12,1]] },
    // 5
    { hint: "Suppose G1 is a shaded cell.\nNow the white area of the 3 at E1 can not get big enough. So G1 is a white cell.",
      set: [[6,2]] },
    // 6
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[13,1]] },
    // 7
    { hint: "Suppose C5 is a white cell.\nNow the white area of the 1 at C6 is too big. So C5 is a shaded cell.",
      set: [[30,1]] },
    // 8
    { hint: "Suppose G5 is a white cell.\nNow the white area of the 2 at G4 is too big. So G5 is a shaded cell.",
      set: [[34,1]] },
    // 9
    { hint: "Suppose B6 is a white cell.\nNow the numbers at A6 and C6 are in one white area. So B6 is a shaded cell.",
      set: [[36,1]] },
    // 10
    { hint: "Suppose D6 is a white cell.\nNow the white area of the 1 at C6 is too big. So D6 is a shaded cell.",
      set: [[38,1]] },
    // 11
    { hint: "Suppose E6 is a white cell.\nNow the numbers at E5 and E7 are in one white area. So E6 is a shaded cell.",
      set: [[39,1]] },
    // 12
    { hint: "Suppose F6 is a white cell.\nNow the white area of the 1 at G6 is too big. So F6 is a shaded cell.",
      set: [[40,1]] },
    // 13
    { hint: "Suppose C7 is a white cell.\nNow the white area of the 1 at C6 is too big. So C7 is a shaded cell.",
      set: [[44,1]] },
    // 14
    { hint: "Suppose F7 is a shaded cell.\nNow the white area of the 3 at E7 can not get big enough. So F7 is a white cell.",
      set: [[47,2]] },
    // 15
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[48,1]] },
    // 16
    { hint: "Suppose D7 is a shaded cell.\nNow the white area of the 3 at E7 can not get big enough. So D7 is a white cell.",
      set: [[45,2]] },
    // 17
    { hint: "Suppose G3 is a shaded cell.\nThen F4 is a shaded cell, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the white area of the 2 at G4 can not get big enough. So G3 is a white cell.",
      set: [[20,2]] },
    // 18
    { hint: "Suppose F3 is a white cell.\nNow the white area of the 2 at G4 is too big. So F3 is a shaded cell.",
      set: [[19,1]] },
    // 19
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[18,2]] },
    // 20
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[17,1]] },
    // 21
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[26,1]] },
    // 22
    { hint: "Suppose C2 is a shaded cell.\nNow the white area of the 2 at D2 can not get big enough. So C2 is a white cell.",
      set: [[9,2]] },
    // 23
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[2,1]] },
    // 24
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[16,1]] },
    // 25
    { hint: "Suppose B2 is a white cell.\nNow the white area of the 2 at D2 is too big. So B2 is a shaded cell.",
      set: [[8,1]] },
    // 26
    { hint: "Suppose F5 is a shaded cell.\nNow the white cells at E1 and G3 can no longer connect. So F5 is a white cell.",
      set: [[33,2]] },
    // 27
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[25,1]] },
    // 28
    { hint: "Suppose D5 is a shaded cell.\nNow the white area of the 3 at E5 can not get big enough. So D5 is a white cell.",
      set: [[31,2]] },
    // 29
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[24,1]] },
    // 30
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[23,2]] },
    // 31
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[15,1]] },
    // 32
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[29,1]] },
    // 33
    { hint: "Suppose B1 is a shaded cell.\nNow the white cells at E1 and G3 can no longer connect. So B1 is a white cell.",
      set: [[1,2]] },
    // 34
    { hint: "Suppose A2 is a shaded cell.\nNow the white cells at B1 and G3 can no longer connect. So A2 is a white cell.",
      set: [[7,2]] },
    // 35
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[0,1]] },
    // 36
    { hint: "Suppose A3 is a shaded cell.\nNow the white cells at B1 and G3 can no longer connect. So A3 is a white cell.",
      set: [[14,2]] },
    // 37
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[21,1]] },
    // 38
    { hint: "Suppose A7 is a shaded cell.\nNow the white area of the 3 at A6 can not get big enough. So A7 is a white cell.",
      set: [[42,2]] },
    // 39
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[43,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
