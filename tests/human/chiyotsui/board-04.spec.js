// Chiyotsui, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('chiyotsui', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiY2hpeW90c3VpIiwiZCI6eyJyIjo3LCJjIjo3LCJnIjoiMGIwYjBiMDYwNzA3MDAwYjA2MDYwNjA3MDcwMDBiMDYwNjA2MDkwNzAwMDgwODA4MDEwOTA1MDMwMjA4MDgwYTA1MDUwNTAyMDIwNDA0MDQwNTA1MDIwMjAyMDQwNDA0MDUiLCJuIjoiMSwtMSwwLDEsMywtMSwzLDMsMSwwLDAsMSJ9fQ',
  steps: [
    // 1
    { hint: "This room already has its 0 shaded cells.",
      set: [[28,2],[35,2],[36,2],[42,2],[43,2],[44,2]] },
    // 2
    { hint: "This room needs 1 shaded cells.",
      set: [[27,1]] },
    // 3
    { hint: "This room already has its 0 shaded cells.",
      set: [[18,2],[25,2]] },
    // 4
    { hint: "This room already has its 0 shaded cells.",
      set: [[31,2]] },
    // 5
    { hint: "Suppose A1 is a shaded cell.\nThen B1, C1, A2 and A3 are white cells, since the room at A1 already has its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 6
    { hint: "Suppose B5 is a shaded cell.\nThen A4, B4, C4 and C5 are white cells, since the room at A4 already has its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a white cell.",
      set: [[29,2]] },
    // 7
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[3,1]] },
    // 8
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[4,1]] },
    // 9
    { hint: "Suppose C1 is a shaded cell.\nThen B1, A2 and A3 are white cells, since the room at A1 already has its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 10
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[9,1]] },
    // 11
    { hint: "Suppose B3 is a shaded cell.\nThen B2, D2, C3 and D3 are white cells, since the room at D1 already has its 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a white cell.",
      set: [[15,2]] },
    // 12
    { hint: "Suppose D3 is a shaded cell.\nThen B2, D2 and C3 are white cells, since the room at D1 already has its 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a white cell.",
      set: [[17,2]] },
    // 13
    { hint: "Suppose B4 is a shaded cell.\nThen A4, C4 and C5 are white cells, since the room at A4 already has its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a white cell.",
      set: [[22,2]] },
    // 14
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[10,1]] },
    // 15
    { hint: "This room already has its 3 shaded cells.",
      set: [[8,2],[16,2]] },
    // 16
    { hint: "Suppose B1 is a shaded cell.\nThen A2 and A3 are white cells, since the room at A1 already has its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 17
    { hint: "Suppose A2 is a shaded cell.\nThen A3 is a white cell, since the room at A1 already has its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a white cell.",
      set: [[7,2]] },
    // 18
    { hint: "This room needs 1 shaded cells.",
      set: [[14,1]] },
    // 19
    { hint: "Suppose A4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a shaded cell.",
      set: [[21,1]] },
    // 20
    { hint: "This room already has its 1 shaded cells.",
      set: [[23,2],[30,2]] },
    // 21
    { hint: "Suppose D4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a white cell.",
      set: [[24,2]] },
    // 22
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[11,1]] },
    // 23
    { hint: "Suppose F3 is a shaded cell.\nThen F1 and F2 are white cells, since the room at E1 already has its 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F3 must be a white cell.",
      set: [[19,2]] },
    // 24
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[12,1]] },
    // 25
    { hint: "This room already has its 3 shaded cells.",
      set: [[5,2]] },
    // 26
    { hint: "Suppose G1 is a shaded cell.\nThen G2 and G3 are white cells, since the room at G1 already has its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G1 must be a white cell.",
      set: [[6,2]] },
    // 27
    { hint: "Suppose G2 is a shaded cell.\nThen G3 is a white cell, since the room at G1 already has its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G2 must be a white cell.",
      set: [[13,2]] },
    // 28
    { hint: "This room needs 1 shaded cells.",
      set: [[20,1]] },
    // 29
    { hint: "Suppose F4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F4 must be a white cell.",
      set: [[26,2]] },
    // 30
    { hint: "Suppose G5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G5 must be a white cell.",
      set: [[34,2]] },
    // 31
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[38,1]] },
    // 32
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[39,1]] },
    // 33
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[40,1]] },
    // 34
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[41,1]] },
    // 35
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[45,1]] },
    // 36
    { hint: "This room already has its 3 shaded cells.",
      set: [[37,2],[46,2],[47,2]] },
    // 37
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[48,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
