// Chiyotsui, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('chiyotsui', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiY2hpeW90c3VpIiwiZCI6eyJyIjo4LCJjIjo4LCJnIjoiMGUwZTA1MDQwNDA0MDQwNDBlMGUwNTA1MDQwNDA0MDcwOTAyMDIwYjA0MDQwNDA3MDkwZDBiMGIwYjA0MGEwYTA5MGQwZjBmMGIwNDBhMGEwYzBjMGYwZjAwMDAwMDBhMDMwMzBmMGYwODAwMDgwYTAxMDMwNjA2MDgwODA4MGEiLCJuIjoiMiwtMSwwLC0xLDIsMCwtMSwwLC0xLDIsMCwzLDEsLTEsMiw0In19',
  steps: [
    // 1
    { hint: "This room already has its 0 shaded cells.",
      set: [[17,2],[18,2]] },
    // 2
    { hint: "This room already has its 0 shaded cells.",
      set: [[2,2],[10,2],[11,2]] },
    // 3
    { hint: "This room already has its 0 shaded cells.",
      set: [[15,2],[23,2]] },
    // 4
    { hint: "This room already has its 0 shaded cells.",
      set: [[30,2],[31,2],[38,2],[39,2],[47,2],[55,2],[63,2]] },
    // 5
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[0,1]] },
    // 6
    { hint: "Suppose B1 is a shaded cell.\nThen A2 and B2 are white cells, since the room at A1 already has its 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 7
    { hint: "Suppose A2 is a white cell.\nThen B2 is a shaded cell, since the room at A1 needs 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a shaded cell.",
      set: [[8,1]] },
    // 8
    { hint: "This room already has its 2 shaded cells.",
      set: [[9,2]] },
    // 9
    { hint: "Suppose A3 is a white cell.\nThen A4 and A5 are shaded cells, since the room at A3 needs 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a shaded cell.",
      set: [[16,1]] },
    // 10
    { hint: "Suppose A4 is a white cell.\nThen A5 is a shaded cell, since the room at A3 needs 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a shaded cell.",
      set: [[24,1]] },
    // 11
    { hint: "This room already has its 2 shaded cells.",
      set: [[32,2]] },
    // 12
    { hint: "Suppose B4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a white cell.",
      set: [[25,2]] },
    // 13
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[19,1]] },
    // 14
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[26,1]] },
    // 15
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[27,1]] },
    // 16
    { hint: "This room already has its 3 shaded cells.",
      set: [[28,2],[36,2]] },
    // 17
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[29,1]] },
    // 18
    { hint: "Suppose D1 is a shaded cell.\nThen E1, F1, G1, H1, E2, F2, G2, E3, F3, G3 and F5 are white cells, since the room at D1 already has its 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a white cell.",
      set: [[3,2]] },
    // 19
    { hint: "Suppose E1 is a shaded cell.\nThen F1, G1, H1, E2, F2, G2, E3, F3, G3 and F5 are white cells, since the room at D1 already has its 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a white cell.",
      set: [[4,2]] },
    // 20
    { hint: "Suppose F1 is a shaded cell.\nThen G1, H1, E2, F2, G2, E3, F3, G3 and F5 are white cells, since the room at D1 already has its 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a white cell.",
      set: [[5,2]] },
    // 21
    { hint: "Suppose G1 is a shaded cell.\nThen H1, E2, F2, G2, E3, F3, G3 and F5 are white cells, since the room at D1 already has its 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G1 must be a white cell.",
      set: [[6,2]] },
    // 22
    { hint: "Suppose H1 is a shaded cell.\nThen E2, F2, G2, E3, F3, G3 and F5 are white cells, since the room at D1 already has its 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H1 must be a white cell.",
      set: [[7,2]] },
    // 23
    { hint: "Suppose E2 is a shaded cell.\nThen F2, G2, E3, F3, G3 and F5 are white cells, since the room at D1 already has its 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a white cell.",
      set: [[12,2]] },
    // 24
    { hint: "Suppose F2 is a shaded cell.\nThen G2, E3, F3, G3 and F5 are white cells, since the room at D1 already has its 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F2 must be a white cell.",
      set: [[13,2]] },
    // 25
    { hint: "Suppose G2 is a shaded cell.\nThen E3, F3, G3 and F5 are white cells, since the room at D1 already has its 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G2 must be a white cell.",
      set: [[14,2]] },
    // 26
    { hint: "Suppose E3 is a shaded cell.\nThen F3, G3 and F5 are white cells, since the room at D1 already has its 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a white cell.",
      set: [[20,2]] },
    // 27
    { hint: "Suppose F3 is a shaded cell.\nThen G3 and F5 are white cells, since the room at D1 already has its 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F3 must be a white cell.",
      set: [[21,2]] },
    // 28
    { hint: "Suppose G3 is a shaded cell.\nThen F5 is a white cell, since the room at D1 already has its 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G3 must be a white cell.",
      set: [[22,2]] },
    // 29
    { hint: "This room needs 2 shaded cells.",
      set: [[37,1]] },
    // 30
    { hint: "Suppose F6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F6 must be a shaded cell.",
      set: [[45,1]] },
    // 31
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[34,1]] },
    // 32
    { hint: "Suppose B5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a white cell.",
      set: [[33,2]] },
    // 33
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[35,1]] },
    // 34
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[40,1]] },
    // 35
    { hint: "This room already has its 1 shaded cells.",
      set: [[41,2]] },
    // 36
    { hint: "Suppose A7 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A7 must be a shaded cell.",
      set: [[48,1]] },
    // 37
    { hint: "Suppose A8 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A8 must be a white cell.",
      set: [[56,2]] },
    // 38
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[43,1]] },
    // 39
    { hint: "Suppose E6 is a shaded cell.\nThen G6 and F7 are white cells, since the room at E6 already has its 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be a white cell.",
      set: [[44,2]] },
    // 40
    { hint: "Suppose C6 is a shaded cell.\nThen C7 and D7 are white cells, since the room at C5 already has its 4 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C6 must be a white cell.",
      set: [[42,2]] },
    // 41
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[50,1]] },
    // 42
    { hint: "This room already has its 4 shaded cells.",
      set: [[51,2]] },
    // 43
    { hint: "Suppose B7 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B7 must be a white cell.",
      set: [[49,2]] },
    // 44
    { hint: "Suppose C8 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C8 must be a shaded cell.",
      set: [[58,1]] },
    // 45
    { hint: "Suppose B8 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B8 must be a white cell.",
      set: [[57,2]] },
    // 46
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[53,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
