// LITS, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('lits', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibGl0cyIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjA1MDEwMTAxMDAwMDA1MDUwMTAwMDAwMDA1MDMwMTAxMDEwNDAzMDMwMzAxMDQwNDAzMDMwMzAxMDEwNDAzMDIwMjAyMDIwMiJ9fQ',
  steps: [
    // 1
    { hint: "Each room needs four shaded cells.",
      set: [[17,1],[22,1],[23,1],[29,1]] },
    // 2
    { hint: "Each room needs four shaded cells.",
      set: [[0,1],[6,1],[7,1],[12,1]] },
    // 3
    { hint: "No 2×2 block may be all shaded.",
      set: [[1,2]] },
    // 4
    { hint: "No 2×2 block may be all shaded.",
      set: [[13,2]] },
    // 5
    { hint: "No 2×2 block may be all shaded.",
      set: [[16,2]] },
    // 6
    { hint: "No 2×2 block may be all shaded.",
      set: [[28,2]] },
    // 7
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[9,1]] },
    // 8
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[10,1]] },
    // 9
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[14,1]] },
    // 10
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[32,1]] },
    // 11
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[33,1]] },
    // 12
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[34,1]] },
    // 13
    { hint: "Suppose C1 is a shaded cell.\nThen C2 is a shaded cell, since every L, I, T or S that still fits this room covers this cell.\nThen D1 and D3 are white cells, since no 2×2 block may be all shaded.\nNow a rule is broken.\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 14
    { hint: "No L, I, T or S that still fits this room covers this cell.",
      set: [[3,2]] },
    // 15
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[15,1]] },
    // 16
    { hint: "No 2×2 block may be all shaded.",
      set: [[8,2]] },
    // 17
    { hint: "Each room needs four shaded cells.",
      set: [[21,1],[27,1]] },
    // 18
    { hint: "No 2×2 block may be all shaded.",
      set: [[20,2]] },
    // 19
    { hint: "No 2×2 block may be all shaded.",
      set: [[26,2]] },
    // 20
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[24,1]] },
    // 21
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[30,1]] },
    // 22
    { hint: "Suppose B6 is a white cell.\nThen F6 is a shaded cell, since each room needs four shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B6 must be a shaded cell.",
      set: [[31,1]] },
    // 23
    { hint: "This room already has its four shaded cells.",
      set: [[35,2]] },
    // 24
    { hint: "No 2×2 block may be all shaded.",
      set: [[25,2]] },
    // 25
    { hint: "Each room needs four shaded cells.",
      set: [[18,1],[19,1]] },
    // 26
    { hint: "Suppose E1 is a white cell.\nThen F1 and F2 are shaded cells, since each room needs four shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a shaded cell.",
      set: [[4,1]] },
    // 27
    { hint: "Suppose F1 is a white cell.\nThen F2 is a shaded cell, since each room needs four shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a shaded cell.",
      set: [[5,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
