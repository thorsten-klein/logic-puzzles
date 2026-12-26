// LITS, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('lits', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibGl0cyIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjAxMDEwMTAwMDAwMjAxMDAwMDAwMDIwMTAwMDAwMDAyMDIwMjAwMDAwMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[1,1]] },
    // 2
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[6,1]] },
    // 3
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[10,1]] },
    // 4
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[15,1]] },
    // 5
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[16,1]] },
    // 6
    { hint: "No 2×2 block may be all shaded.",
      set: [[11,2]] },
    // 7
    { hint: "Each room needs four shaded cells.",
      set: [[0,1],[2,1]] },
    // 8
    { hint: "No 2×2 block may be all shaded.",
      set: [[5,2]] },
    // 9
    { hint: "Each room needs four shaded cells.",
      set: [[17,1]] },
    // 10
    { hint: "No 2×2 block may be all shaded.",
      set: [[7,2]] },
    // 11
    { hint: "Suppose D1 is a white cell.\nNow A1 and A3 can no longer connect. So D1 is a shaded cell.",
      set: [[3,1]] },
    // 12
    { hint: "No L, I, T or S that still fits this room covers this cell.",
      set: [[19,2]] },
    // 13
    { hint: "No L, I, T or S that still fits this room covers this cell.",
      set: [[20,2]] },
    // 14
    { hint: "No L, I, T or S that still fits this room covers this cell.",
      set: [[21,2]] },
    // 15
    { hint: "No L, I, T or S that still fits this room covers this cell.",
      set: [[22,2]] },
    // 16
    { hint: "No L, I, T or S that still fits this room covers this cell.",
      set: [[23,2]] },
    // 17
    { hint: "No L, I, T or S that still fits this room covers this cell.",
      set: [[24,2]] },
    // 18
    { hint: "Suppose D3 is a white cell.\nNow A1 and A3 can no longer connect. So D3 is a shaded cell.",
      set: [[13,1]] },
    // 19
    { hint: "Every L, I, T or S that still fits this room covers this cell.",
      set: [[8,1]] },
    // 20
    { hint: "Suppose E2 is a shaded cell.\nNow two equal shapes touch by a side. So E2 is a white cell.",
      set: [[9,2]] },
    // 21
    { hint: "Suppose C3 is a shaded cell.\nNow two equal shapes touch by a side. So C3 is a white cell.",
      set: [[12,2]] },
    // 22
    { hint: "Suppose D4 is a white cell.\nNow A1 and A3 can no longer connect. So D4 is a shaded cell.",
      set: [[18,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
