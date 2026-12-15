// Chiyotsui, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('chiyotsui', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiY2hpeW90c3VpIiwiZCI6eyJyIjo0LCJjIjo0LCJnIjoiMDMwMzAzMDMwMzAzMDMwMzAyMDIwMzAxMDAwMDAwMDEiLCJuIjoiMiwyLDIsMiJ9fQ',
  steps: [
    // 1
    { hint: "This room needs 2 shaded cells.",
      set: [[11,1],[15,1]] },
    // 2
    { hint: "This room needs 2 shaded cells.",
      set: [[8,1],[9,1]] },
    // 3
    { hint: "Suppose C3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a white cell.",
      set: [[10,2]] },
    // 4
    { hint: "Suppose A4 is a white cell.\nThen B4 and C4 are shaded cells, since the room at A4 needs 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a shaded cell.",
      set: [[12,1]] },
    // 5
    { hint: "Suppose A2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a white cell.",
      set: [[4,2]] },
    // 6
    { hint: "Suppose B2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a white cell.",
      set: [[5,2]] },
    // 7
    { hint: "Suppose B4 is a white cell.\nThen C4 is a shaded cell, since the room at A4 needs 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a shaded cell.",
      set: [[13,1]] },
    // 8
    { hint: "This room already has its 2 shaded cells.",
      set: [[14,2]] },
    // 9
    { hint: "Suppose D2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a shaded cell.",
      set: [[7,1]] },
    // 10
    { hint: "Suppose A1 is a shaded cell.\nThen B1, C1, D1 and C2 are white cells, since the room at A1 already has its 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 11
    { hint: "Suppose B1 is a shaded cell.\nThen C1, D1 and C2 are white cells, since the room at A1 already has its 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 12
    { hint: "Suppose C1 is a shaded cell.\nThen D1 and C2 are white cells, since the room at A1 already has its 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 13
    { hint: "Suppose D1 is a white cell.\nThen C2 is a shaded cell, since the room at A1 needs 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a shaded cell.",
      set: [[3,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
