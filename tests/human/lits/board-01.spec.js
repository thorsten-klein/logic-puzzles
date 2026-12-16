// LITS, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('lits', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibGl0cyIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjAwMDAwMzAzMDMwMDAxMDMwMjAyMDAwMTAxMDIwMjAwMDEwMTAxMDIwMTAxMDEwMTAxIn19',
  steps: [
    // 1
    { hint: "Each room needs four shaded cells.",
      set: [[2,1],[3,1],[4,1],[7,1]] },
    // 2
    { hint: "No 2×2 block may be all shaded.",
      set: [[8,2]] },
    // 3
    { hint: "Each room needs four shaded cells.",
      set: [[9,1],[13,1],[14,1],[19,1]] },
    // 4
    { hint: "No 2×2 block may be all shaded.",
      set: [[18,2]] },
    // 5
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[0,1]] },
    // 6
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[5,1]] },
    // 7
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[10,1]] },
    // 8
    { hint: "Suppose B1 is a shaded cell.\nThen A4 is a white cell, since the room at A1 already has its four shaded cells.\nThen B2 is a white cell, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 9
    { hint: "Each room needs four shaded cells.",
      set: [[15,1]] },
    // 10
    { hint: "Suppose B2 is a shaded cell.\nThen B3 is a white cell, since no 2×2 block may be all shaded.\nNow a rule is broken.\nThat is not possible, so B2 must be a white cell.",
      set: [[6,2]] },
    // 11
    { hint: "Suppose A5 is a shaded cell.\nThen C3 is a white cell, since no L, I, T or S that still fits this room covers this cell.\nThen B5 is a shaded cell, since every L, I, T or S that still fits this room covers this cell.\nThen B4 is a white cell, since no 2×2 block may be all shaded.\nThen B3 is a white cell, since no L, I, T or S that still fits this room covers this cell.\nThen C5 is a shaded cell, since every L, I, T or S that still fits this room covers this cell.\nThen E5 is a white cell, since no L, I, T or S that still fits this room covers this cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a white cell.",
      set: [[20,2]] },
    // 12
    { hint: "Suppose E5 is a shaded cell.\nThen B3, C3 and B4 are white cells, since no L, I, T or S that still fits this room covers this cell.\nThen C5 and D5 are shaded cells, since every L, I, T or S that still fits this room covers this cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a white cell.",
      set: [[24,2]] },
    // 13
    { hint: "Suppose C3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a shaded cell.",
      set: [[12,1]] },
    // 14
    { hint: "Suppose B3 is a shaded cell.\nThen B4 is a white cell, since no 2×2 block may be all shaded.\nThen C4 is a shaded cell, since every L, I, T or S that still fits this room covers this cell.\nThen B5 is a white cell, since no L, I, T or S that still fits this room covers this cell.\nThen C5 is a shaded cell, since every L, I, T or S that still fits this room covers this cell.\nThen D5 is a white cell, since the room at B2 already has its four shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a white cell.",
      set: [[11,2]] },
    // 15
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[17,1]] },
    // 16
    { hint: "Suppose B4 is a white cell.\nThen C5 is a shaded cell, since every L, I, T or S that still fits this room covers this cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a shaded cell.",
      set: [[16,1]] },
    // 17
    { hint: "No L, I, T or S that still fits this room covers this cell.",
      set: [[23,2]] },
    // 18
    { hint: "Suppose B5 is a white cell.\nThen C5 is a shaded cell, since each room needs four shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a shaded cell.",
      set: [[21,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
