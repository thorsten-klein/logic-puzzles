// Mochikoro, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mochikoro', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibW9jaGlrb3JvIiwiZCI6eyJyIjo3LCJjIjo3LCJnIjoiMDEwMDAwMDAwMDAwMDIwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDgwMDAxMDAwMDAwMDAwMDAwMDAwNDAwMDAwMDAwMDAwMTAwMDAwMDAxMDAwMDAwMDAwMDAwMDAwMDAzMDAifX0',
  steps: [
    // 1
    { hint: "Suppose B1 is a white cell.\nNow the white area of the 1 at A1 is too big. So B1 is a shaded cell.",
      set: [[1,1]] },
    // 2
    { hint: "Suppose A2 is a white cell.\nNow the white area of the 1 at A1 is too big. So A2 is a shaded cell.",
      set: [[7,1]] },
    // 3
    { hint: "Suppose B2 is a shaded cell.\nNow the white cells at A1 and G1 can no longer connect. So B2 is a white cell.",
      set: [[8,2]] },
    // 4
    { hint: "Suppose G2 is a white cell.\nNow the white area of the 2 at G1 is too big. So G2 is a shaded cell.",
      set: [[13,1]] },
    // 5
    { hint: "Suppose F1 is a shaded cell.\nNow the white area of the 2 at G1 can not get big enough. So F1 is a white cell.",
      set: [[5,2]] },
    // 6
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[12,1]] },
    // 7
    { hint: "Suppose E1 is a white cell.\nNow the white area of the 2 at G1 is too big. So E1 is a shaded cell.",
      set: [[4,1]] },
    // 8
    { hint: "Suppose E2 is a shaded cell.\nNow the white cells at A1 and F1 can no longer connect. So E2 is a white cell.",
      set: [[11,2]] },
    // 9
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[19,1]] },
    // 10
    { hint: "Suppose G4 is a white cell.\nNow the white area of the 1 at G3 is too big. So G4 is a shaded cell.",
      set: [[27,1]] },
    // 11
    { hint: "Suppose F4 is a shaded cell.\nNow the white cells at A1 and G3 can no longer connect. So F4 is a white cell.",
      set: [[26,2]] },
    // 12
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[25,1]] },
    // 13
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[33,1]] },
    // 14
    { hint: "Suppose D5 is a white cell.\nNow the white area of the 1 at D6 is too big. So D5 is a shaded cell.",
      set: [[31,1]] },
    // 15
    { hint: "Suppose C6 is a white cell.\nNow the white area of the 1 at D6 is too big. So C6 is a shaded cell.",
      set: [[37,1]] },
    // 16
    { hint: "Suppose E6 is a white cell.\nNow the white area of the 1 at D6 is too big. So E6 is a shaded cell.",
      set: [[39,1]] },
    // 17
    { hint: "Suppose G6 is a white cell.\nNow the white area of the 1 at G5 is too big. So G6 is a shaded cell.",
      set: [[41,1]] },
    // 18
    { hint: "Suppose D7 is a white cell.\nNow the white area of the 1 at D6 is too big. So D7 is a shaded cell.",
      set: [[45,1]] },
    // 19
    { hint: "Suppose D2 is a shaded cell.\nThen D3 is a shaded cell, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the white area of the 8 at E3 can not get big enough. So D2 is a white cell.",
      set: [[10,2]] },
    // 20
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[3,1]] },
    // 21
    { hint: "White areas are rectangles. Three white cells in a 2×2 block need the fourth.",
      set: [[17,2]] },
    // 22
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[24,1]] },
    // 23
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[32,2]] },
    // 24
    { hint: "Suppose C2 is a shaded cell.\nThen C3 is a shaded cell, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the white area of the 8 at E3 can not get big enough. So C2 is a white cell.",
      set: [[9,2]] },
    // 25
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[2,1]] },
    // 26
    { hint: "White areas are rectangles. Three white cells in a 2×2 block need the fourth.",
      set: [[16,2]] },
    // 27
    { hint: "White areas are rectangles. Three white cells in a 2×2 block need the fourth.",
      set: [[15,2]] },
    // 28
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[14,1]] },
    // 29
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[23,1]] },
    // 30
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[22,1]] },
    // 31
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[30,2]] },
    // 32
    { hint: "Suppose B6 is a white cell.\nThen B5 and A6 are shaded cells, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the white area of the 4 at A5 can not get big enough. So B6 is a shaded cell.",
      set: [[36,1]] },
    // 33
    { hint: "Suppose B5 is a white cell.\nThen A4 and A6 are shaded cells, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the white area of the 4 at A5 can not get big enough. So B5 is a shaded cell.",
      set: [[29,1]] },
    // 34
    { hint: "Suppose A6 is a shaded cell.\nNow the white area of the 4 at A5 can not get big enough. So A6 is a white cell.",
      set: [[35,2]] },
    // 35
    { hint: "Suppose A7 is a shaded cell.\nNow the white area of the 4 at A5 can not get big enough. So A7 is a white cell.",
      set: [[42,2]] },
    // 36
    { hint: "White areas are rectangles. This cell would make an L shape, so it is shaded.",
      set: [[43,1]] },
    // 37
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[44,2]] },
    // 38
    { hint: "Suppose A4 is a shaded cell.\nNow the white cells at A1 and A5 can no longer connect. So A4 is a white cell.",
      set: [[21,2]] },
    // 39
    { hint: "Suppose F6 is a white cell.\nThen E7 and G7 are shaded cells, since white areas are rectangles. This cell would make an L shape, so it is shaded.\nNow the white area of the 3 at F7 can not get big enough. So F6 is a shaded cell.",
      set: [[40,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
