// LITS, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('lits', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibGl0cyIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjAxMDIwMjAyMDIwMTAxMDEwMDAzMDEwMTAwMDAwMzAwMDEwMDAwMDMwMDAwMDAwMzAzIn19',
  steps: [
    // 1
    { hint: "Each room needs four shaded cells.",
      set: [[1,1],[2,1],[3,1],[4,1]] },
    // 2
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[14,1]] },
    // 3
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[19,1]] },
    // 4
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[24,1]] },
    // 5
    { hint: "Suppose C2 is a shaded cell.\nThen B2 and D2 are white cells, since no 2×2 block may be all shaded.\nThen C5 is a shaded cell, since every L, I, T or S that still fits this room covers this cell.\nNow a rule is broken.\nThat is not possible, so C2 must be a white cell.",
      set: [[7,2]] },
    // 6
    { hint: "Suppose E2 is a shaded cell.\nThen D5 is a white cell, since the room at E2 already has its four shaded cells.\nThen D2 is a white cell, since no 2×2 block may be all shaded.\nThen C5 is a shaded cell, since every L, I, T or S that still fits this room covers this cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a white cell.",
      set: [[9,2]] },
    // 7
    { hint: "Each room needs four shaded cells.",
      set: [[23,1]] },
    // 8
    { hint: "No 2×2 block may be all shaded.",
      set: [[18,2]] },
    // 9
    { hint: "Suppose B3 is a white cell.\nThen A1 and A2 are shaded cells, since every L, I, T or S that still fits this room covers this cell.\nThen B2 is a white cell, since no 2×2 block may be all shaded.\nThen A3 and B4 are shaded cells, since each room needs four shaded cells.\nNow a rule is broken.\nThat is not possible, so B3 must be a shaded cell.",
      set: [[11,1]] },
    // 10
    { hint: "Suppose A2 is a white cell.\nThen A1 is a white cell, since no L, I, T or S that still fits this room covers this cell.\nThen B2, A3 and B4 are shaded cells, since each room needs four shaded cells.\nThen A4 is a white cell, since no 2×2 block may be all shaded.\nThen C4 is a shaded cell, since every L, I, T or S that still fits this room covers this cell.\nThen C3 is a white cell, since no 2×2 block may be all shaded.\nThen D2 and D3 are white cells, since no L, I, T or S that still fits this room covers this cell.\nThen A5, B5 and C5 are shaded cells, since each room needs four shaded cells.\nNow a rule is broken at B4, C4, B5 and C5: No 2×2 block may be all shaded.\nThat is not possible, so A2 must be a shaded cell.",
      set: [[5,1]] },
    // 11
    { hint: "Suppose A4 is a shaded cell.\nThen D2, C3, D3 and C4 are white cells, since no L, I, T or S that still fits this room covers this cell.\nThen A5, B5 and C5 are shaded cells, since each room needs four shaded cells.\nThen B4 is a white cell, since no 2×2 block may be all shaded.\nThen A1 is a shaded cell, since every L, I, T or S that still fits this room covers this cell.\nThen B2 is a white cell, since no 2×2 block may be all shaded.\nThen A3 is a shaded cell, since each room needs four shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a white cell.",
      set: [[15,2]] },
    // 12
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[17,1]] },
    // 13
    { hint: "Suppose A1 is a white cell.\nThen B4 is a shaded cell, since every L, I, T or S that still fits this room covers this cell.\nThen C3 is a white cell, since no 2×2 block may be all shaded.\nThen D2 and D3 are white cells, since no L, I, T or S that still fits this room covers this cell.\nThen A5, B5 and C5 are shaded cells, since each room needs four shaded cells.\nNow a rule is broken at B4, C4, B5 and C5: No 2×2 block may be all shaded.\nThat is not possible, so A1 must be a shaded cell.",
      set: [[0,1]] },
    // 14
    { hint: "No 2×2 block may be all shaded.",
      set: [[6,2]] },
    // 15
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[10,1]] },
    // 16
    { hint: "This room already has its four shaded cells.",
      set: [[16,2]] },
    // 17
    { hint: "Suppose C3 is a white cell.\nThen D2 and D3 are white cells, since no L, I, T or S that still fits this room covers this cell.\nThen A5, B5 and C5 are shaded cells, since each room needs four shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a shaded cell.",
      set: [[12,1]] },
    // 18
    { hint: "No L, I, T or S that still fits this room covers this cell.",
      set: [[20,2]] },
    // 19
    { hint: "Suppose D3 is a white cell.\nThen D2 is a white cell, since no L, I, T or S that still fits this room covers this cell.\nThen B5 and C5 are shaded cells, since each room needs four shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a shaded cell.",
      set: [[13,1]] },
    // 20
    { hint: "No L, I, T or S that still fits this room covers this cell.",
      set: [[21,2]] },
    // 21
    { hint: "Suppose D2 is a white cell.\nThen C5 is a shaded cell, since each room needs four shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a shaded cell.",
      set: [[8,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
