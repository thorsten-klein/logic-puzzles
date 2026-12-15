// Chiyotsui, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('chiyotsui', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiY2hpeW90c3VpIiwiZCI6eyJyIjo0LCJjIjo0LCJnIjoiMDMwMzAyMDIwMzAzMDIwMjAzMDAwMDAyMDEwMDAwMDAiLCJuIjoiMywtMSwtMSwyIn19',
  steps: [
    // 1
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[1,1]] },
    // 2
    { hint: "Suppose A2 is a shaded cell.\nThen A1, B2 and A3 are white cells, since the room at A1 already has its 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a white cell.",
      set: [[4,2]] },
    // 3
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[5,1]] },
    // 4
    { hint: "This room already has its 2 shaded cells.",
      set: [[0,2],[8,2]] },
    // 5
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[9,1]] },
    // 6
    { hint: "Suppose C1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 7
    { hint: "Suppose C2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a white cell.",
      set: [[6,2]] },
    // 8
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[11,1]] },
    // 9
    { hint: "Suppose C3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a white cell.",
      set: [[10,2]] },
    // 10
    { hint: "Suppose B4 is a white cell.\nThen C4 and D4 are shaded cells, since the room at B3 needs 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a shaded cell.",
      set: [[13,1]] },
    // 11
    { hint: "Suppose A4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a white cell.",
      set: [[12,2]] },
    // 12
    { hint: "Suppose C4 is a shaded cell.\nThen D4 is a white cell, since the room at B3 already has its 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a white cell.",
      set: [[14,2]] },
    // 13
    { hint: "This room needs 3 shaded cells.",
      set: [[15,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
