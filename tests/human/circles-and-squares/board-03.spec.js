// Circles and Squares, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('circles-and-squares', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiY2lyY2xlcy1hbmQtc3F1YXJlcyIsImQiOnsiciI6NywiYyI6NywiZyI6IjAxMDAxMDEwMDAyMDAxMDEwMjAxMTAwMDAxMDAwMDIyMDExMTIyMDAwMDAyMDAxMTEifX0',
  steps: [
    // 1
    { hint: "No 2×2 block may be all shaded.",
      set: [[12,2]] },
    // 2
    { hint: "White areas are squares. Three white cells in a 2×2 block need the fourth.",
      set: [[29,2]] },
    // 3
    { hint: "White areas are squares. Three white cells in a 2×2 block need the fourth.",
      set: [[38,2]] },
    // 4
    { hint: "White areas are squares. Three white cells in a 2×2 block need the fourth.",
      set: [[44,2]] },
    // 5
    { hint: "White areas are squares. Three white cells in a 2×2 block need the fourth.",
      set: [[45,2]] },
    // 6
    { hint: "Suppose E2 is a white cell.\nNow the white area at D2 can not become a square. So E2 is a shaded cell.",
      set: [[11,1]] },
    // 7
    { hint: "Suppose F1 is a white cell.\nNow the white area at F1 is closed, but it is not a square. So F1 is a shaded cell.",
      set: [[5,1]] },
    // 8
    { hint: "Suppose E3 is a white cell.\nNow the white area at D2 can not become a square. So E3 is a shaded cell.",
      set: [[18,1]] },
    // 9
    { hint: "No 2×2 block may be all shaded.",
      set: [[26,2]] },
    // 10
    { hint: "Suppose A4 is a white cell.\nNow B1 and A6 can no longer connect. So A4 is a shaded cell.",
      set: [[21,1]] },
    // 11
    { hint: "Suppose D4 is a white cell.\nNow the white area at D2 can not become a square. So D4 is a shaded cell.",
      set: [[24,1]] },
    // 12
    { hint: "Suppose B4 is a white cell.\nNow the white area at B4 can not become a square. So B4 is a shaded cell.",
      set: [[22,1]] },
    // 13
    { hint: "No 2×2 block may be all shaded.",
      set: [[14,2]] },
    // 14
    { hint: "Suppose C4 is a white cell.\nNow the white area at C4 can not become a square. So C4 is a shaded cell.",
      set: [[23,1]] },
    // 15
    { hint: "No 2×2 block may be all shaded.",
      set: [[16,2]] },
    // 16
    { hint: "White areas are squares. Three white cells in a 2×2 block need the fourth.",
      set: [[9,2]] },
    // 17
    { hint: "Suppose B2 is a white cell.\nNow the white area at B2 can not become a square. So B2 is a shaded cell.",
      set: [[8,1]] },
    // 18
    { hint: "Suppose G4 is a white cell.\nNow the white area at F4 is closed, but it is not a square. So G4 is a shaded cell.",
      set: [[27,1]] },
    // 19
    { hint: "Suppose A5 is a white cell.\nNow the white area at A5 can not become a square. So A5 is a shaded cell.",
      set: [[28,1]] },
    // 20
    { hint: "Suppose E5 is a white cell.\nNow the white area at B5 can not become a square. So E5 is a shaded cell.",
      set: [[32,1]] },
    // 21
    { hint: "Suppose E6 is a white cell.\nNow the white area at B5 can not become a square. So E6 is a shaded cell.",
      set: [[39,1]] },
    // 22
    { hint: "No 2×2 block may be all shaded.",
      set: [[40,2]] },
    // 23
    { hint: "Suppose G6 is a white cell.\nNow the white area at F6 is closed, but it is not a square. So G6 is a shaded cell.",
      set: [[41,1]] },
    // 24
    { hint: "Suppose A7 is a white cell.\nNow the white area at B5 can not become a square. So A7 is a shaded cell.",
      set: [[42,1]] },
    // 25
    { hint: "Suppose A1 is a shaded cell.\nThen A2 is a white cell, since no 2×2 block may be all shaded.\nNow the white area at A2 is closed, but it is not a square. So A1 is a white cell.",
      set: [[0,2]] },
    // 26
    { hint: "Suppose A2 is a white cell.\nNow the white area at A1 is closed, but it is not a square. So A2 is a shaded cell.",
      set: [[7,1]] },
    // 27
    { hint: "Suppose C1 is a white cell.\nThen D1 is a white cell, since white areas are squares. Three white cells in a 2×2 block need the fourth.\nNow the white area at C1 is closed, but it is not a square. So C1 is a shaded cell.",
      set: [[2,1]] },
    // 28
    { hint: "Suppose D1 is a white cell.\nNow the white area at D1 can not become a square. So D1 is a shaded cell.",
      set: [[3,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
