// Circles and Squares, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('circles-and-squares', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoiY2lyY2xlcy1hbmQtc3F1YXJlcyIsImQiOnsiciI6OSwiYyI6OSwiZyI6IjEwMDEwMTEwMTEyMDAyMDIwMDAyMjAxMDIyMDEwMDIwMDAwMDIwMDAwMTAwMDAwMTAyMDAwMDAwMDAwMDIwMDAwMjAyMjIwMTIyMjAwMDAwMSJ9fQ',
  steps: [
    // 1
    { hint: "White areas are squares. Three white cells in a 2×2 block need the fourth.",
      set: [[11,2]] },
    // 2
    { hint: "White areas are squares. Three white cells in a 2×2 block need the fourth.",
      set: [[16,2]] },
    // 3
    { hint: "White areas are squares. Three white cells in a 2×2 block need the fourth.",
      set: [[59,2]] },
    // 4
    { hint: "White areas are squares. Three white cells in a 2×2 block need the fourth.",
      set: [[58,2]] },
    // 5
    { hint: "White areas are squares. Three white cells in a 2×2 block need the fourth.",
      set: [[50,2]] },
    // 6
    { hint: "White areas are squares. Three white cells in a 2×2 block need the fourth.",
      set: [[51,2]] },
    // 7
    { hint: "White areas are squares. Three white cells in a 2×2 block need the fourth.",
      set: [[64,2]] },
    // 8
    { hint: "White areas are squares. Three white cells in a 2×2 block need the fourth.",
      set: [[63,2]] },
    // 9
    { hint: "Suppose H1 is a white cell.\nNow the white area at H1 can not become a square. So H1 is a shaded cell.",
      set: [[7,1]] },
    // 10
    { hint: "Suppose D2 is a white cell.\nNow the white area at B2 can not become a square. So D2 is a shaded cell.",
      set: [[12,1]] },
    // 11
    { hint: "Suppose F2 is a white cell.\nNow the white area at E2 can not become a square. So F2 is a shaded cell.",
      set: [[14,1]] },
    // 12
    { hint: "Suppose E1 is a white cell.\nNow the white area at E1 is closed, but it is not a square. So E1 is a shaded cell.",
      set: [[4,1]] },
    // 13
    { hint: "Suppose A3 is a white cell.\nNow the white area at B2 can not become a square. So A3 is a shaded cell.",
      set: [[18,1]] },
    // 14
    { hint: "Suppose D3 is a white cell.\nNow the white area at B2 can not become a square. So D3 is a shaded cell.",
      set: [[21,1]] },
    // 15
    { hint: "Suppose F3 is a white cell.\nNow the white area at G2 can not become a square. So F3 is a shaded cell.",
      set: [[23,1]] },
    // 16
    { hint: "Suppose C4 is a white cell.\nNow the white area at B2 can not become a square. So C4 is a shaded cell.",
      set: [[29,1]] },
    // 17
    { hint: "Suppose B4 is a white cell.\nNow the white area at B2 can not become a square. So B4 is a shaded cell.",
      set: [[28,1]] },
    // 18
    { hint: "Suppose E5 is a white cell.\nNow the white area at E5 can not become a square. So E5 is a shaded cell.",
      set: [[40,1]] },
    // 19
    { hint: "Suppose G5 is a white cell.\nNow the white area at G5 can not become a square. So G5 is a shaded cell.",
      set: [[42,1]] },
    // 20
    { hint: "Suppose D8 is a white cell.\nNow the white area at E6 can not become a square. So D8 is a shaded cell.",
      set: [[66,1]] },
    // 21
    { hint: "Suppose D6 is a white cell.\nNow the white area at D6 can not become a square. So D6 is a shaded cell.",
      set: [[48,1]] },
    // 22
    { hint: "Suppose D7 is a white cell.\nNow the white area at E6 can not become a square. So D7 is a shaded cell.",
      set: [[57,1]] },
    // 23
    { hint: "No 2×2 block may be all shaded.",
      set: [[56,2]] },
    // 24
    { hint: "White areas are squares. Three white cells in a 2×2 block need the fourth.",
      set: [[55,2]] },
    // 25
    { hint: "White areas are squares. Three white cells in a 2×2 block need the fourth.",
      set: [[54,2]] },
    // 26
    { hint: "Suppose A6 is a white cell.\nNow the white area at A5 can not become a square. So A6 is a shaded cell.",
      set: [[45,1]] },
    // 27
    { hint: "Suppose B6 is a white cell.\nNow the white area at B6 can not become a square. So B6 is a shaded cell.",
      set: [[46,1]] },
    // 28
    { hint: "Suppose D9 is a white cell.\nNow the white area at A7 can not become a square. So D9 is a shaded cell.",
      set: [[75,1]] },
    // 29
    { hint: "Suppose B1 is a white cell.\nThen C1 is a white cell, since white areas are squares. Three white cells in a 2×2 block need the fourth.\nNow the white area at B1 is closed, but it is not a square. So B1 is a shaded cell.",
      set: [[1,1]] },
    // 30
    { hint: "Suppose C1 is a white cell.\nNow the white area at C1 can not become a square. So C1 is a shaded cell.",
      set: [[2,1]] },
    // 31
    { hint: "Suppose C5 is a shaded cell.\nThen B5 is a white cell, since no 2×2 block may be all shaded.\nNow the white area at A5 is closed, but it is not a square. So C5 is a white cell.",
      set: [[38,2]] },
    // 32
    { hint: "Suppose D5 is a white cell.\nNow the white area at D4 can not become a square. So D5 is a shaded cell.",
      set: [[39,1]] },
    // 33
    { hint: "Suppose B5 is a white cell.\nNow the white area at A5 is closed, but it is not a square. So B5 is a shaded cell.",
      set: [[37,1]] },
    // 34
    { hint: "Suppose F4 is a shaded cell.\nThen E4 is a white cell, since no 2×2 block may be all shaded.\nNow the white area at D4 is closed, but it is not a square. So F4 is a white cell.",
      set: [[32,2]] },
    // 35
    { hint: "Suppose G4 is a white cell.\nNow the white area at G2 can not become a square. So G4 is a shaded cell.",
      set: [[33,1]] },
    // 36
    { hint: "Suppose E4 is a white cell.\nNow the white area at D4 is closed, but it is not a square. So E4 is a shaded cell.",
      set: [[31,1]] },
    // 37
    { hint: "Suppose H4 is a white cell.\nNow the white area at G2 can not become a square. So H4 is a shaded cell.",
      set: [[34,1]] },
    // 38
    { hint: "No 2×2 block may be all shaded.",
      set: [[43,2]] },
    // 39
    { hint: "Suppose H6 is a white cell.\nNow the white area at H5 can not become a square. So H6 is a shaded cell.",
      set: [[52,1]] },
    // 40
    { hint: "Suppose H7 is a white cell.\nNow the white area at E6 can not become a square. So H7 is a shaded cell.",
      set: [[61,1]] },
    // 41
    { hint: "Suppose H8 is a white cell.\nNow the white area at E6 can not become a square. So H8 is a shaded cell.",
      set: [[70,1]] },
    // 42
    { hint: "No 2×2 block may be all shaded.",
      set: [[62,2]] },
    // 43
    { hint: "No 2×2 block may be all shaded.",
      set: [[79,2]] },
    // 44
    { hint: "Suppose I4 is a white cell.\nNow A1 and H6 can no longer connect. So I4 is a shaded cell.",
      set: [[35,1]] },
    // 45
    { hint: "Suppose I5 is a white cell.\nNow A1 and H6 can no longer connect. So I5 is a shaded cell.",
      set: [[44,1]] },
    // 46
    { hint: "Suppose I6 is a white cell.\nNow the white area at I6 is closed, but it is not a square. So I6 is a shaded cell.",
      set: [[53,1]] },
    // 47
    { hint: "Suppose G9 is a white cell.\nNow the white area at E6 can not become a square. So G9 is a shaded cell.",
      set: [[78,1]] },
    // 48
    { hint: "Suppose E9 is a white cell.\nNow the white area at E6 can not become a square. So E9 is a shaded cell.",
      set: [[76,1]] },
    // 49
    { hint: "Suppose F9 is a white cell.\nNow the white area at E6 can not become a square. So F9 is a shaded cell.",
      set: [[77,1]] },
    // 50
    { hint: "Suppose I2 is a white cell.\nThen I3 is a white cell, since white areas are squares. Three white cells in a 2×2 block need the fourth.\nNow the white area at G2 is closed, but it is not a square. So I2 is a shaded cell.",
      set: [[17,1]] },
    // 51
    { hint: "Suppose I3 is a white cell.\nNow the white area at G2 can not become a square. So I3 is a shaded cell.",
      set: [[26,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
