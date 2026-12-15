// Chiyotsui, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('chiyotsui', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiY2hpeW90c3VpIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMDEwMTAwMDAwMzAxMDEwMTAxMDMwMTAxMDEwMTAzMDIwMjA0MDQwNDA1MDUwNDA0MDQiLCJuIjoiMCwyLDEsMiwxLC0xIn19',
  steps: [
    // 1
    { hint: "This room already has its 0 shaded cells.",
      set: [[2,2],[3,2]] },
    // 2
    { hint: "Suppose E2 is a white cell.\nThen E1 and E3 are shaded cells, since the room at E1 needs 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a shaded cell.",
      set: [[9,1]] },
    // 3
    { hint: "Suppose D5 is a shaded cell.\nThen C4, D4, E4, C5 and E5 are white cells, since the room at C4 already has its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a white cell.",
      set: [[23,2]] },
    // 4
    { hint: "Suppose E5 is a shaded cell.\nThen C4, D4, E4 and C5 are white cells, since the room at C4 already has its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a white cell.",
      set: [[24,2]] },
    // 5
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[8,1]] },
    // 6
    { hint: "Suppose A1 is a shaded cell.\nThen B1, A2, B2, C2, A3, B3, C3 and D3 are white cells, since the room at A1 already has its 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 7
    { hint: "Suppose B1 is a shaded cell.\nThen A2, B2, C2, A3, B3, C3 and D3 are white cells, since the room at A1 already has its 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 8
    { hint: "Suppose A2 is a shaded cell.\nThen B2, C2, A3, B3, C3 and D3 are white cells, since the room at A1 already has its 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a white cell.",
      set: [[5,2]] },
    // 9
    { hint: "Suppose B2 is a shaded cell.\nThen C2, A3, B3, C3 and D3 are white cells, since the room at A1 already has its 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a white cell.",
      set: [[6,2]] },
    // 10
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[13,1]] },
    // 11
    { hint: "This room already has its 2 shaded cells.",
      set: [[7,2],[10,2],[11,2],[12,2]] },
    // 12
    { hint: "Suppose D4 is a shaded cell.\nThen C4, E4 and C5 are white cells, since the room at C4 already has its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a white cell.",
      set: [[18,2]] },
    // 13
    { hint: "Suppose E1 is a shaded cell.\nThen E3 is a white cell, since the room at E1 already has its 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a white cell.",
      set: [[4,2]] },
    // 14
    { hint: "This room needs 2 shaded cells.",
      set: [[14,1]] },
    // 15
    { hint: "Suppose E4 is a shaded cell.\nThen C4 and C5 are white cells, since the room at C4 already has its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a white cell.",
      set: [[19,2]] },
    // 16
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[16,1]] },
    // 17
    { hint: "This room already has its 1 shaded cells.",
      set: [[15,2]] },
    // 18
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[17,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
