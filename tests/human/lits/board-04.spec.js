// LITS, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('lits', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibGl0cyIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjA1MDUwNTA1MDUwNTAwMDUwMzAzMDMwMzAwMDAwMTAyMDIwMzAwMDAwMTAyMDIwNDAxMDEwMTAxMDIwNDA0MDQwNDA0MDQwNCJ9fQ',
  steps: [
    // 1
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[6,1]] },
    // 2
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[12,1]] },
    // 3
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[26,1]] },
    // 4
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[22,1]] },
    // 5
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[28,1]] },
    // 6
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[9,1]] },
    // 7
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[10,1]] },
    // 8
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[11,1]] },
    // 9
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[2,1]] },
    // 10
    { hint: "Suppose E1 is a shaded cell.\nThen D1 is a white cell, since no 2×2 block may be all shaded.\nNow no L, I, T or S fits into the room at A1. So E1 is a white cell.",
      set: [[4,2]] },
    // 11
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[1,1]] },
    // 12
    { hint: "No L, I, T or S that still fits this room covers this cell.",
      set: [[5,2]] },
    // 13
    { hint: "Suppose D1 is a white cell.\nThen A1 and B2 are shaded cells, since each room needs four shaded cells.\nNow a rule is broken at A1, B1, A2 and B2: No 2×2 block may be all shaded. So D1 is a shaded cell.",
      set: [[3,1]] },
    // 14
    { hint: "No 2×2 block may be all shaded.",
      set: [[8,2]] },
    // 15
    { hint: "Each room needs four shaded cells.",
      set: [[17,1]] },
    // 16
    { hint: "No 2×2 block may be all shaded.",
      set: [[16,2]] },
    // 17
    { hint: "Each room needs four shaded cells.",
      set: [[15,1],[21,1]] },
    // 18
    { hint: "No 2×2 block may be all shaded.",
      set: [[27,2]] },
    // 19
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[20,1]] },
    // 20
    { hint: "No 2×2 block may be all shaded.",
      set: [[14,2]] },
    // 21
    { hint: "Each room needs four shaded cells.",
      set: [[24,1],[25,1]] },
    // 22
    { hint: "No 2×2 block may be all shaded.",
      set: [[19,2]] },
    // 23
    { hint: "Each room needs four shaded cells.",
      set: [[13,1],[18,1]] },
    // 24
    { hint: "No 2×2 block may be all shaded.",
      set: [[7,2]] },
    // 25
    { hint: "Each room needs four shaded cells.",
      set: [[0,1]] },
    // 26
    { hint: "Suppose F4 is a shaded cell.\nThen F5 is a white cell, since no 2×2 block may be all shaded.\nNow no L, I, T or S fits into the room at F4. So F4 is a white cell.",
      set: [[23,2]] },
    // 27
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[33,1]] },
    // 28
    { hint: "Suppose A6 is a shaded cell.\nThen B6 is a white cell, since no 2×2 block may be all shaded.\nNow no L, I, T or S fits into the room at F4. So A6 is a white cell.",
      set: [[30,2]] },
    // 29
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[34,1]] },
    // 30
    { hint: "Suppose F5 is a shaded cell.\nThen F6 is a white cell, since no 2×2 block may be all shaded.\nNow no L, I, T or S fits into the room at F4. So F5 is a white cell.",
      set: [[29,2]] },
    // 31
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[32,1]] },
    // 32
    { hint: "No 2×2 block may be all shaded.",
      set: [[31,2]] },
    // 33
    { hint: "Each room needs four shaded cells.",
      set: [[35,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
