// Circles and Squares, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('circles-and-squares', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiY2lyY2xlcy1hbmQtc3F1YXJlcyIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjIwMDAyMDIwMDEyMDAwMjAwMTAxMjEwMDAifX0',
  steps: [
    // 1
    { hint: "Suppose A2 is a shaded cell.\nNow A2 and E2 can no longer connect. So A2 is a white cell.",
      set: [[5,2]] },
    // 2
    { hint: "White areas are squares. Three white cells in a 2×2 block need the fourth.",
      set: [[1,2]] },
    // 3
    { hint: "White areas are squares. Three white cells in a 2×2 block need the fourth.",
      set: [[11,2]] },
    // 4
    { hint: "Suppose D2 is a white cell.\nNow E2 and C4 can no longer connect. So D2 is a shaded cell.",
      set: [[8,1]] },
    // 5
    { hint: "Suppose A4 is a white cell.\nNow the white area at A1 can not become a square. So A4 is a shaded cell.",
      set: [[15,1]] },
    // 6
    { hint: "Suppose B4 is a white cell.\nNow the white area at A1 can not become a square. So B4 is a shaded cell.",
      set: [[16,1]] },
    // 7
    { hint: "No 2×2 block may be all shaded.",
      set: [[22,2]] },
    // 8
    { hint: "Suppose D4 is a white cell.\nNow D2 and E4 can no longer connect. So D4 is a shaded cell.",
      set: [[18,1]] },
    // 9
    { hint: "Suppose C3 is a shaded cell.\nThen D3 is a white cell, since no 2×2 block may be all shaded.\nNow the white area at D3 is closed, but it is not a square. So C3 is a white cell.",
      set: [[12,2]] },
    // 10
    { hint: "White areas are squares. Three white cells in a 2×2 block need the fourth.",
      set: [[7,2]] },
    // 11
    { hint: "White areas are squares. Three white cells in a 2×2 block need the fourth.",
      set: [[2,2]] },
    // 12
    { hint: "Suppose D1 is a white cell.\nNow the white area at A1 can not become a square. So D1 is a shaded cell.",
      set: [[3,1]] },
    // 13
    { hint: "Suppose D3 is a white cell.\nNow the white area at A1 can not become a square. So D3 is a shaded cell.",
      set: [[13,1]] },
    // 14
    { hint: "Suppose E5 is a shaded cell.\nThen D5 is a white cell, since no 2×2 block may be all shaded.\nNow the white area at C5 is closed, but it is not a square. So E5 is a white cell.",
      set: [[24,2]] },
    // 15
    { hint: "Suppose D5 is a white cell.\nNow the white area at C5 is closed, but it is not a square. So D5 is a shaded cell.",
      set: [[23,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
