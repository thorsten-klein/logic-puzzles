// LITS, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('lits', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibGl0cyIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjAzMDQwNDA0MDQwNDAzMDMwMDAwMDAwNDAzMDMwMTAwMDQwNDAxMDEwMTAxMDEwNDAxMDUwMTAyMDIwNDA1MDUwNTA1MDIwMiJ9fQ',
  steps: [
    // 1
    { hint: "Each room needs four shaded cells.",
      set: [[8,1],[9,1],[10,1],[15,1]] },
    // 2
    { hint: "Each room needs four shaded cells.",
      set: [[27,1],[28,1],[34,1],[35,1]] },
    // 3
    { hint: "No 2×2 block may be all shaded.",
      set: [[14,2]] },
    // 4
    { hint: "No 2×2 block may be all shaded.",
      set: [[16,2]] },
    // 5
    { hint: "No 2×2 block may be all shaded.",
      set: [[33,2]] },
    // 6
    { hint: "Each room needs four shaded cells.",
      set: [[25,1],[30,1],[31,1],[32,1]] },
    // 7
    { hint: "No 2×2 block may be all shaded.",
      set: [[24,2]] },
    // 8
    { hint: "No 2×2 block may be all shaded.",
      set: [[26,2]] },
    // 9
    { hint: "No 2×2 block may be all shaded.",
      set: [[29,2]] },
    // 10
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[19,1]] },
    // 11
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[20,1]] },
    // 12
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[21,1]] },
    // 13
    { hint: "No 2×2 block may be all shaded.",
      set: [[22,2]] },
    // 14
    { hint: "Each room needs four shaded cells.",
      set: [[18,1]] },
    // 15
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[0,1]] },
    // 16
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[6,1]] },
    // 17
    { hint: "Suppose C1 is a shaded cell.\nThen D1 is a white cell, since no 2×2 block may be all shaded.\nNow a rule is broken.\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 18
    { hint: "No L, I, T or S that still fits this room covers this cell.",
      set: [[1,2]] },
    // 19
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[5,1]] },
    // 20
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[11,1]] },
    // 21
    { hint: "No 2×2 block may be all shaded.",
      set: [[4,2]] },
    // 22
    { hint: "No L, I, T or S that still fits this room covers this cell.",
      set: [[3,2]] },
    // 23
    { hint: "Each room needs four shaded cells.",
      set: [[17,1],[23,1]] },
    // 24
    { hint: "Suppose B2 is a white cell.\nThen A3 and B3 are shaded cells, since each room needs four shaded cells.\nNow a rule is broken at A3, B3, A4 and B4: No 2×2 block may be all shaded.\nThat is not possible, so B2 must be a shaded cell.",
      set: [[7,1]] },
    // 25
    { hint: "Suppose A3 is a shaded cell.\nThen B3 is a white cell, since the room at A1 already has its four shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a white cell.",
      set: [[12,2]] },
    // 26
    { hint: "Each room needs four shaded cells.",
      set: [[13,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
