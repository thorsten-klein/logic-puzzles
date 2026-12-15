// Chiyotsui, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('chiyotsui', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiY2hpeW90c3VpIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMDUwNTA1MDUwNTA1MDYwODA4MDgwNTA1MDYwODAwMDAwMDAwMDIwMjA0MDAwMzAzMDIwNzA0MDMwMzAzMDEwNzAzMDMwMzAzIiwibiI6IjMsMCwxLC0xLDEsMSwtMSwtMSwwIn19',
  steps: [
    // 1
    { hint: "This room already has its 0 shaded cells.",
      set: [[30,2]] },
    // 2
    { hint: "This room already has its 0 shaded cells.",
      set: [[7,2],[8,2],[9,2],[13,2]] },
    // 3
    { hint: "Suppose B1 is a shaded cell.\nThen A1, C1, D1, E1, F1, E2 and F2 are white cells, since the room at A1 already has its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 4
    { hint: "Suppose C1 is a shaded cell.\nThen A1, D1, E1, F1, E2 and F2 are white cells, since the room at A1 already has its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 5
    { hint: "Suppose D1 is a shaded cell.\nThen A1, E1, F1, E2 and F2 are white cells, since the room at A1 already has its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a white cell.",
      set: [[3,2]] },
    // 6
    { hint: "Suppose E1 is a shaded cell.\nThen A1, F1, E2 and F2 are white cells, since the room at A1 already has its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a white cell.",
      set: [[4,2]] },
    // 7
    { hint: "Suppose F1 is a shaded cell.\nThen A1, E2 and F2 are white cells, since the room at A1 already has its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a white cell.",
      set: [[5,2]] },
    // 8
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[0,1]] },
    // 9
    { hint: "This room already has its 1 shaded cells.",
      set: [[10,2],[11,2]] },
    // 10
    { hint: "Suppose A2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a shaded cell.",
      set: [[6,1]] },
    // 11
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[14,1]] },
    // 12
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[16,1]] },
    // 13
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[17,1]] },
    // 14
    { hint: "This room already has its 3 shaded cells.",
      set: [[15,2],[21,2]] },
    // 15
    { hint: "Suppose C4 is a white cell.\nThen C5 is a shaded cell, since the room at C4 needs 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a shaded cell.",
      set: [[20,1]] },
    // 16
    { hint: "This room already has its 1 shaded cells.",
      set: [[26,2]] },
    // 17
    { hint: "Suppose B4 is a shaded cell.\nThen A4 and A5 are white cells, since the room at A4 already has its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a white cell.",
      set: [[19,2]] },
    // 18
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[22,1]] },
    // 19
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[23,1]] },
    // 20
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[24,1]] },
    // 21
    { hint: "This room already has its 1 shaded cells.",
      set: [[18,2]] },
    // 22
    { hint: "Suppose A3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a white cell.",
      set: [[12,2]] },
    // 23
    { hint: "Suppose B5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a shaded cell.",
      set: [[25,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
