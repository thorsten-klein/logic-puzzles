// Yajikabe, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yajikabe', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoieWFqaWthYmUiLCJkIjp7InIiOjcsImMiOjcsIm4iOiIuLC4sLiwuLDMyLC4sLiwuLC4sMTIsNTEsLiwuLDMxLDEwLC4sLiwuLC4sLiwuLC4sLiwuLC4sMDMsLiwyMCwuLC4sLiwuLDEzLDEzLC4sMzAsLiwuLC4sMjIsLiwuLC4sNDMsLiwuLC4sLiwuIn19',
  steps: [
    // 1
    { hint: "This 5 needs more shaded cells in its direction.",
      set: [[17,1],[24,1],[31,1],[38,1],[45,1]] },
    // 2
    { hint: "This 0 already sees its 0 shaded cells.",
      set: [[26,2]] },
    // 3
    { hint: "This 2 needs more shaded cells in its direction.",
      set: [[20,1],[6,1]] },
    // 4
    { hint: "This 1 needs more shaded cells in its direction.",
      set: [[34,1]] },
    // 5
    { hint: "Suppose F1 is a white cell.\nNow G1 and D3 can no longer connect. So F1 is a shaded cell.",
      set: [[5,1]] },
    // 6
    { hint: "Suppose F2 is a white cell.\nNow F1 and D3 can no longer connect. So F2 is a shaded cell.",
      set: [[12,1]] },
    // 7
    { hint: "Suppose E3 is a white cell.\nNow F1 and D3 can no longer connect. So E3 is a shaded cell.",
      set: [[18,1]] },
    // 8
    { hint: "Suppose F3 is a white cell.\nNow F1 and G3 can no longer connect. So F3 is a shaded cell.",
      set: [[19,1]] },
    // 9
    { hint: "No 2×2 block may be all shaded.",
      set: [[11,2]] },
    // 10
    { hint: "Suppose G6 is a white cell.\nNow F1 and G5 can no longer connect. So G6 is a shaded cell.",
      set: [[41,1]] },
    // 11
    { hint: "This 3 already sees its 3 shaded cells.",
      set: [[48,2]] },
    // 12
    { hint: "This 4 needs more shaded cells in its direction.",
      set: [[44,1],[46,1],[47,1]] },
    // 13
    { hint: "No 2×2 block may be all shaded.",
      set: [[37,2]] },
    // 14
    { hint: "This 2 needs more shaded cells in its direction.",
      set: [[36,1]] },
    // 15
    { hint: "Suppose B5 is a white cell.\nNow F1 and B6 can no longer connect. So B5 is a shaded cell.",
      set: [[29,1]] },
    // 16
    { hint: "Suppose F6 is a white cell.\nNow F1 and G5 can no longer connect. So F6 is a shaded cell.",
      set: [[40,1]] },
    // 17
    { hint: "Suppose A7 is a shaded cell.\nNow F1 and A7 can no longer connect. So A7 is a white cell.",
      set: [[42,2]] },
    // 18
    { hint: "Suppose B1 is a white cell.\nThen D1, C1 and A1 are shaded cells, since this 3 needs more shaded cells in its direction.\nNow A1 and C1 can no longer connect. So B1 is a shaded cell.",
      set: [[1,1]] },
    // 19
    { hint: "Suppose B2 is a white cell.\nNow B1 and F1 can no longer connect. So B2 is a shaded cell.",
      set: [[8,1]] },
    // 20
    { hint: "This 1 already sees its 1 shaded cells.",
      set: [[7,2]] },
    // 21
    { hint: "This 1 needs more shaded cells in its direction.",
      set: [[0,1]] },
    // 22
    { hint: "This 3 needs more shaded cells in its direction.",
      set: [[28,1],[21,1]] },
    // 23
    { hint: "No 2×2 block may be all shaded.",
      set: [[22,2]] },
    // 24
    { hint: "Suppose B3 is a white cell.\nNow A1 and F1 can no longer connect. So B3 is a shaded cell.",
      set: [[15,1]] },
    // 25
    { hint: "Suppose C3 is a white cell.\nNow A1 and F1 can no longer connect. So C3 is a shaded cell.",
      set: [[16,1]] },
    // 26
    { hint: "No 2×2 block may be all shaded.",
      set: [[23,2]] },
    // 27
    { hint: "Suppose C5 is a white cell.\nNow A1 and A4 can no longer connect. So C5 is a shaded cell.",
      set: [[30,1]] },
    // 28
    { hint: "Suppose C1 is a white cell.\nThen D1 is a shaded cell, since this 3 needs more shaded cells in its direction.\nNow A1 and D1 can no longer connect. So C1 is a shaded cell.",
      set: [[2,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
