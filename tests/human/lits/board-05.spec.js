// LITS, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('lits', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibGl0cyIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjAyMDIwMzAzMDMwMzAyMDIwMzAzMDEwMzA0MDIwMjAyMDEwMzA0MDQwMjAyMDEwMzA0MDIwMjAwMDEwMzA0MDAwMDAwMDEwMSJ9fQ',
  steps: [
    // 1
    { hint: "Each room needs four shaded cells.",
      set: [[27,1],[31,1],[32,1],[33,1]] },
    // 2
    { hint: "No 2×2 block may be all shaded.",
      set: [[26,2]] },
    // 3
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[22,1]] },
    // 4
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[28,1]] },
    // 5
    { hint: "No 2×2 block may be all shaded.",
      set: [[21,2]] },
    // 6
    { hint: "No 2×2 block may be all shaded.",
      set: [[34,2]] },
    // 7
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[10,1]] },
    // 8
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[16,1]] },
    // 9
    { hint: "This room already has its four shaded cells.",
      set: [[35,2]] },
    // 10
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[13,1]] },
    // 11
    { hint: "No L, I, T or S that still fits this room covers this cell.",
      set: [[25,2]] },
    // 12
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[18,1]] },
    // 13
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[24,1]] },
    // 14
    { hint: "Suppose A3 is a white cell.\nThen B4 and A6 are shaded cells, since each room needs four shaded cells.\nNow two equal shapes touch by a side. So A3 is a shaded cell.",
      set: [[12,1]] },
    // 15
    { hint: "No 2×2 block may be all shaded.",
      set: [[19,2]] },
    // 16
    { hint: "Each room needs four shaded cells.",
      set: [[30,1]] },
    // 17
    { hint: "Suppose A2 is a shaded cell.\nThen B2 is a white cell, since no 2×2 block may be all shaded.\nNow no L, I, T or S fits into the room at A1. So A2 is a white cell.",
      set: [[6,2]] },
    // 18
    { hint: "Suppose F3 is a shaded cell.\nThen F2 is a white cell, since no 2×2 block may be all shaded.\nNow no L, I, T or S fits into the room at C1. So F3 is a white cell.",
      set: [[17,2]] },
    // 19
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[3,1]] },
    // 20
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[4,1]] },
    // 21
    { hint: "No 2×2 block may be all shaded.",
      set: [[9,2]] },
    // 22
    { hint: "No L, I, T or S that still fits this room covers this cell.",
      set: [[23,2]] },
    // 23
    { hint: "No L, I, T or S that still fits this room covers this cell.",
      set: [[29,2]] },
    // 24
    { hint: "Suppose F2 is a shaded cell.\nThen F1 is a white cell, since no 2×2 block may be all shaded.\nNow no L, I, T or S fits into the room at C1. So F2 is a white cell.",
      set: [[11,2]] },
    // 25
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[2,1]] },
    // 26
    { hint: "Suppose F1 is a shaded cell.\nNow two equal shapes touch by a side. So F1 is a white cell.",
      set: [[5,2]] },
    // 27
    { hint: "Each room needs four shaded cells.",
      set: [[8,1]] },
    // 28
    { hint: "Suppose B1 is a shaded cell.\nThen B2 is a white cell, since no 2×2 block may be all shaded.\nNow no L, I, T or S fits into the room at A1. So B1 is a white cell.",
      set: [[1,2]] },
    // 29
    { hint: "No L, I, T or S that still fits this room covers this cell.",
      set: [[0,2]] },
    // 30
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[14,1]] },
    // 31
    { hint: "No 2×2 block may be all shaded.",
      set: [[7,2]] },
    // 32
    { hint: "Each room needs four shaded cells.",
      set: [[15,1],[20,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
