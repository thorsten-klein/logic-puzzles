// Circles and Squares, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('circles-and-squares', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoiY2lyY2xlcy1hbmQtc3F1YXJlcyIsImQiOnsiciI6OSwiYyI6OSwiZyI6IjAxMTAwMDAxMjAwMDAwMDExMDEwMjAwMTAwMTEwMjAwMDAxMTIwMDAwMDIwMDAwMDAwMDAyMDAyMDExMDAyMjIyMDAwMDAwMDAxMDExMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "No 2×2 block may be all shaded.",
      set: [[6,2]] },
    // 2
    { hint: "No 2×2 block may be all shaded.",
      set: [[25,2]] },
    // 3
    { hint: "White areas are squares. Three white cells in a 2×2 block need the fourth.",
      set: [[53,2]] },
    // 4
    { hint: "White areas are squares. Three white cells in a 2×2 block need the fourth.",
      set: [[54,2]] },
    // 5
    { hint: "Suppose I2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I2 must be a shaded cell.",
      set: [[17,1]] },
    // 6
    { hint: "Suppose A9 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A9 must be a shaded cell.",
      set: [[72,1]] },
    // 7
    { hint: "Suppose C9 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C9 must be a shaded cell.",
      set: [[74,1]] },
    // 8
    { hint: "Suppose B3 is a shaded cell.\nThen B4 is a white cell, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a white cell.",
      set: [[19,2]] },
    // 9
    { hint: "White areas are squares. Three white cells in a 2×2 block need the fourth.",
      set: [[28,2]] },
    // 10
    { hint: "Suppose A2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a shaded cell.",
      set: [[9,1]] },
    // 11
    { hint: "Suppose C2 is a shaded cell.\nThen B2 is a white cell, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a white cell.",
      set: [[11,2]] },
    // 12
    { hint: "White areas are squares. Three white cells in a 2×2 block need the fourth.",
      set: [[10,2]] },
    // 13
    { hint: "Suppose A1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a shaded cell.",
      set: [[0,1]] },
    // 14
    { hint: "Suppose D1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a shaded cell.",
      set: [[3,1]] },
    // 15
    { hint: "Suppose B5 is a white cell.\nThen C5 is a white cell, since white areas are squares. Three white cells in a 2×2 block need the fourth.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a shaded cell.",
      set: [[37,1]] },
    // 16
    { hint: "Suppose C5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be a shaded cell.",
      set: [[38,1]] },
    // 17
    { hint: "Suppose H5 is a shaded cell.\nThen I5 is a white cell, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H5 must be a white cell.",
      set: [[43,2]] },
    // 18
    { hint: "White areas are squares. Three white cells in a 2×2 block need the fourth.",
      set: [[51,2]] },
    // 19
    { hint: "White areas are squares. Three white cells in a 2×2 block need the fourth.",
      set: [[44,2]] },
    // 20
    { hint: "White areas are squares. Three white cells in a 2×2 block need the fourth.",
      set: [[60,2]] },
    // 21
    { hint: "Suppose G4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G4 must be a shaded cell.",
      set: [[33,1]] },
    // 22
    { hint: "Suppose G3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G3 must be a shaded cell.",
      set: [[24,1]] },
    // 23
    { hint: "No 2×2 block may be all shaded.",
      set: [[14,2]] },
    // 24
    { hint: "No 2×2 block may be all shaded.",
      set: [[32,2]] },
    // 25
    { hint: "Suppose F1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a shaded cell.",
      set: [[5,1]] },
    // 26
    { hint: "Suppose E1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a shaded cell.",
      set: [[4,1]] },
    // 27
    { hint: "Suppose E3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a shaded cell.",
      set: [[22,1]] },
    // 28
    { hint: "Suppose D2 is a shaded cell.\nThen E2 is a white cell, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a white cell.",
      set: [[12,2]] },
    // 29
    { hint: "White areas are squares. Three white cells in a 2×2 block need the fourth.",
      set: [[21,2]] },
    // 30
    { hint: "White areas are squares. Three white cells in a 2×2 block need the fourth.",
      set: [[30,2]] },
    // 31
    { hint: "Suppose E2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a shaded cell.",
      set: [[13,1]] },
    // 32
    { hint: "Suppose E4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a shaded cell.",
      set: [[31,1]] },
    // 33
    { hint: "Suppose D5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a shaded cell.",
      set: [[39,1]] },
    // 34
    { hint: "Suppose E5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a shaded cell.",
      set: [[40,1]] },
    // 35
    { hint: "Suppose A6 is a white cell.\nThen B6 is a white cell, since white areas are squares. Three white cells in a 2×2 block need the fourth.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A6 must be a shaded cell.",
      set: [[45,1]] },
    // 36
    { hint: "Suppose B6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B6 must be a shaded cell.",
      set: [[46,1]] },
    // 37
    { hint: "No 2×2 block may be all shaded.",
      set: [[47,2]] },
    // 38
    { hint: "Suppose C7 is a white cell.\nThen C8 is a white cell, since white areas are squares. Three white cells in a 2×2 block need the fourth.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C7 must be a shaded cell.",
      set: [[56,1]] },
    // 39
    { hint: "Suppose C8 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C8 must be a shaded cell.",
      set: [[65,1]] },
    // 40
    { hint: "No 2×2 block may be all shaded.",
      set: [[66,2]] },
    // 41
    { hint: "Suppose E6 is a shaded cell.\nThen D6 is a white cell, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be a white cell.",
      set: [[49,2]] },
    // 42
    { hint: "Suppose F5 is a white cell.\nThen F6 and F7 are white cells, since white areas are squares. Three white cells in a 2×2 block need the fourth.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F5 must be a shaded cell.",
      set: [[41,1]] },
    // 43
    { hint: "Suppose F6 is a white cell.\nThen F7 is a white cell, since white areas are squares. Three white cells in a 2×2 block need the fourth.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F6 must be a shaded cell.",
      set: [[50,1]] },
    // 44
    { hint: "Suppose D6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D6 must be a shaded cell.",
      set: [[48,1]] },
    // 45
    { hint: "Suppose F7 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F7 must be a shaded cell.",
      set: [[59,1]] },
    // 46
    { hint: "Suppose F8 is a shaded cell.\nThen E8 is a white cell, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F8 must be a white cell.",
      set: [[68,2]] },
    // 47
    { hint: "Suppose G8 is a white cell.\nThen H8 and I8 are white cells, since white areas are squares. Three white cells in a 2×2 block need the fourth.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G8 must be a shaded cell.",
      set: [[69,1]] },
    // 48
    { hint: "Suppose F9 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F9 must be a shaded cell.",
      set: [[77,1]] },
    // 49
    { hint: "Suppose E8 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E8 must be a shaded cell.",
      set: [[67,1]] },
    // 50
    { hint: "Suppose G9 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G9 must be a shaded cell.",
      set: [[78,1]] },
    // 51
    { hint: "Suppose H8 is a white cell.\nThen I8 is a white cell, since white areas are squares. Three white cells in a 2×2 block need the fourth.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H8 must be a shaded cell.",
      set: [[70,1]] },
    // 52
    { hint: "No 2×2 block may be all shaded.",
      set: [[79,2]] },
    // 53
    { hint: "Suppose I8 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I8 must be a shaded cell.",
      set: [[71,1]] },
    // 54
    { hint: "Suppose I9 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I9 must be a shaded cell.",
      set: [[80,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
