// Circles and Squares, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('circles-and-squares', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiY2lyY2xlcy1hbmQtc3F1YXJlcyIsImQiOnsiciI6NywiYyI6NywiZyI6IjIxMDExMDAwMDAwMTAwMDAwMTAyMDAwMjEwMjIyMDIwMDAwMDIyMDEwMDAxMDAwMDAifX0',
  steps: [
    // 1
    { hint: "No 2×2 block may be all shaded.",
      set: [[10,2]] },
    // 2
    { hint: "White areas are squares. Three white cells in a 2×2 block need the fourth.",
      set: [[20,2]] },
    // 3
    { hint: "White areas are squares. Three white cells in a 2×2 block need the fourth.",
      set: [[29,2]] },
    // 4
    { hint: "White areas are squares. Three white cells in a 2×2 block need the fourth.",
      set: [[22,2]] },
    // 5
    { hint: "White areas are squares. Three white cells in a 2×2 block need the fourth.",
      set: [[21,2]] },
    // 6
    { hint: "White areas are squares. Three white cells in a 2×2 block need the fourth.",
      set: [[35,2]] },
    // 7
    { hint: "Suppose A7 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A7 must be a shaded cell.",
      set: [[42,1]] },
    // 8
    { hint: "Suppose C7 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C7 must be a shaded cell.",
      set: [[44,1]] },
    // 9
    { hint: "Suppose D7 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D7 must be a shaded cell.",
      set: [[45,1]] },
    // 10
    { hint: "Suppose E3 is a shaded cell.\nThen E4 is a white cell, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a white cell.",
      set: [[18,2]] },
    // 11
    { hint: "White areas are squares. Three white cells in a 2×2 block need the fourth.",
      set: [[25,2]] },
    // 12
    { hint: "Suppose C1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a shaded cell.",
      set: [[2,1]] },
    // 13
    { hint: "Suppose F2 is a white cell.\nThen G2 is a white cell, since white areas are squares. Three white cells in a 2×2 block need the fourth.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F2 must be a shaded cell.",
      set: [[12,1]] },
    // 14
    { hint: "No 2×2 block may be all shaded.",
      set: [[5,2]] },
    // 15
    { hint: "Suppose G2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G2 must be a shaded cell.",
      set: [[13,1]] },
    // 16
    { hint: "Suppose G1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G1 must be a shaded cell.",
      set: [[6,1]] },
    // 17
    { hint: "Suppose D5 is a white cell.\nThen D6 is a white cell, since white areas are squares. Three white cells in a 2×2 block need the fourth.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a shaded cell.",
      set: [[31,1]] },
    // 18
    { hint: "Suppose D6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D6 must be a shaded cell.",
      set: [[38,1]] },
    // 19
    { hint: "No 2×2 block may be all shaded.",
      set: [[32,2]] },
    // 20
    { hint: "No 2×2 block may be all shaded.",
      set: [[46,2]] },
    // 21
    { hint: "White areas are squares. Three white cells in a 2×2 block need the fourth.",
      set: [[33,2]] },
    // 22
    { hint: "White areas are squares. Three white cells in a 2×2 block need the fourth.",
      set: [[34,2]] },
    // 23
    { hint: "Suppose F6 is a white cell.\nThen G6 is a white cell, since white areas are squares. Three white cells in a 2×2 block need the fourth.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F6 must be a shaded cell.",
      set: [[40,1]] },
    // 24
    { hint: "Suppose G6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G6 must be a shaded cell.",
      set: [[41,1]] },
    // 25
    { hint: "Suppose G7 is a shaded cell.\nThen F7 is a white cell, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G7 must be a white cell.",
      set: [[48,2]] },
    // 26
    { hint: "Suppose F7 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F7 must be a shaded cell.",
      set: [[47,1]] },
    // 27
    { hint: "Suppose A3 is a white cell.\nThen B3 and C3 are white cells, since white areas are squares. Three white cells in a 2×2 block need the fourth.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a shaded cell.",
      set: [[14,1]] },
    // 28
    { hint: "Suppose B3 is a white cell.\nThen C3 is a white cell, since white areas are squares. Three white cells in a 2×2 block need the fourth.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a shaded cell.",
      set: [[15,1]] },
    // 29
    { hint: "Suppose C3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a shaded cell.",
      set: [[16,1]] },
    // 30
    { hint: "Suppose B2 is a shaded cell.\nThen C2 and A2 are white cells, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a white cell.",
      set: [[8,2]] },
    // 31
    { hint: "Suppose A2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a shaded cell.",
      set: [[7,1]] },
    // 32
    { hint: "Suppose C2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a shaded cell.",
      set: [[9,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
