// LITS, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('lits', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibGl0cyIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjA0MDQwNDA0MDQwMTA0MDMwNTA0MDEwMTA0MDMwNTA1MDUwMTAzMDMwNTA1MDUwMDAzMDIwMjA1MDUwMDAzMDMwMjAyMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Each room needs four shaded cells.",
      set: [[23,1],[29,1],[34,1],[35,1]] },
    // 2
    { hint: "Each room needs four shaded cells.",
      set: [[5,1],[10,1],[11,1],[17,1]] },
    // 3
    { hint: "Each room needs four shaded cells.",
      set: [[25,1],[26,1],[32,1],[33,1]] },
    // 4
    { hint: "No 2×2 block may be all shaded.",
      set: [[4,2]] },
    // 5
    { hint: "No 2×2 block may be all shaded.",
      set: [[16,2]] },
    // 6
    { hint: "No 2×2 block may be all shaded.",
      set: [[31,2]] },
    // 7
    { hint: "No 2×2 block may be all shaded.",
      set: [[27,2]] },
    // 8
    { hint: "No 2×2 block may be all shaded.",
      set: [[28,2]] },
    // 9
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[18,1]] },
    // 10
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[19,1]] },
    // 11
    { hint: "No 2×2 block may be all shaded.",
      set: [[24,2]] },
    // 12
    { hint: "No 2×2 block may be all shaded.",
      set: [[20,2]] },
    // 13
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[7,1]] },
    // 14
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[13,1]] },
    // 15
    { hint: "This room already has its four shaded cells.",
      set: [[30,2]] },
    // 16
    { hint: "No 2×2 block may be all shaded.",
      set: [[12,2]] },
    // 17
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[1,1]] },
    // 18
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[2,1]] },
    // 19
    { hint: "No 2×2 block may be all shaded.",
      set: [[8,2]] },
    // 20
    { hint: "Each room needs four shaded cells.",
      set: [[14,1],[15,1],[21,1],[22,1]] },
    // 21
    { hint: "Suppose A2 is a shaded cell.\nThen A1 is a white cell, since no 2×2 block may be all shaded.\nNow no L, I, T or S fits into the room at A1. So A2 is a white cell.",
      set: [[6,2]] },
    // 22
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[3,1]] },
    // 23
    { hint: "Suppose D2 is a shaded cell.\nNow two equal shapes touch by a side. So D2 is a white cell.",
      set: [[9,2]] },
    // 24
    { hint: "Each room needs four shaded cells.",
      set: [[0,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
