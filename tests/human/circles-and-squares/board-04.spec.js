// Circles and Squares, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('circles-and-squares', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiY2lyY2xlcy1hbmQtc3F1YXJlcyIsImQiOnsiciI6OCwiYyI6OCwiZyI6IjAwMTIwMDAwMDAwMDAxMjAwMDIwMTAwMDAyMDIwMDAxMDAyMDAwMDAwMDAwMDAwMjExMDEwMTAwMTAwMTAwMDAifX0',
  steps: [
    // 1
    { hint: "No 2×2 block may be all shaded.",
      set: [[57,2]] },
    // 2
    { hint: "Suppose C4 is a shaded cell.\nNow C1 and C4 can no longer connect. So C4 is a white cell.",
      set: [[26,2]] },
    // 3
    { hint: "White areas are squares. Three white cells in a 2×2 block need the fourth.",
      set: [[17,2]] },
    // 4
    { hint: "White areas are squares. Three white cells in a 2×2 block need the fourth.",
      set: [[19,2]] },
    // 5
    { hint: "White areas are squares. Three white cells in a 2×2 block need the fourth.",
      set: [[33,2]] },
    // 6
    { hint: "White areas are squares. Three white cells in a 2×2 block need the fourth.",
      set: [[35,2]] },
    // 7
    { hint: "Suppose D2 is a white cell.\nNow the white area at D1 can not become a square. So D2 is a shaded cell.",
      set: [[11,1]] },
    // 8
    { hint: "Suppose B2 is a white cell.\nNow the white area at B2 can not become a square. So B2 is a shaded cell.",
      set: [[9,1]] },
    // 9
    { hint: "Suppose C2 is a white cell.\nNow the white area at C2 can not become a square. So C2 is a shaded cell.",
      set: [[10,1]] },
    // 10
    { hint: "No 2×2 block may be all shaded.",
      set: [[1,2]] },
    // 11
    { hint: "Suppose E4 is a white cell.\nNow the white area at B3 can not become a square. So E4 is a shaded cell.",
      set: [[28,1]] },
    // 12
    { hint: "Suppose E5 is a white cell.\nNow the white area at B3 can not become a square. So E5 is a shaded cell.",
      set: [[36,1]] },
    // 13
    { hint: "Suppose C7 is a shaded cell.\nThen C8 is a white cell, since no 2×2 block may be all shaded.\nNow the white area at B8 is closed, but it is not a square. So C7 is a white cell.",
      set: [[50,2]] },
    // 14
    { hint: "Suppose C6 is a white cell.\nNow the white area at B3 can not become a square. So C6 is a shaded cell.",
      set: [[42,1]] },
    // 15
    { hint: "Suppose B6 is a white cell.\nNow the white area at B3 can not become a square. So B6 is a shaded cell.",
      set: [[41,1]] },
    // 16
    { hint: "No 2×2 block may be all shaded.",
      set: [[40,2]] },
    // 17
    { hint: "Suppose E2 is a white cell.\nNow C1 and F2 can no longer connect. So E2 is a shaded cell.",
      set: [[12,1]] },
    // 18
    { hint: "No 2×2 block may be all shaded.",
      set: [[21,2]] },
    // 19
    { hint: "Suppose G3 is a white cell.\nNow the white area at G2 can not become a square. So G3 is a shaded cell.",
      set: [[22,1]] },
    // 20
    { hint: "Suppose A5 is a white cell.\nNow the white area at B3 can not become a square. So A5 is a shaded cell.",
      set: [[32,1]] },
    // 21
    { hint: "Suppose A2 is a white cell.\nNow C1 and A5 can no longer connect. So A2 is a shaded cell.",
      set: [[8,1]] },
    // 22
    { hint: "Suppose A1 is a white cell.\nNow the white area at A1 is closed, but it is not a square. So A1 is a shaded cell.",
      set: [[0,1]] },
    // 23
    { hint: "Suppose A3 is a white cell.\nNow the white area at A3 can not become a square. So A3 is a shaded cell.",
      set: [[16,1]] },
    // 24
    { hint: "Suppose A4 is a white cell.\nNow the white area at B3 can not become a square. So A4 is a shaded cell.",
      set: [[24,1]] },
    // 25
    { hint: "Suppose D6 is a white cell.\nNow the white area at B3 can not become a square. So D6 is a shaded cell.",
      set: [[43,1]] },
    // 26
    { hint: "Suppose C8 is a white cell.\nNow the white area at C7 can not become a square. So C8 is a shaded cell.",
      set: [[58,1]] },
    // 27
    { hint: "Suppose F1 is a shaded cell.\nThen E1 is a white cell, since no 2×2 block may be all shaded.\nNow the white area at D1 is closed, but it is not a square. So F1 is a white cell.",
      set: [[5,2]] },
    // 28
    { hint: "Suppose G1 is a white cell.\nNow the white area at F1 can not become a square. So G1 is a shaded cell.",
      set: [[6,1]] },
    // 29
    { hint: "Suppose E1 is a white cell.\nNow the white area at D1 is closed, but it is not a square. So E1 is a shaded cell.",
      set: [[4,1]] },
    // 30
    { hint: "Suppose H1 is a white cell.\nNow A1 and G1 can no longer connect. So H1 is a shaded cell.",
      set: [[7,1]] },
    // 31
    { hint: "Suppose H2 is a white cell.\nNow A1 and G1 can no longer connect. So H2 is a shaded cell.",
      set: [[15,1]] },
    // 32
    { hint: "Suppose H3 is a white cell.\nNow A1 and G1 can no longer connect. So H3 is a shaded cell.",
      set: [[23,1]] },
    // 33
    { hint: "No 2×2 block may be all shaded.",
      set: [[30,2]] },
    // 34
    { hint: "Suppose F4 is a white cell.\nNow the white area at F3 can not become a square. So F4 is a shaded cell.",
      set: [[29,1]] },
    // 35
    { hint: "No 2×2 block may be all shaded.",
      set: [[37,2]] },
    // 36
    { hint: "Suppose G5 is a white cell.\nNow the white area at G4 can not become a square. So G5 is a shaded cell.",
      set: [[38,1]] },
    // 37
    { hint: "Suppose H5 is a white cell.\nNow A1 and G1 can no longer connect. So H5 is a shaded cell.",
      set: [[39,1]] },
    // 38
    { hint: "Suppose E6 is a white cell.\nNow A1 and G1 can no longer connect. So E6 is a shaded cell.",
      set: [[44,1]] },
    // 39
    { hint: "No 2×2 block may be all shaded.",
      set: [[52,2]] },
    // 40
    { hint: "Suppose G6 is a white cell.\nNow A1 and G1 can no longer connect. So G6 is a shaded cell.",
      set: [[46,1]] },
    // 41
    { hint: "Suppose F6 is a white cell.\nNow the white area at F5 is closed, but it is not a square. So F6 is a shaded cell.",
      set: [[45,1]] },
    // 42
    { hint: "No 2×2 block may be all shaded.",
      set: [[54,2]] },
    // 43
    { hint: "Suppose H7 is a white cell.\nNow the white area at H6 can not become a square. So H7 is a shaded cell.",
      set: [[55,1]] },
    // 44
    { hint: "Suppose F8 is a white cell.\nNow A1 and H7 can no longer connect. So F8 is a shaded cell.",
      set: [[61,1]] },
    // 45
    { hint: "Suppose E8 is a white cell.\nNow the white area at E7 is closed, but it is not a square. So E8 is a shaded cell.",
      set: [[60,1]] },
    // 46
    { hint: "Suppose G8 is a white cell.\nNow A1 and H7 can no longer connect. So G8 is a shaded cell.",
      set: [[62,1]] },
    // 47
    { hint: "Suppose H8 is a white cell.\nNow A1 and H7 can no longer connect. So H8 is a shaded cell.",
      set: [[63,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
