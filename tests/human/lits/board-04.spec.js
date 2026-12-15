// LITS, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('lits', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibGl0cyIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjAyMDIwMjAzMDMwMzAyMDIwMzAzMDEwMzAyMDIwMzAxMDEwMTAyMDIwMjAwMDAwMTA0MDIwMjAwMDAwMTA0MDQwNDA0MDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[28,1]] },
    // 2
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[34,1]] },
    // 3
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[16,1]] },
    // 4
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[17,1]] },
    // 5
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[3,1]] },
    // 6
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[30,1]] },
    // 7
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[31,1]] },
    // 8
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[32,1]] },
    // 9
    { hint: "Suppose F4 is a white cell.\nThen E2 is a shaded cell, since every L, I, T or S that still fits this room covers this cell.\nThen F2 is a white cell, since no 2×2 block may be all shaded.\nThen D3 is a shaded cell, since every L, I, T or S that still fits this room covers this cell.\nThen F5 is a white cell, since the room at E2 already has its four shaded cells.\nThen D2 is a white cell, since no 2×2 block may be all shaded.\nNow a rule is broken.\nThat is not possible, so F4 must be a shaded cell.",
      set: [[23,1]] },
    // 10
    { hint: "No 2×2 block may be all shaded.",
      set: [[22,2]] },
    // 11
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[27,1]] },
    // 12
    { hint: "No 2×2 block may be all shaded.",
      set: [[33,2]] },
    // 13
    { hint: "Each room needs four shaded cells.",
      set: [[24,1]] },
    // 14
    { hint: "No 2×2 block may be all shaded.",
      set: [[25,2]] },
    // 15
    { hint: "Suppose B1 is a shaded cell.\nThen A4, C4 and C5 are white cells, since no L, I, T or S that still fits this room covers this cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 16
    { hint: "No L, I, T or S that still fits this room covers this cell.",
      set: [[2,2]] },
    // 17
    { hint: "Suppose E2 is a shaded cell.\nThen D3 and F5 are white cells, since the room at E2 already has its four shaded cells.\nThen F2 is a white cell, since no 2×2 block may be all shaded.\nThen D2 is a shaded cell, since every L, I, T or S that still fits this room covers this cell.\nThen E1 is a white cell, since no 2×2 block may be all shaded.\nThen F1 is a white cell, since no L, I, T or S that still fits this room covers this cell.\nThen C2 and C3 are shaded cells, since each room needs four shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a white cell.",
      set: [[10,2]] },
    // 18
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[4,1]] },
    // 19
    { hint: "No L, I, T or S that still fits this room covers this cell.",
      set: [[14,2]] },
    // 20
    { hint: "Suppose C5 is a shaded cell.\nThen A1, A2, B2 and A3 are white cells, since no L, I, T or S that still fits this room covers this cell.\nThen B4 and C4 are shaded cells, since every L, I, T or S that still fits this room covers this cell.\nThen D4 is a white cell, since no 2×2 block may be all shaded.\nThen F6 is a shaded cell, since each room needs four shaded cells.\nThen F5 is a white cell, since no 2×2 block may be all shaded.\nThen D3 is a shaded cell, since each room needs four shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be a white cell.",
      set: [[26,2]] },
    // 21
    { hint: "Suppose A4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a shaded cell.",
      set: [[18,1]] },
    // 22
    { hint: "Suppose D4 is a white cell.\nThen F6 is a shaded cell, since each room needs four shaded cells.\nThen F5 is a white cell, since no 2×2 block may be all shaded.\nThen D3 is a shaded cell, since each room needs four shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a shaded cell.",
      set: [[21,1]] },
    // 23
    { hint: "This room already has its four shaded cells.",
      set: [[35,2]] },
    // 24
    { hint: "Suppose A1 is a shaded cell.\nThen A2 is a shaded cell, since every L, I, T or S that still fits this room covers this cell.\nThen B2 is a white cell, since no L, I, T or S that still fits this room covers this cell.\nThen A3 is a shaded cell, since every L, I, T or S that still fits this room covers this cell.\nThen B3, B4 and C4 are white cells, since the room at A1 already has its four shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 25
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[8,1]] },
    // 26
    { hint: "No L, I, T or S that still fits this room covers this cell.",
      set: [[5,2]] },
    // 27
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[9,1]] },
    // 28
    { hint: "This room already has its four shaded cells.",
      set: [[11,2]] },
    // 29
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[13,1]] },
    // 30
    { hint: "Suppose A2 is a shaded cell.\nThen B2 is a white cell, since no L, I, T or S that still fits this room covers this cell.\nThen A3 is a shaded cell, since every L, I, T or S that still fits this room covers this cell.\nThen B4 and C4 are white cells, since the room at A1 already has its four shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a white cell.",
      set: [[6,2]] },
    // 31
    { hint: "Suppose A3 is a shaded cell.\nThen B4 is a white cell, since no 2×2 block may be all shaded.\nThen B2 is a shaded cell, since every L, I, T or S that still fits this room covers this cell.\nThen C4 is a white cell, since the room at A1 already has its four shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a white cell.",
      set: [[12,2]] },
    // 32
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[19,1]] },
    // 33
    { hint: "Suppose B2 is a shaded cell.\nThen C4 is a white cell, since the room at A1 already has its four shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a white cell.",
      set: [[7,2]] },
    // 34
    { hint: "Each room needs four shaded cells.",
      set: [[20,1]] },
    // 35
    { hint: "Suppose D3 is a white cell.\nThen F5 is a shaded cell, since each room needs four shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a shaded cell.",
      set: [[15,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
