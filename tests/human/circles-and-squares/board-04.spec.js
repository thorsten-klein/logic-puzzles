// Circles and Squares, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('circles-and-squares', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiY2lyY2xlcy1hbmQtc3F1YXJlcyIsImQiOnsiciI6OCwiYyI6OCwiZyI6IjExMDAxMDAxMDAwMTEyMjAwMDAwMDIwMTIwMDAwMDAwMjIwMDIyMDAwMDIwMjAwMTEwMDAwMTAwMDEyMDAxMTEifX0',
  steps: [
    // 1
    { hint: "No 2×2 block may be all shaded.",
      set: [[3,2]] },
    // 2
    { hint: "No 2×2 block may be all shaded.",
      set: [[54,2]] },
    // 3
    { hint: "White areas are squares. Three white cells in a 2×2 block need the fourth.",
      set: [[22,2]] },
    // 4
    { hint: "White areas are squares. Three white cells in a 2×2 block need the fourth.",
      set: [[25,2]] },
    // 5
    { hint: "White areas are squares. Three white cells in a 2×2 block need the fourth.",
      set: [[45,2]] },
    // 6
    { hint: "Suppose H2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H2 must be a shaded cell.",
      set: [[15,1]] },
    // 7
    { hint: "Suppose E3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a shaded cell.",
      set: [[20,1]] },
    // 8
    { hint: "No 2×2 block may be all shaded.",
      set: [[19,2]] },
    // 9
    { hint: "Suppose B7 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B7 must be a shaded cell.",
      set: [[49,1]] },
    // 10
    { hint: "No 2×2 block may be all shaded.",
      set: [[56,2]] },
    // 11
    { hint: "Suppose C7 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C7 must be a shaded cell.",
      set: [[50,1]] },
    // 12
    { hint: "Suppose D7 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D7 must be a shaded cell.",
      set: [[51,1]] },
    // 13
    { hint: "Suppose E7 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E7 must be a shaded cell.",
      set: [[52,1]] },
    // 14
    { hint: "No 2×2 block may be all shaded.",
      set: [[60,2]] },
    // 15
    { hint: "Suppose D8 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D8 must be a shaded cell.",
      set: [[59,1]] },
    // 16
    { hint: "Suppose G5 is a white cell.\nThen G6 is a white cell, since white areas are squares. Three white cells in a 2×2 block need the fourth.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G5 must be a shaded cell.",
      set: [[38,1]] },
    // 17
    { hint: "Suppose G6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G6 must be a shaded cell.",
      set: [[46,1]] },
    // 18
    { hint: "No 2×2 block may be all shaded.",
      set: [[39,2]] },
    // 19
    { hint: "Suppose H7 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H7 must be a shaded cell.",
      set: [[55,1]] },
    // 20
    { hint: "Suppose B6 is a shaded cell.\nThen A6 is a white cell, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B6 must be a white cell.",
      set: [[41,2]] },
    // 21
    { hint: "White areas are squares. Three white cells in a 2×2 block need the fourth.",
      set: [[40,2]] },
    // 22
    { hint: "White areas are squares. Three white cells in a 2×2 block need the fourth.",
      set: [[34,2]] },
    // 23
    { hint: "White areas are squares. Three white cells in a 2×2 block need the fourth.",
      set: [[26,2]] },
    // 24
    { hint: "Suppose C2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a shaded cell.",
      set: [[10,1]] },
    // 25
    { hint: "Suppose C1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a shaded cell.",
      set: [[2,1]] },
    // 26
    { hint: "No 2×2 block may be all shaded.",
      set: [[9,2]] },
    // 27
    { hint: "Suppose E4 is a white cell.\nThen F4 and G4 are white cells, since white areas are squares. Three white cells in a 2×2 block need the fourth.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a shaded cell.",
      set: [[28,1]] },
    // 28
    { hint: "Suppose F4 is a white cell.\nThen G4 is a white cell, since white areas are squares. Three white cells in a 2×2 block need the fourth.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F4 must be a shaded cell.",
      set: [[29,1]] },
    // 29
    { hint: "Suppose G4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G4 must be a shaded cell.",
      set: [[30,1]] },
    // 30
    { hint: "Suppose H4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H4 must be a shaded cell.",
      set: [[31,1]] },
    // 31
    { hint: "Suppose F1 is a white cell.\nThen G1 is a white cell, since white areas are squares. Three white cells in a 2×2 block need the fourth.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a shaded cell.",
      set: [[5,1]] },
    // 32
    { hint: "Suppose G1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G1 must be a shaded cell.",
      set: [[6,1]] },
    // 33
    { hint: "Suppose A3 is a white cell.\nThen B3, A2, C3, D4, D5 and D6 are white cells, since white areas are squares. Three white cells in a 2×2 block need the fourth.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a shaded cell.",
      set: [[16,1]] },
    // 34
    { hint: "Suppose B3 is a white cell.\nThen C3, D4, D5 and D6 are white cells, since white areas are squares. Three white cells in a 2×2 block need the fourth.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a shaded cell.",
      set: [[17,1]] },
    // 35
    { hint: "Suppose A2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a shaded cell.",
      set: [[8,1]] },
    // 36
    { hint: "Suppose C3 is a white cell.\nThen D4, D5 and D6 are white cells, since white areas are squares. Three white cells in a 2×2 block need the fourth.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a shaded cell.",
      set: [[18,1]] },
    // 37
    { hint: "Suppose D4 is a white cell.\nThen D5 and D6 are white cells, since white areas are squares. Three white cells in a 2×2 block need the fourth.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a shaded cell.",
      set: [[27,1]] },
    // 38
    { hint: "Suppose D5 is a white cell.\nThen D6 is a white cell, since white areas are squares. Three white cells in a 2×2 block need the fourth.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a shaded cell.",
      set: [[35,1]] },
    // 39
    { hint: "Suppose D6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D6 must be a shaded cell.",
      set: [[43,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
