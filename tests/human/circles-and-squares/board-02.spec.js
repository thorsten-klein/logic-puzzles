// Circles and Squares, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('circles-and-squares', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiY2lyY2xlcy1hbmQtc3F1YXJlcyIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjExMTAwMTAwMjAxMDAxMTIxMDAwMDAwMTIwMDIyMDEwMTAyMCJ9fQ',
  steps: [
    // 1
    { hint: "White areas are squares. Three white cells in a 2×2 block need the fourth.",
      set: [[33,2]] },
    // 2
    { hint: "Suppose D2 is a white cell.\nNow the white area at C2 can not become a square. So D2 is a shaded cell.",
      set: [[9,1]] },
    // 3
    { hint: "Suppose D4 is a white cell.\nNow the white area at D3 can not become a square. So D4 is a shaded cell.",
      set: [[21,1]] },
    // 4
    { hint: "Suppose E4 is a white cell.\nNow the white area at E4 can not become a square. So E4 is a shaded cell.",
      set: [[22,1]] },
    // 5
    { hint: "No 2×2 block may be all shaded.",
      set: [[17,2]] },
    // 6
    { hint: "Suppose F2 is a white cell.\nNow the white area at F2 is closed, but it is not a square. So F2 is a shaded cell.",
      set: [[11,1]] },
    // 7
    { hint: "No 2×2 block may be all shaded.",
      set: [[4,2]] },
    // 8
    { hint: "Suppose D1 is a white cell.\nNow the white area at D1 is closed, but it is not a square. So D1 is a shaded cell.",
      set: [[3,1]] },
    // 9
    { hint: "Suppose C5 is a white cell.\nNow the white area at C5 can not become a square. So C5 is a shaded cell.",
      set: [[26,1]] },
    // 10
    { hint: "Suppose B6 is a white cell.\nNow A1 and A6 can no longer connect. So B6 is a shaded cell.",
      set: [[31,1]] },
    // 11
    { hint: "No 2×2 block may be all shaded.",
      set: [[25,2]] },
    // 12
    { hint: "Suppose C4 is a white cell.\nNow A1 and C5 can no longer connect. So C4 is a shaded cell.",
      set: [[20,1]] },
    // 13
    { hint: "No 2×2 block may be all shaded.",
      set: [[19,2]] },
    // 14
    { hint: "White areas are squares. Three white cells in a 2×2 block need the fourth.",
      set: [[18,2]] },
    // 15
    { hint: "Suppose A3 is a white cell.\nNow the white area at A3 can not become a square. So A3 is a shaded cell.",
      set: [[12,1]] },
    // 16
    { hint: "Suppose A2 is a shaded cell.\nThen B2 is a white cell, since no 2×2 block may be all shaded.\nNow the white area at B2 is closed, but it is not a square. So A2 is a white cell.",
      set: [[6,2]] },
    // 17
    { hint: "Suppose B2 is a white cell.\nNow the white area at A2 is closed, but it is not a square. So B2 is a shaded cell.",
      set: [[7,1]] },
    // 18
    { hint: "Suppose F5 is a white cell.\nThen F6 is a white cell, since white areas are squares. Three white cells in a 2×2 block need the fourth.\nNow the white area at D5 is closed, but it is not a square. So F5 is a shaded cell.",
      set: [[29,1]] },
    // 19
    { hint: "Suppose F6 is a white cell.\nNow the white area at D5 can not become a square. So F6 is a shaded cell.",
      set: [[35,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
