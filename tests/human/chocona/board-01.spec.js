// Chocona, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('chocona', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiY2hvY29uYSIsImQiOnsiciI6NCwiYyI6NCwiZyI6IjAxMDEwMDAyMDEwMDAwMDIwMTAwMDAwMDAxMDEwMDAwIiwibiI6IjcsMiwtMSJ9fQ',
  steps: [
    // 1
    { hint: "Suppose B2 is a white cell.\nThen C1, C2, B3, C3, D3, C4 and D4 are shaded cells, since the room at C1 needs 7 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a shaded cell.",
      set: [[5,1]] },
    // 2
    { hint: "Suppose C2 is a white cell.\nThen C1, B3, C3, D3, C4 and D4 are shaded cells, since the room at C1 needs 7 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a shaded cell.",
      set: [[6,1]] },
    // 3
    { hint: "Suppose B3 is a white cell.\nThen C1, C3, D3, C4 and D4 are shaded cells, since the room at C1 needs 7 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a shaded cell.",
      set: [[9,1]] },
    // 4
    { hint: "Suppose C3 is a white cell.\nThen C1, D3, C4 and D4 are shaded cells, since the room at C1 needs 7 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a shaded cell.",
      set: [[10,1]] },
    // 5
    { hint: "Suppose D3 is a white cell.\nThen C1, C4 and D4 are shaded cells, since the room at C1 needs 7 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a shaded cell.",
      set: [[11,1]] },
    // 6
    { hint: "Suppose D2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a shaded cell.",
      set: [[7,1]] },
    // 7
    { hint: "Suppose C4 is a white cell.\nThen C1 and D4 are shaded cells, since the room at C1 needs 7 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a shaded cell.",
      set: [[14,1]] },
    // 8
    { hint: "Suppose B4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a shaded cell.",
      set: [[13,1]] },
    // 9
    { hint: "Suppose C1 is a shaded cell.\nThen D4 is a white cell, since the room at C1 already has its 7 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 10
    { hint: "This room needs 7 shaded cells.",
      set: [[15,1]] },
    // 11
    { hint: "Suppose D1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a white cell.",
      set: [[3,2]] },
    // 12
    { hint: "Suppose B1 is a shaded cell.\nThen A1, A2, A3 and A4 are white cells, since the room at A1 already has its 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 13
    { hint: "Suppose A2 is a shaded cell.\nThen A1, A3 and A4 are white cells, since the room at A1 already has its 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a white cell.",
      set: [[4,2]] },
    // 14
    { hint: "Suppose A3 is a shaded cell.\nThen A1 and A4 are white cells, since the room at A1 already has its 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a white cell.",
      set: [[8,2]] },
    // 15
    { hint: "Suppose A1 is a white cell.\nThen A4 is a shaded cell, since the room at A1 needs 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a shaded cell.",
      set: [[0,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
