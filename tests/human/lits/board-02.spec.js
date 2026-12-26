// LITS, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('lits', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibGl0cyIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjAxMDAwMDAwMDAwMTAwMDIwMjAzMDEwMDAwMDIwMzAxMDEwMjAyMDMwMTAyMDIwMzAzIn19',
  steps: [
    // 1
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[1,1]] },
    // 2
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[10,1]] },
    // 3
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[15,1]] },
    // 4
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[18,1]] },
    // 5
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[14,1]] },
    // 6
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[19,1]] },
    // 7
    { hint: "No 2×2 block may be all shaded.",
      set: [[13,2]] },
    // 8
    { hint: "No L, I, T or S that still fits this room covers this cell.",
      set: [[7,2]] },
    // 9
    { hint: "No L, I, T or S that still fits this room covers this cell.",
      set: [[8,2]] },
    // 10
    { hint: "Each room needs four shaded cells.",
      set: [[17,1],[21,1],[22,1]] },
    // 11
    { hint: "No 2×2 block may be all shaded.",
      set: [[16,2]] },
    // 12
    { hint: "No 2×2 block may be all shaded.",
      set: [[23,2]] },
    // 13
    { hint: "Each room needs four shaded cells.",
      set: [[9,1],[24,1]] },
    // 14
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[5,1]] },
    // 15
    { hint: "Suppose B3 is a shaded cell.\nThen B2 is a white cell, since no 2×2 block may be all shaded.\nNow no L, I, T or S fits into the room at B1. So B3 is a white cell.",
      set: [[11,2]] },
    // 16
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[2,1]] },
    // 17
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[3,1]] },
    // 18
    { hint: "No L, I, T or S that still fits this room covers this cell.",
      set: [[12,2]] },
    // 19
    { hint: "Suppose E1 is a shaded cell.\nNow two equal shapes touch by a side. So E1 is a white cell.",
      set: [[4,2]] },
    // 20
    { hint: "Each room needs four shaded cells.",
      set: [[6,1]] },
    // 21
    { hint: "No 2×2 block may be all shaded.",
      set: [[0,2]] },
    // 22
    { hint: "Each room needs four shaded cells.",
      set: [[20,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
