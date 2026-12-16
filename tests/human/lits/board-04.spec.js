// LITS, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('lits', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibGl0cyIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjA0MDQwNDA0MDMwMzA0MDMwMzA0MDQwMzA0MDEwMzAzMDMwMzAxMDEwMTAzMDMwMjAwMDAwMjAyMDIwMjAwMDAwMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Each room needs four shaded cells.",
      set: [[13,1],[18,1],[19,1],[20,1]] },
    // 2
    { hint: "No 2×2 block may be all shaded.",
      set: [[12,2]] },
    // 3
    { hint: "No 2×2 block may be all shaded.",
      set: [[14,2]] },
    // 4
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[32,1]] },
    // 5
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[27,1]] },
    // 6
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[28,1]] },
    // 7
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[29,1]] },
    // 8
    { hint: "No L, I, T or S that still fits this room covers this cell.",
      set: [[7,2]] },
    // 9
    { hint: "No L, I, T or S that still fits this room covers this cell.",
      set: [[8,2]] },
    // 10
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[17,1]] },
    // 11
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[2,1]] },
    // 12
    { hint: "Suppose F6 is a shaded cell.\nThen E6 is a white cell, since no 2×2 block may be all shaded.\nNow a rule is broken.\nThat is not possible, so F6 must be a white cell.",
      set: [[35,2]] },
    // 13
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[31,1]] },
    // 14
    { hint: "Suppose E6 is a shaded cell.\nThen D6 is a white cell, since no 2×2 block may be all shaded.\nNow a rule is broken.\nThat is not possible, so E6 must be a white cell.",
      set: [[34,2]] },
    // 15
    { hint: "Suppose D1 is a white cell.\nThen A1, B1 and A2 are shaded cells, since every L, I, T or S that still fits this room covers this cell.\nThen D2 and E2 are white cells, since the room at A1 already has its four shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a shaded cell.",
      set: [[3,1]] },
    // 16
    { hint: "No L, I, T or S that still fits this room covers this cell.",
      set: [[6,2]] },
    // 17
    { hint: "Suppose A6 is a white cell.\nThen B5 is a shaded cell, since every L, I, T or S that still fits this room covers this cell.\nThen A5 and C5 are white cells, since no 2×2 block may be all shaded.\nThen D6 is a shaded cell, since each room needs four shaded cells.\nThen F4 is a shaded cell, since each room needs four shaded cells.\nThen E4 is a white cell, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A6 must be a shaded cell.",
      set: [[30,1]] },
    // 18
    { hint: "Suppose B5 is a shaded cell.\nThen A5 and D6 are white cells, since the room at A5 already has its four shaded cells.\nThen C5 is a white cell, since no 2×2 block may be all shaded.\nThen F4 is a shaded cell, since each room needs four shaded cells.\nThen E4 is a white cell, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a white cell.",
      set: [[25,2]] },
    // 19
    { hint: "Suppose D4 is a shaded cell.\nThen C5 and E4 are white cells, since no 2×2 block may be all shaded.\nThen F4 is a shaded cell, since each room needs four shaded cells.\nThen E1, F1 and F2 are white cells, since no L, I, T or S that still fits this room covers this cell.\nThen D3 and E3 are shaded cells, since each room needs four shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a white cell.",
      set: [[21,2]] },
    // 20
    { hint: "Suppose A5 is a white cell.\nThen D6 is a shaded cell, since each room needs four shaded cells.\nThen C5 is a white cell, since no 2×2 block may be all shaded.\nThen F4 is a shaded cell, since each room needs four shaded cells.\nThen E4 is a white cell, since no 2×2 block may be all shaded.\nThen F2 is a shaded cell, since every L, I, T or S that still fits this room covers this cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a shaded cell.",
      set: [[24,1]] },
    // 21
    { hint: "This room already has its four shaded cells.",
      set: [[33,2]] },
    // 22
    { hint: "Suppose F4 is a shaded cell.\nThen C5 is a white cell, since the room at F4 already has its four shaded cells.\nThen E4 is a white cell, since no 2×2 block may be all shaded.\nThen F2 is a shaded cell, since every L, I, T or S that still fits this room covers this cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F4 must be a white cell.",
      set: [[23,2]] },
    // 23
    { hint: "Each room needs four shaded cells.",
      set: [[26,1]] },
    // 24
    { hint: "Suppose E4 is a white cell.\nThen F2 is a shaded cell, since every L, I, T or S that still fits this room covers this cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a shaded cell.",
      set: [[22,1]] },
    // 25
    { hint: "No L, I, T or S that still fits this room covers this cell.",
      set: [[4,2]] },
    // 26
    { hint: "No L, I, T or S that still fits this room covers this cell.",
      set: [[5,2]] },
    // 27
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[16,1]] },
    // 28
    { hint: "Suppose A1 is a shaded cell.\nThen B1 is a shaded cell, since every L, I, T or S that still fits this room covers this cell.\nThen D2 and E2 are white cells, since the room at A1 already has its four shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 29
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[9,1]] },
    // 30
    { hint: "Suppose B1 is a white cell.\nThen E2 is a shaded cell, since each room needs four shaded cells.\nThen D3 and F2 are white cells, since no 2×2 block may be all shaded.\nNow a rule is broken at E1: This room already has its four shaded cells.\nThat is not possible, so B1 must be a shaded cell.",
      set: [[1,1]] },
    // 31
    { hint: "This room already has its four shaded cells.",
      set: [[10,2]] },
    // 32
    { hint: "Suppose F2 is a shaded cell.\nThen D3 is a white cell, since the room at E1 already has its four shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F2 must be a white cell.",
      set: [[11,2]] },
    // 33
    { hint: "Each room needs four shaded cells.",
      set: [[15,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
