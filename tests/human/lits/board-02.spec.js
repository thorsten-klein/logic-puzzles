// LITS, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('lits', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibGl0cyIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjAyMDIwMjAyMDIwMjAxMDEwMTAxMDIwMjAyMDAwMTAwMDAwMDAwMDAwMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[7,1]] },
    // 2
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[8,1]] },
    // 3
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[9,1]] },
    // 4
    { hint: "Suppose E1 is a shaded cell.\nThen D1 is a white cell, since no 2×2 block may be all shaded.\nNow a rule is broken.\nThat is not possible, so E1 must be a white cell.",
      set: [[4,2]] },
    // 5
    { hint: "Suppose D1 is a shaded cell.\nThen C1 is a white cell, since no 2×2 block may be all shaded.\nNow a rule is broken.\nThat is not possible, so D1 must be a white cell.",
      set: [[3,2]] },
    // 6
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[5,1]] },
    // 7
    { hint: "Suppose A1 is a white cell.\nThen B1 and C1 are white cells, since no L, I, T or S that still fits this room covers this cell.\nThen A3, B3 and C3 are shaded cells, since each room needs four shaded cells.\nThen B2 and D3 are white cells, since no 2×2 block may be all shaded.\nThen E3 is a shaded cell, since each room needs four shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a shaded cell.",
      set: [[0,1]] },
    // 8
    { hint: "No L, I, T or S that still fits this room covers this cell.",
      set: [[12,2]] },
    // 9
    { hint: "Suppose B2 is a shaded cell.\nThen E3 is a white cell, since the room at B2 already has its four shaded cells.\nThen B1 is a white cell, since no 2×2 block may be all shaded.\nThen C1 is a white cell, since no L, I, T or S that still fits this room covers this cell.\nThen A3 and B3 are shaded cells, since each room needs four shaded cells.\nNow a rule is broken at A2, B2, A3 and B3: No 2×2 block may be all shaded.\nThat is not possible, so B2 must be a white cell.",
      set: [[6,2]] },
    // 10
    { hint: "Each room needs four shaded cells.",
      set: [[14,1]] },
    // 11
    { hint: "No 2×2 block may be all shaded.",
      set: [[13,2]] },
    // 12
    { hint: "Suppose C1 is a shaded cell.\nThen B1 is a shaded cell, since every L, I, T or S that still fits this room covers this cell.\nThen A3 and B3 are white cells, since the room at A1 already has its four shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 13
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[10,1]] },
    // 14
    { hint: "Suppose E4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a shaded cell.",
      set: [[19,1]] },
    // 15
    { hint: "No L, I, T or S that still fits this room covers this cell.",
      set: [[15,2]] },
    // 16
    { hint: "No L, I, T or S that still fits this room covers this cell.",
      set: [[20,2]] },
    // 17
    { hint: "No L, I, T or S that still fits this room covers this cell.",
      set: [[21,2]] },
    // 18
    { hint: "Suppose B4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a shaded cell.",
      set: [[16,1]] },
    // 19
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[17,1]] },
    // 20
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[18,1]] },
    // 21
    { hint: "This room already has its four shaded cells.",
      set: [[22,2],[23,2],[24,2]] },
    // 22
    { hint: "Suppose B1 is a shaded cell.\nThen B3 is a white cell, since the room at A1 already has its four shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 23
    { hint: "Each room needs four shaded cells.",
      set: [[11,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
