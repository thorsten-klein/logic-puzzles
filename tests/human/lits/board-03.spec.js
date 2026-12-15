// LITS, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('lits', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibGl0cyIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjA0MDIwMjAyMDIwMjA0MDIwMjAzMDMwMjA0MDIwMjAzMDMwMzA0MDEwMTAxMDUwMzAxMDEwMDAxMDUwNTAwMDAwMDAwMDUwNSJ9fQ',
  steps: [
    // 1
    { hint: "Each room needs four shaded cells.",
      set: [[0,1],[6,1],[12,1],[18,1]] },
    // 2
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[31,1]] },
    // 3
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[32,1]] },
    // 4
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[19,1]] },
    // 5
    { hint: "No 2×2 block may be all shaded.",
      set: [[13,2]] },
    // 6
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[20,1]] },
    // 7
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[16,1]] },
    // 8
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[17,1]] },
    // 9
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[22,1]] },
    // 10
    { hint: "No 2×2 block may be all shaded.",
      set: [[23,2]] },
    // 11
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[28,1]] },
    // 12
    { hint: "Suppose A5 is a shaded cell.\nThen B5 is a white cell, since no 2×2 block may be all shaded.\nNow a rule is broken.\nThat is not possible, so A5 must be a white cell.",
      set: [[24,2]] },
    // 13
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[21,1]] },
    // 14
    { hint: "No 2×2 block may be all shaded.",
      set: [[15,2]] },
    // 15
    { hint: "Each room needs four shaded cells.",
      set: [[9,1],[10,1]] },
    // 16
    { hint: "No 2×2 block may be all shaded.",
      set: [[11,2]] },
    // 17
    { hint: "No 2×2 block may be all shaded.",
      set: [[27,2]] },
    // 18
    { hint: "Each room needs four shaded cells.",
      set: [[25,1]] },
    // 19
    { hint: "No 2×2 block may be all shaded.",
      set: [[26,2]] },
    // 20
    { hint: "Each room needs four shaded cells.",
      set: [[30,1],[33,1]] },
    // 21
    { hint: "Suppose E1 is a shaded cell.\nThen D1 is a white cell, since no 2×2 block may be all shaded.\nNow a rule is broken.\nThat is not possible, so E1 must be a white cell.",
      set: [[4,2]] },
    // 22
    { hint: "No L, I, T or S that still fits this room covers this cell.",
      set: [[5,2]] },
    // 23
    { hint: "Suppose F5 is a white cell.\nThen E6 and F6 are shaded cells, since each room needs four shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F5 must be a shaded cell.",
      set: [[29,1]] },
    // 24
    { hint: "Suppose E6 is a white cell.\nThen F6 is a shaded cell, since each room needs four shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be a shaded cell.",
      set: [[34,1]] },
    // 25
    { hint: "This room already has its four shaded cells.",
      set: [[35,2]] },
    // 26
    { hint: "Suppose B1 is a shaded cell.\nThen B2 is a white cell, since no 2×2 block may be all shaded.\nThen C1 and C2 are shaded cells, since every L, I, T or S that still fits this room covers this cell.\nThen D1 is a white cell, since no 2×2 block may be all shaded.\nThen C3 is a shaded cell, since each room needs four shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 27
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[2,1]] },
    // 28
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[8,1]] },
    // 29
    { hint: "No 2×2 block may be all shaded.",
      set: [[3,2]] },
    // 30
    { hint: "Each room needs four shaded cells.",
      set: [[7,1],[14,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
