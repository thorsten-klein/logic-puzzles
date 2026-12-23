// Tapa, board 06 (size 7, Special rule: no four shaded cells in a row), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tapa', 6, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoidGFwYSIsImQiOnsiciI6NywiYyI6NywiZyI6Ii4sLiwuLC4sMTEsLiwuLDEyLC4sLiwuLC4sLiwuLC4sMTEyLC4sLiwyMywuLC4sLiwuLC4sLiwuLC4sNSwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLDMsLiwuLDEyLC4iLCJvIjoibGluZSJ9fQ',
  steps: [
    // 1
    { hint: "Every way to fit the blocks \"1 2\" around this clue shades these cells.",
      set: [[1,1],[14,1]] },
    // 2
    { hint: "Every way to fit the blocks \"5\" around this clue shades these cells.",
      set: [[19,1],[20,1],[34,1],[33,1],[26,1]] },
    // 3
    { hint: "Four shaded cells in a row are not allowed.",
      set: [[12,2]] },
    // 4
    { hint: "Four shaded cells in a row are not allowed.",
      set: [[40,2]] },
    // 5
    { hint: "Every way to fit the blocks \"2 3\" around this clue shades these cells.",
      set: [[10,1]] },
    // 6
    { hint: "Every way to fit the blocks \"1 1\" around this clue shades these cells.",
      set: [[5,1]] },
    // 7
    { hint: "No way to fit the blocks \"1 1\" around this clue shades these cells.",
      set: [[11,2],[3,2]] },
    // 8
    { hint: "Every way to fit the blocks \"2 3\" around this clue shades these cells.",
      set: [[17,1]] },
    // 9
    { hint: "Every way to fit the blocks \"3\" around this clue shades these cells.",
      set: [[37,1]] },
    // 10
    { hint: "Suppose G1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G1 must be a shaded cell.",
      set: [[6,1]] },
    // 11
    { hint: "Suppose G2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G2 must be a shaded cell.",
      set: [[13,1]] },
    // 12
    { hint: "Suppose A4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a shaded cell.",
      set: [[21,1]] },
    // 13
    { hint: "No way to fit the blocks \"1 1 2\" around this clue shades these cells.",
      set: [[22,2]] },
    // 14
    { hint: "Suppose A5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a shaded cell.",
      set: [[28,1]] },
    // 15
    { hint: "Four shaded cells in a row are not allowed.",
      set: [[35,2]] },
    // 16
    { hint: "Suppose B5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a shaded cell.",
      set: [[29,1]] },
    // 17
    { hint: "Suppose A1 is a white cell.\nThen B2 is a shaded cell, since every way to fit the blocks \"1 2\" around this clue shades these cells.\nThen C2 is a white cell, since no way to fit the blocks \"1 1 2\" around this clue shades these cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a shaded cell.",
      set: [[0,1]] },
    // 18
    { hint: "No way to fit the blocks \"1 2\" around this clue shades these cells.",
      set: [[8,2]] },
    // 19
    { hint: "Every way to fit the blocks \"1 1 2\" around this clue shades these cells.",
      set: [[9,1],[23,1]] },
    // 20
    { hint: "No 2×2 block may be all shaded.",
      set: [[16,2]] },
    // 21
    { hint: "Suppose C1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a shaded cell.",
      set: [[2,1]] },
    // 22
    { hint: "Suppose D4 is a white cell.\nThen E4 is a shaded cell, since every way to fit the blocks \"2 3\" around this clue shades these cells.\nThen E5 is a white cell, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a shaded cell.",
      set: [[24,1]] },
    // 23
    { hint: "Four shaded cells in a row are not allowed.",
      set: [[31,2]] },
    // 24
    { hint: "Four shaded cells in a row are not allowed.",
      set: [[25,2]] },
    // 25
    { hint: "Suppose C5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be a shaded cell.",
      set: [[30,1]] },
    // 26
    { hint: "No 2×2 block may be all shaded.",
      set: [[36,2]] },
    // 27
    { hint: "Every way to fit the blocks \"3\" around this clue shades these cells.",
      set: [[38,1],[45,1]] },
    // 28
    { hint: "No way to fit the blocks \"3\" around this clue shades these cells.",
      set: [[43,2]] },
    // 29
    { hint: "Suppose E5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a shaded cell.",
      set: [[32,1]] },
    // 30
    { hint: "Suppose A7 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A7 must be a white cell.",
      set: [[42,2]] },
    // 31
    { hint: "Suppose E6 is a white cell.\nThen G6, G7 and E7 are shaded cells, since every way to fit the blocks \"1 2\" around this clue shades these cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be a shaded cell.",
      set: [[39,1]] },
    // 32
    { hint: "No 2×2 block may be all shaded.",
      set: [[46,2]] },
    // 33
    { hint: "Every way to fit the blocks \"1 2\" around this clue shades these cells.",
      set: [[41,1],[48,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
