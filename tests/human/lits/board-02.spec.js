// LITS, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('lits', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibGl0cyIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjAxMDEwMTAxMDAwMTAzMDEwMDAwMDEwMzAzMDAwMDAxMDMwMjAyMDIwMTAzMDIwMjAyIn19',
  steps: [
    // 1
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[4,1]] },
    // 2
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[9,1]] },
    // 3
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[11,1]] },
    // 4
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[16,1]] },
    // 5
    { hint: "Suppose A4 is a shaded cell.\nThen A3 is a white cell, since no 2×2 block may be all shaded.\nNow a rule is broken.\nThat is not possible, so A4 must be a white cell.",
      set: [[15,2]] },
    // 6
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[1,1]] },
    // 7
    { hint: "No L, I, T or S that still fits this room covers this cell.",
      set: [[20,2]] },
    // 8
    { hint: "Suppose C1 is a white cell.\nThen A1 is a shaded cell, since every L, I, T or S that still fits this room covers this cell.\nThen D1 is a white cell, since no L, I, T or S that still fits this room covers this cell.\nThen A2 is a shaded cell, since every L, I, T or S that still fits this room covers this cell.\nThen B2 is a white cell, since no 2×2 block may be all shaded.\nThen C3 and B5 are shaded cells, since each room needs four shaded cells.\nThen C4 is a white cell, since no 2×2 block may be all shaded.\nThen C2 is a white cell, since no L, I, T or S that still fits this room covers this cell.\nThen A3 is a shaded cell, since each room needs four shaded cells.\nThen C5 and D5 are shaded cells, since every L, I, T or S that still fits this room covers this cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a shaded cell.",
      set: [[2,1]] },
    // 9
    { hint: "No L, I, T or S that still fits this room covers this cell.",
      set: [[10,2]] },
    // 10
    { hint: "Suppose A2 is a shaded cell.\nThen A1 is a shaded cell, since every L, I, T or S that still fits this room covers this cell.\nThen D1 and C2 are white cells, since the room at A1 already has its four shaded cells.\nThen B2 is a white cell, since no 2×2 block may be all shaded.\nThen C3 and B5 are shaded cells, since each room needs four shaded cells.\nThen C4 is a white cell, since no 2×2 block may be all shaded.\nThen C5 and D5 are shaded cells, since every L, I, T or S that still fits this room covers this cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a white cell.",
      set: [[5,2]] },
    // 11
    { hint: "Suppose E3 is a white cell.\nThen D2 and D3 are shaded cells, since each room needs four shaded cells.\nThen D1 is a white cell, since no 2×2 block may be all shaded.\nThen A1 and C2 are shaded cells, since each room needs four shaded cells.\nThen B2 and C3 are white cells, since no 2×2 block may be all shaded.\nNow a rule is broken at B2: This room already has its four shaded cells.\nThat is not possible, so E3 must be a shaded cell.",
      set: [[14,1]] },
    // 12
    { hint: "Suppose C3 is a white cell.\nThen B2 and B5 are shaded cells, since each room needs four shaded cells.\nThen C2 is a white cell, since no 2×2 block may be all shaded.\nThen A1 and D1 are shaded cells, since each room needs four shaded cells.\nThen D2 is a white cell, since no 2×2 block may be all shaded.\nThen D3 is a shaded cell, since each room needs four shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a shaded cell.",
      set: [[12,1]] },
    // 13
    { hint: "No 2×2 block may be all shaded.",
      set: [[17,2]] },
    // 14
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[22,1]] },
    // 15
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[23,1]] },
    // 16
    { hint: "Suppose D1 is a white cell.\nThen A1 and C2 are shaded cells, since each room needs four shaded cells.\nThen B2 is a white cell, since no 2×2 block may be all shaded.\nThen B5 is a shaded cell, since each room needs four shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a shaded cell.",
      set: [[3,1]] },
    // 17
    { hint: "No 2×2 block may be all shaded.",
      set: [[8,2]] },
    // 18
    { hint: "Each room needs four shaded cells.",
      set: [[13,1]] },
    // 19
    { hint: "Suppose B2 is a white cell.\nThen B5 is a shaded cell, since each room needs four shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a shaded cell.",
      set: [[6,1]] },
    // 20
    { hint: "This room already has its four shaded cells.",
      set: [[21,2]] },
    // 21
    { hint: "No 2×2 block may be all shaded.",
      set: [[7,2]] },
    // 22
    { hint: "Each room needs four shaded cells.",
      set: [[0,1]] },
    // 23
    { hint: "Suppose D4 is a white cell.\nThen E4 and E5 are shaded cells, since each room needs four shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a shaded cell.",
      set: [[18,1]] },
    // 24
    { hint: "No 2×2 block may be all shaded.",
      set: [[19,2]] },
    // 25
    { hint: "Each room needs four shaded cells.",
      set: [[24,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
