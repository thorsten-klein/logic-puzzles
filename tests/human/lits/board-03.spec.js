// LITS, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('lits', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibGl0cyIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjAyMDIwMjAyMDIwNDAxMDIwMDAyMDQwNDAxMDAwMDAwMDQwNTAxMDAwMDAzMDUwNTAxMDAwMDAzMDUwNTAxMDEwMzAzMDUwNSJ9fQ',
  steps: [
    // 1
    { hint: "Each room needs four shaded cells.",
      set: [[21,1],[27,1],[32,1],[33,1]] },
    // 2
    { hint: "Each room needs four shaded cells.",
      set: [[5,1],[10,1],[11,1],[16,1]] },
    // 3
    { hint: "No 2×2 block may be all shaded.",
      set: [[4,2]] },
    // 4
    { hint: "No 2×2 block may be all shaded.",
      set: [[17,2]] },
    // 5
    { hint: "No 2×2 block may be all shaded.",
      set: [[26,2]] },
    // 6
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[18,1]] },
    // 7
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[24,1]] },
    // 8
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[1,1]] },
    // 9
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[2,1]] },
    // 10
    { hint: "Suppose B5 is a shaded cell.\nThen B4 is a white cell, since no 2×2 block may be all shaded.\nNow a rule is broken.\nThat is not possible, so B5 must be a white cell.",
      set: [[25,2]] },
    // 11
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[14,1]] },
    // 12
    { hint: "Suppose A3 is a white cell.\nThen A2 is a white cell, since no L, I, T or S that still fits this room covers this cell.\nThen A6 and B6 are shaded cells, since each room needs four shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a shaded cell.",
      set: [[12,1]] },
    // 13
    { hint: "No L, I, T or S that still fits this room covers this cell.",
      set: [[31,2]] },
    // 14
    { hint: "Suppose F4 is a white cell.\nThen E4 is a shaded cell, since every L, I, T or S that still fits this room covers this cell.\nThen D3 and E5 are white cells, since no 2×2 block may be all shaded.\nThen F5, E6 and F6 are shaded cells, since each room needs four shaded cells.\nThen C2 is a shaded cell, since every L, I, T or S that still fits this room covers this cell.\nThen B2 is a white cell, since no 2×2 block may be all shaded.\nThen D1 is a shaded cell, since every L, I, T or S that still fits this room covers this cell.\nThen D2 is a white cell, since no 2×2 block may be all shaded.\nThen A1 is a shaded cell, since each room needs four shaded cells.\nNow a rule is broken.\nThat is not possible, so F4 must be a shaded cell.",
      set: [[23,1]] },
    // 15
    { hint: "Suppose F6 is a white cell.\nThen E5 is a shaded cell, since every L, I, T or S that still fits this room covers this cell.\nThen E4 and E6 are white cells, since no 2×2 block may be all shaded.\nNow a rule is broken at F3: This room already has its four shaded cells.\nThat is not possible, so F6 must be a shaded cell.",
      set: [[35,1]] },
    // 16
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[29,1]] },
    // 17
    { hint: "Suppose E6 is a shaded cell.\nThen E4 and E5 are white cells, since the room at F3 already has its four shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be a white cell.",
      set: [[34,2]] },
    // 18
    { hint: "Suppose D2 is a shaded cell.\nThen D3 is a white cell, since no 2×2 block may be all shaded.\nThen C2 is a shaded cell, since every L, I, T or S that still fits this room covers this cell.\nThen B2 and D1 are white cells, since no 2×2 block may be all shaded.\nThen A1 is a shaded cell, since each room needs four shaded cells.\nNow a rule is broken.\nThat is not possible, so D2 must be a white cell.",
      set: [[9,2]] },
    // 19
    { hint: "Suppose C2 is a white cell.\nThen D3 is a shaded cell, since every L, I, T or S that still fits this room covers this cell.\nThen C4 and E4 are white cells, since no 2×2 block may be all shaded.\nThen B3 and B4 are shaded cells, since each room needs four shaded cells.\nThen E5 is a shaded cell, since each room needs four shaded cells.\nNow a rule is broken at A3, B3, A4 and B4: No 2×2 block may be all shaded.\nThat is not possible, so C2 must be a shaded cell.",
      set: [[8,1]] },
    // 20
    { hint: "No 2×2 block may be all shaded.",
      set: [[7,2]] },
    // 21
    { hint: "Each room needs four shaded cells.",
      set: [[0,1],[3,1]] },
    // 22
    { hint: "Suppose A2 is a shaded cell.\nThen A6 is a white cell, since the room at A2 already has its four shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a white cell.",
      set: [[6,2]] },
    // 23
    { hint: "Each room needs four shaded cells.",
      set: [[30,1]] },
    // 24
    { hint: "Suppose E4 is a shaded cell.\nThen E5 is a white cell, since the room at F3 already has its four shaded cells.\nThen D3 is a white cell, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a white cell.",
      set: [[22,2]] },
    // 25
    { hint: "Each room needs four shaded cells.",
      set: [[28,1]] },
    // 26
    { hint: "Suppose D3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a shaded cell.",
      set: [[15,1]] },
    // 27
    { hint: "No 2×2 block may be all shaded.",
      set: [[20,2]] },
    // 28
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[13,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
