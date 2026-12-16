// Chiyotsui, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('chiyotsui', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiY2hpeW90c3VpIiwiZCI6eyJyIjo3LCJjIjo3LCJnIjoiMDUwMzAzMDMwMzAzMDMwNTA1MDMwMzAzMDMwMzA1MDUwNTA1MDMwMzAwMDUwNTA1MGEwMzAzMDAwMTBiMDIwMjAwMDAwMDA0MDYwNzA4MDAwMDAwMDkwNjA3MDcwMDAwMDAiLCJuIjoiMSwwLDAsMSwtMSwxLDAsMCwxLDAsLTEsMSJ9fQ',
  steps: [
    // 1
    { hint: "This room already has its 0 shaded cells.",
      set: [[28,2]] },
    // 2
    { hint: "This room already has its 0 shaded cells.",
      set: [[30,2],[31,2]] },
    // 3
    { hint: "This room already has its 0 shaded cells.",
      set: [[36,2],[43,2]] },
    // 4
    { hint: "This room already has its 0 shaded cells.",
      set: [[37,2],[44,2],[45,2]] },
    // 5
    { hint: "This room needs 1 shaded cells.",
      set: [[38,1]] },
    // 6
    { hint: "This room already has its 0 shaded cells.",
      set: [[42,2]] },
    // 7
    { hint: "This room needs 1 shaded cells.",
      set: [[29,1]] },
    // 8
    { hint: "Suppose B4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a shaded cell.",
      set: [[22,1]] },
    // 9
    { hint: "This room already has its 1 shaded cells.",
      set: [[0,2],[7,2],[8,2],[14,2],[15,2],[16,2],[17,2],[21,2],[23,2]] },
    // 10
    { hint: "Suppose A6 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A6 must be a white cell.",
      set: [[35,2]] },
    // 11
    { hint: "Suppose E6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be a shaded cell.",
      set: [[39,1]] },
    // 12
    { hint: "This room already has its 1 shaded cells.",
      set: [[20,2],[27,2],[32,2],[33,2],[34,2],[40,2],[41,2],[46,2],[47,2],[48,2]] },
    // 13
    { hint: "Suppose B1 is a shaded cell.\nThen C1, D1, E1, F1, G1, C2, D2, E2, F2, G2, E3, F3, E4 and F4 are white cells, since the room at B1 already has its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 14
    { hint: "Suppose C1 is a shaded cell.\nThen D1, E1, F1, G1, C2, D2, E2, F2, G2, E3, F3, E4 and F4 are white cells, since the room at B1 already has its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 15
    { hint: "Suppose D1 is a shaded cell.\nThen E1, F1, G1, C2, D2, E2, F2, G2, E3, F3, E4 and F4 are white cells, since the room at B1 already has its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a white cell.",
      set: [[3,2]] },
    // 16
    { hint: "Suppose E1 is a shaded cell.\nThen F1, G1, C2, D2, E2, F2, G2, E3, F3, E4 and F4 are white cells, since the room at B1 already has its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a white cell.",
      set: [[4,2]] },
    // 17
    { hint: "Suppose F1 is a shaded cell.\nThen G1, C2, D2, E2, F2, G2, E3, F3, E4 and F4 are white cells, since the room at B1 already has its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a white cell.",
      set: [[5,2]] },
    // 18
    { hint: "Suppose G1 is a shaded cell.\nThen C2, D2, E2, F2, G2, E3, F3, E4 and F4 are white cells, since the room at B1 already has its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G1 must be a white cell.",
      set: [[6,2]] },
    // 19
    { hint: "Suppose C2 is a shaded cell.\nThen D2, E2, F2, G2, E3, F3, E4 and F4 are white cells, since the room at B1 already has its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a white cell.",
      set: [[9,2]] },
    // 20
    { hint: "Suppose D2 is a shaded cell.\nThen E2, F2, G2, E3, F3, E4 and F4 are white cells, since the room at B1 already has its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a white cell.",
      set: [[10,2]] },
    // 21
    { hint: "Suppose E2 is a shaded cell.\nThen F2, G2, E3, F3, E4 and F4 are white cells, since the room at B1 already has its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a white cell.",
      set: [[11,2]] },
    // 22
    { hint: "Suppose F2 is a shaded cell.\nThen G2, E3, F3, E4 and F4 are white cells, since the room at B1 already has its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F2 must be a white cell.",
      set: [[12,2]] },
    // 23
    { hint: "Suppose G2 is a shaded cell.\nThen E3, F3, E4 and F4 are white cells, since the room at B1 already has its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G2 must be a white cell.",
      set: [[13,2]] },
    // 24
    { hint: "Suppose E3 is a shaded cell.\nThen F3, E4 and F4 are white cells, since the room at B1 already has its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a white cell.",
      set: [[18,2]] },
    // 25
    { hint: "Suppose F3 is a shaded cell.\nThen E4 and F4 are white cells, since the room at B1 already has its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F3 must be a white cell.",
      set: [[19,2]] },
    // 26
    { hint: "Suppose E4 is a white cell.\nThen F4 is a shaded cell, since the room at B1 needs 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a shaded cell.",
      set: [[25,1]] },
    // 27
    { hint: "This room already has its 1 shaded cells.",
      set: [[26,2]] },
    // 28
    { hint: "Suppose D4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a shaded cell.",
      set: [[24,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
