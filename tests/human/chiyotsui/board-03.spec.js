// Chiyotsui, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('chiyotsui', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiY2hpeW90c3VpIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMDgwNDA0MDQwMDAwMDcwNzA0MDQwMDAwMDEwMzA0MDQwNDAwMDEwMTA0MDQwNDA1MDEwMTA2MDQwNTA1MDIwMjAyMDIwNTA1IiwibiI6IjMsMCwwLDEsMiwzLDEsMCwtMSJ9fQ',
  steps: [
    // 1
    { hint: "This room already has its 0 shaded cells.",
      set: [[12,2],[18,2],[19,2],[24,2],[25,2]] },
    // 2
    { hint: "This room already has its 0 shaded cells.",
      set: [[30,2],[31,2],[32,2],[33,2]] },
    // 3
    { hint: "This room needs 1 shaded cells.",
      set: [[13,1]] },
    // 4
    { hint: "This room needs 1 shaded cells.",
      set: [[26,1]] },
    // 5
    { hint: "This room already has its 0 shaded cells.",
      set: [[6,2],[7,2]] },
    // 6
    { hint: "Suppose C3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a shaded cell.",
      set: [[14,1]] },
    // 7
    { hint: "Suppose B1 is a shaded cell.\nThen C1, D1, C2, D2, D3, E3, C4, D4, E4 and D5 are white cells, since the room at B1 already has its 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 8
    { hint: "Suppose A1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 9
    { hint: "Suppose C1 is a shaded cell.\nThen D1, C2, D2, D3, E3, C4, D4, E4 and D5 are white cells, since the room at B1 already has its 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 10
    { hint: "Suppose D1 is a shaded cell.\nThen C2, D2, D3, E3, C4, D4, E4 and D5 are white cells, since the room at B1 already has its 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a white cell.",
      set: [[3,2]] },
    // 11
    { hint: "Suppose C2 is a shaded cell.\nThen D2, D3, E3, C4, D4, E4 and D5 are white cells, since the room at B1 already has its 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a white cell.",
      set: [[8,2]] },
    // 12
    { hint: "Suppose D2 is a shaded cell.\nThen D3, E3, C4, D4, E4 and D5 are white cells, since the room at B1 already has its 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a white cell.",
      set: [[9,2]] },
    // 13
    { hint: "Suppose D3 is a shaded cell.\nThen E3, C4, D4, E4 and D5 are white cells, since the room at B1 already has its 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a white cell.",
      set: [[15,2]] },
    // 14
    { hint: "Suppose E3 is a shaded cell.\nThen C4, D4, E4 and D5 are white cells, since the room at B1 already has its 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a white cell.",
      set: [[16,2]] },
    // 15
    { hint: "Suppose C4 is a shaded cell.\nThen D4, E4 and D5 are white cells, since the room at B1 already has its 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a white cell.",
      set: [[20,2]] },
    // 16
    { hint: "Suppose D5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a shaded cell.",
      set: [[27,1]] },
    // 17
    { hint: "This room already has its 2 shaded cells.",
      set: [[21,2],[22,2]] },
    // 18
    { hint: "Suppose E5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a white cell.",
      set: [[28,2]] },
    // 19
    { hint: "Suppose F4 is a white cell.\nThen F5, E6 and F6 are shaded cells, since the room at F4 needs 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F4 must be a shaded cell.",
      set: [[23,1]] },
    // 20
    { hint: "Suppose F5 is a white cell.\nThen E6 and F6 are shaded cells, since the room at F4 needs 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F5 must be a shaded cell.",
      set: [[29,1]] },
    // 21
    { hint: "Suppose E6 is a shaded cell.\nThen F6 is a white cell, since the room at F4 already has its 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be a white cell.",
      set: [[34,2]] },
    // 22
    { hint: "This room needs 3 shaded cells.",
      set: [[35,1]] },
    // 23
    { hint: "Suppose F3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F3 must be a shaded cell.",
      set: [[17,1]] },
    // 24
    { hint: "Suppose F2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F2 must be a shaded cell.",
      set: [[11,1]] },
    // 25
    { hint: "Suppose E1 is a shaded cell.\nThen F1 and E2 are white cells, since the room at E1 already has its 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a white cell.",
      set: [[4,2]] },
    // 26
    { hint: "Suppose F1 is a white cell.\nThen E2 is a shaded cell, since the room at E1 needs 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a shaded cell.",
      set: [[5,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
