// Chiyotsui, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('chiyotsui', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiY2hpeW90c3VpIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMDQwNDA0MDMwMzAwMDAwMDAzMDIwMDAwMDAwMzAxMDAwMDAwMDEwMTA1MDUwNTAxMDEiLCJuIjoiMCwzLDAsMywyLDIifX0',
  steps: [
    // 1
    { hint: "This room already has its 0 shaded cells.",
      set: [[5,2],[6,2],[7,2],[10,2],[11,2],[12,2],[15,2],[16,2],[17,2]] },
    // 2
    { hint: "This room already has its 0 shaded cells.",
      set: [[9,2]] },
    // 3
    { hint: "Suppose B1 is a white cell.\nThen A1 and C1 are shaded cells, since the room at A1 needs 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a shaded cell.",
      set: [[1,1]] },
    // 4
    { hint: "Suppose A1 is a shaded cell.\nThen C1 is a white cell, since the room at A1 already has its 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 5
    { hint: "This room needs 2 shaded cells.",
      set: [[2,1]] },
    // 6
    { hint: "Suppose B5 is a white cell.\nThen A5 and C5 are shaded cells, since the room at A5 needs 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a shaded cell.",
      set: [[21,1]] },
    // 7
    { hint: "Suppose A5 is a shaded cell.\nThen C5 is a white cell, since the room at A5 already has its 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a white cell.",
      set: [[20,2]] },
    // 8
    { hint: "This room needs 2 shaded cells.",
      set: [[22,1]] },
    // 9
    { hint: "Suppose D5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a shaded cell.",
      set: [[23,1]] },
    // 10
    { hint: "Suppose D1 is a white cell.\nThen E1, D2 and D3 are shaded cells, since the room at D1 needs 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a shaded cell.",
      set: [[3,1]] },
    // 11
    { hint: "Suppose D3 is a white cell.\nThen E1 and D2 are shaded cells, since the room at D1 needs 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a shaded cell.",
      set: [[13,1]] },
    // 12
    { hint: "Suppose D4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a white cell.",
      set: [[18,2]] },
    // 13
    { hint: "Suppose E3 is a white cell.\nThen E4 and E5 are shaded cells, since the room at E3 needs 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a shaded cell.",
      set: [[14,1]] },
    // 14
    { hint: "Suppose E1 is a white cell.\nThen D2 is a shaded cell, since the room at D1 needs 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a shaded cell.",
      set: [[4,1]] },
    // 15
    { hint: "This room already has its 3 shaded cells.",
      set: [[8,2]] },
    // 16
    { hint: "Suppose E4 is a shaded cell.\nThen E5 is a white cell, since the room at E3 already has its 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a white cell.",
      set: [[19,2]] },
    // 17
    { hint: "This room needs 3 shaded cells.",
      set: [[24,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
