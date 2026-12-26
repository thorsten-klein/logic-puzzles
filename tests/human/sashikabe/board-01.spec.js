// Sashikabe, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sashikabe', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic2FzaGlrYWJlIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMCw0MiwwLDAsMCwwLDAsMCwwLDAsMCwwLDQzLDQsMCw0MSwwLDAsMCw0MSwwLDAsMCw0MywwIn19',
  steps: [
    // 1
    { hint: "Suppose D4 is a white cell.\nNow the white area at C3 is not an L shape. So D4 is a shaded cell.",
      set: [[18,1]] },
    // 2
    { hint: "Suppose E5 is a shaded cell.\nNow D4 and E5 can no longer connect. So E5 is a white cell.",
      set: [[24,2]] },
    // 3
    { hint: "Suppose E3 is a white cell.\nNow the white area at C3 is not an L shape. So E3 is a shaded cell.",
      set: [[14,1]] },
    // 4
    { hint: "Suppose B2 is a white cell.\nNow E3 and D4 can no longer connect. So B2 is a shaded cell.",
      set: [[6,1]] },
    // 5
    { hint: "Suppose C2 is a white cell.\nNow B2 and E3 can no longer connect. So C2 is a shaded cell.",
      set: [[7,1]] },
    // 6
    { hint: "Suppose E2 is a white cell.\nNow B2 and E3 can no longer connect. So E2 is a shaded cell.",
      set: [[9,1]] },
    // 7
    { hint: "Suppose B3 is a white cell.\nNow B2 and D4 can no longer connect. So B3 is a shaded cell.",
      set: [[11,1]] },
    // 8
    { hint: "Suppose B4 is a white cell.\nNow B2 and D4 can no longer connect. So B4 is a shaded cell.",
      set: [[16,1]] },
    // 9
    { hint: "Suppose C4 is a white cell.\nNow B2 and D4 can no longer connect. So C4 is a shaded cell.",
      set: [[17,1]] },
    // 10
    { hint: "Suppose D2 is a shaded cell.\nNow the white area at C3 is closed, but it is not an L shape. So D2 is a white cell.",
      set: [[8,2]] },
    // 11
    { hint: "Suppose C1 is a white cell.\nNow B2 and E2 can no longer connect. So C1 is a shaded cell.",
      set: [[2,1]] },
    // 12
    { hint: "Suppose A1 is a shaded cell.\nNow the white area at B1 is closed, but it is not an L shape. So A1 is a white cell.",
      set: [[0,2]] },
    // 13
    { hint: "Suppose D1 is a white cell.\nNow C1 and E2 can no longer connect. So D1 is a shaded cell.",
      set: [[3,1]] },
    // 14
    { hint: "Suppose E1 is a white cell.\nNow the white area at E1 is closed, but it is not an L shape. So E1 is a shaded cell.",
      set: [[4,1]] },
    // 15
    { hint: "Suppose A2 is a shaded cell.\nNow the white area at A1 is closed, but it is not an L shape. So A2 is a white cell.",
      set: [[5,2]] },
    // 16
    { hint: "Suppose B5 is a shaded cell.\nThen C5 is a white cell, since no 2×2 block may be all shaded.\nNow the L shape at E4 does not fit its clue. So B5 is a white cell.",
      set: [[21,2]] },
    // 17
    { hint: "Suppose A5 is a shaded cell.\nNow C1 and A5 can no longer connect. So A5 is a white cell.",
      set: [[20,2]] },
    // 18
    { hint: "Suppose A3 is a white cell.\nNow the white area at A1 is not an L shape. So A3 is a shaded cell.",
      set: [[10,1]] },
    // 19
    { hint: "Suppose C5 is a white cell.\nNow the white area at A4 is not an L shape. So C5 is a shaded cell.",
      set: [[22,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
