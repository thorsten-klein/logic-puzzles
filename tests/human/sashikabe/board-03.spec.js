// Sashikabe, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sashikabe', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic2FzaGlrYWJlIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMCw0MSwwLDAsMCwwLDAsMSw0MiwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsNDMsMCwwLDAsMSw0MiwwLDQwLDAsMCwwLDAsMCwwLDAsNDAifX0',
  steps: [
    // 1
    { hint: "Suppose A1 is a white cell.\nNow the white area at A1 is not an L shape. So A1 is a shaded cell.",
      set: [[0,1]] },
    // 2
    { hint: "Suppose C1 is a white cell.\nNow the white area at B1 is not an L shape. So C1 is a shaded cell.",
      set: [[2,1]] },
    // 3
    { hint: "Suppose D1 is a white cell.\nNow A1 and C1 can no longer connect. So D1 is a shaded cell.",
      set: [[3,1]] },
    // 4
    { hint: "Suppose A2 is a white cell.\nNow A1 and C1 can no longer connect. So A2 is a shaded cell.",
      set: [[6,1]] },
    // 5
    { hint: "Suppose A3 is a white cell.\nNow A1 and C1 can no longer connect. So A3 is a shaded cell.",
      set: [[12,1]] },
    // 6
    { hint: "Suppose B3 is a white cell.\nNow A1 and C1 can no longer connect. So B3 is a shaded cell.",
      set: [[13,1]] },
    // 7
    { hint: "Suppose C3 is a white cell.\nNow the white area at B1 is not an L shape. So C3 is a shaded cell.",
      set: [[14,1]] },
    // 8
    { hint: "Suppose D3 is a white cell.\nNow A1 and C1 can no longer connect. So D3 is a shaded cell.",
      set: [[15,1]] },
    // 9
    { hint: "Suppose B4 is a white cell.\nNow the white area at B4 is not an L shape. So B4 is a shaded cell.",
      set: [[19,1]] },
    // 10
    { hint: "No 2×2 block may be all shaded.",
      set: [[18,2]] },
    // 11
    { hint: "Suppose C5 is a white cell.\nNow the white area at A4 is not an L shape. So C5 is a shaded cell.",
      set: [[26,1]] },
    // 12
    { hint: "Suppose D4 is a shaded cell.\nNow the white area at C4 is closed, but it is not an L shape. So D4 is a white cell.",
      set: [[21,2]] },
    // 13
    { hint: "Suppose E5 is a white cell.\nNow the white area at C4 is not an L shape. So E5 is a shaded cell.",
      set: [[28,1]] },
    // 14
    { hint: "Suppose B6 is a white cell.\nNow the white area at A4 is not an L shape. So B6 is a shaded cell.",
      set: [[31,1]] },
    // 15
    { hint: "Suppose A6 is a white cell.\nNow the white area at A4 is closed, but it is not an L shape. So A6 is a shaded cell.",
      set: [[30,1]] },
    // 16
    { hint: "Suppose C6 is a white cell.\nNow A1 and C5 can no longer connect. So C6 is a shaded cell.",
      set: [[32,1]] },
    // 17
    { hint: "Suppose D6 is a white cell.\nNow A1 and C5 can no longer connect. So D6 is a shaded cell.",
      set: [[33,1]] },
    // 18
    { hint: "Suppose E6 is a white cell.\nNow A1 and C5 can no longer connect. So E6 is a shaded cell.",
      set: [[34,1]] },
    // 19
    { hint: "Suppose F5 is a shaded cell.\nNow the white area at F6 is closed, but it is not an L shape. So F5 is a white cell.",
      set: [[29,2]] },
    // 20
    { hint: "Suppose E4 is a white cell.\nNow A1 and C5 can no longer connect. So E4 is a shaded cell.",
      set: [[22,1]] },
    // 21
    { hint: "Suppose F4 is a shaded cell.\nNow the white area at F5 is closed, but it is not an L shape. So F4 is a white cell.",
      set: [[23,2]] },
    // 22
    { hint: "Suppose E3 is a white cell.\nNow A1 and E4 can no longer connect. So E3 is a shaded cell.",
      set: [[16,1]] },
    // 23
    { hint: "Suppose F3 is a shaded cell.\nNow the white area at F4 is closed, but it is not an L shape. So F3 is a white cell.",
      set: [[17,2]] },
    // 24
    { hint: "Suppose F2 is a shaded cell.\nNow the white area at F3 is closed, but it is not an L shape. So F2 is a white cell.",
      set: [[11,2]] },
    // 25
    { hint: "Suppose E2 is a shaded cell.\nThen D2 is a white cell, since no 2×2 block may be all shaded.\nNow the L shape at B1 does not fit its clue. So E2 is a white cell.",
      set: [[10,2]] },
    // 26
    { hint: "Suppose E1 is a white cell.\nNow the white area at E1 is not an L shape. So E1 is a shaded cell.",
      set: [[4,1]] },
    // 27
    { hint: "Suppose D2 is a white cell.\nNow the white area at B1 is not an L shape. So D2 is a shaded cell.",
      set: [[9,1]] },
    // 28
    { hint: "Suppose F1 is a white cell.\nNow the white area at F1 is closed, but it is not an L shape. So F1 is a shaded cell.",
      set: [[5,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
