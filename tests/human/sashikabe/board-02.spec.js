// Sashikabe, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sashikabe', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic2FzaGlrYWJlIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMSwwLDAsMCwxLDQyLDAsMCwwLDAsMCwwLDAsMCw0MSwwLDAsMCwwLDQzLDQsMCw0MSwwLDQxLDAsMCwwLDQsNDIsMCwwLDAsMCwwLDAifX0',
  steps: [
    // 1
    { hint: "Suppose B3 is a white cell.\nNow the white area at B3 is not an L shape. So B3 is a shaded cell.",
      set: [[13,1]] },
    // 2
    { hint: "Suppose D3 is a white cell.\nNow the white area at C3 is not an L shape. So D3 is a shaded cell.",
      set: [[15,1]] },
    // 3
    { hint: "Suppose B2 is a white cell.\nNow B3 and D3 can no longer connect. So B2 is a shaded cell.",
      set: [[7,1]] },
    // 4
    { hint: "Suppose D2 is a white cell.\nNow B2 and D3 can no longer connect. So D2 is a shaded cell.",
      set: [[9,1]] },
    // 5
    { hint: "Suppose A4 is a white cell.\nNow the white area at C3 is not an L shape. So A4 is a shaded cell.",
      set: [[18,1]] },
    // 6
    { hint: "Suppose A3 is a white cell.\nNow B2 and A4 can no longer connect. So A3 is a shaded cell.",
      set: [[12,1]] },
    // 7
    { hint: "No 2×2 block may be all shaded.",
      set: [[6,2]] },
    // 8
    { hint: "Suppose B1 is a shaded cell.\nNow the white area at A1 is closed, but it is not an L shape. So B1 is a white cell.",
      set: [[1,2]] },
    // 9
    { hint: "Suppose C2 is a white cell.\nNow B2 and D2 can no longer connect. So C2 is a shaded cell.",
      set: [[8,1]] },
    // 10
    { hint: "Suppose D4 is a white cell.\nNow the white area at C3 is not an L shape. So D4 is a shaded cell.",
      set: [[21,1]] },
    // 11
    { hint: "Suppose F4 is a white cell.\nNow the white area at E4 is not an L shape. So F4 is a shaded cell.",
      set: [[23,1]] },
    // 12
    { hint: "Suppose F3 is a white cell.\nNow B2 and F4 can no longer connect. So F3 is a shaded cell.",
      set: [[17,1]] },
    // 13
    { hint: "Suppose B5 is a white cell.\nNow the white area at C3 is not an L shape. So B5 is a shaded cell.",
      set: [[25,1]] },
    // 14
    { hint: "Suppose D5 is a white cell.\nNow B2 and B5 can no longer connect. So D5 is a shaded cell.",
      set: [[27,1]] },
    // 15
    { hint: "Suppose A6 is a shaded cell.\nNow the white area at A5 is closed, but it is not an L shape. So A6 is a white cell.",
      set: [[30,2]] },
    // 16
    { hint: "Suppose B6 is a shaded cell.\nNow the white area at A5 is closed, but it is not an L shape. So B6 is a white cell.",
      set: [[31,2]] },
    // 17
    { hint: "Suppose C5 is a white cell.\nNow B2 and B5 can no longer connect. So C5 is a shaded cell.",
      set: [[26,1]] },
    // 18
    { hint: "Suppose F6 is a white cell.\nNow the white area at E4 is not an L shape. So F6 is a shaded cell.",
      set: [[35,1]] },
    // 19
    { hint: "Suppose D6 is a white cell.\nNow B2 and F6 can no longer connect. So D6 is a shaded cell.",
      set: [[33,1]] },
    // 20
    { hint: "No 2×2 block may be all shaded.",
      set: [[32,2]] },
    // 21
    { hint: "Suppose E6 is a white cell.\nNow B2 and F6 can no longer connect. So E6 is a shaded cell.",
      set: [[34,1]] },
    // 22
    { hint: "Suppose E2 is a shaded cell.\nThen E3 is a white cell, since no 2×2 block may be all shaded.\nNow the L shape at E3 does not fit its clue. So E2 is a white cell.",
      set: [[10,2]] },
    // 23
    { hint: "Suppose F2 is a white cell.\nNow the white area at E1 is not an L shape. So F2 is a shaded cell.",
      set: [[11,1]] },
    // 24
    { hint: "Suppose E3 is a white cell.\nNow the white area at E1 is not an L shape. So E3 is a shaded cell.",
      set: [[16,1]] },
    // 25
    { hint: "Suppose C1 is a shaded cell.\nThen D1 is a white cell, since no 2×2 block may be all shaded.\nNow the white area at D1 is closed, but it is not an L shape. So C1 is a white cell.",
      set: [[2,2]] },
    // 26
    { hint: "Suppose D1 is a white cell.\nNow the white area at A1 is not an L shape. So D1 is a shaded cell.",
      set: [[3,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
