// Tapa, board 07 (size 7, Special rule: no 2×2 block is all white), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tapa', 7, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoidGFwYSIsImQiOnsiciI6NywiYyI6NywiZyI6Ii4sNCwuLC4sMTEsLiwuLC4sLiwuLC4sLiwyMywuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwxMywuLC4sLiwuLC4sLiwuLC4sLiwyMiwuLDEzLC4sLiwuLC4sLiIsIm8iOiJzcXVhcmVzIn19',
  steps: [
    // 1
    { hint: "Every way to fit the blocks \"4\" around this clue shades these cells.",
      set: [[9,1],[8,1],[7,1]] },
    // 2
    { hint: "Every way to fit the blocks \"2 3\" around this clue shades these cells.",
      set: [[6,1],[18,1]] },
    // 3
    { hint: "Every way to fit the blocks \"2 2\" around this clue shades these cells.",
      set: [[33,1],[34,1],[48,1],[47,1]] },
    // 4
    { hint: "No way to fit the blocks \"2 2\" around this clue shades these cells.",
      set: [[40,2]] },
    // 5
    { hint: "Every way to fit the blocks \"1 3\" around this clue shades these cells.",
      set: [[36,1],[44,1],[42,1]] },
    // 6
    { hint: "Suppose G3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G3 must be a shaded cell.",
      set: [[20,1]] },
    // 7
    { hint: "Suppose E7 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E7 must be a shaded cell.",
      set: [[46,1]] },
    // 8
    { hint: "Suppose A6 is a white cell.\nThen C6 is a shaded cell, since every way to fit the blocks \"1 3\" around this clue shades these cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A6 must be a shaded cell.",
      set: [[35,1]] },
    // 9
    { hint: "No way to fit the blocks \"1 3\" around this clue shades these cells.",
      set: [[37,2]] },
    // 10
    { hint: "Suppose D7 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D7 must be a shaded cell.",
      set: [[45,1]] },
    // 11
    { hint: "Suppose E6 is a white cell.\nThen D4 is a shaded cell, since every way to fit the blocks \"1 3\" around this clue shades these cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be a shaded cell.",
      set: [[39,1]] },
    // 12
    { hint: "No 2×2 block may be all shaded.",
      set: [[38,2]] },
    // 13
    { hint: "No 2×2 block may be all white.",
      set: [[30,1]] },
    // 14
    { hint: "Suppose F1 is a shaded cell.\nThen F3 is a shaded cell, since every way to fit the blocks \"2 3\" around this clue shades these cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a white cell.",
      set: [[5,2]] },
    // 15
    { hint: "No 2×2 block may be all white.",
      set: [[11,1]] },
    // 16
    { hint: "Every way to fit the blocks \"1 1\" around this clue shades these cells.",
      set: [[3,1]] },
    // 17
    { hint: "No way to fit the blocks \"1 1\" around this clue shades these cells.",
      set: [[10,2]] },
    // 18
    { hint: "Every way to fit the blocks \"2 3\" around this clue shades these cells.",
      set: [[13,1]] },
    // 19
    { hint: "No way to fit the blocks \"2 3\" around this clue shades these cells.",
      set: [[19,2]] },
    // 20
    { hint: "Suppose G4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G4 must be a shaded cell.",
      set: [[27,1]] },
    // 21
    { hint: "No 2×2 block may be all shaded.",
      set: [[26,2]] },
    // 22
    { hint: "Suppose A1 is a shaded cell.\nThen C1 is a white cell, since no way to fit the blocks \"4\" around this clue shades these cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 23
    { hint: "Every way to fit the blocks \"4\" around this clue shades these cells.",
      set: [[2,1]] },
    // 24
    { hint: "Suppose C4 is a shaded cell.\nThen D4 is a shaded cell, since every way to fit the blocks \"1 3\" around this clue shades these cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a white cell.",
      set: [[23,2]] },
    // 25
    { hint: "Every way to fit the blocks \"1 3\" around this clue shades these cells.",
      set: [[25,1],[32,1]] },
    // 26
    { hint: "No way to fit the blocks \"1 3\" around this clue shades these cells.",
      set: [[24,2]] },
    // 27
    { hint: "Suppose B5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a shaded cell.",
      set: [[29,1]] },
    // 28
    { hint: "No 2×2 block may be all shaded.",
      set: [[28,2]] },
    // 29
    { hint: "Suppose B4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a shaded cell.",
      set: [[22,1]] },
    // 30
    { hint: "Suppose C3 is a white cell.\nThen D3 is a shaded cell, since no 2×2 block may be all white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a shaded cell.",
      set: [[16,1]] },
    // 31
    { hint: "No 2×2 block may be all shaded.",
      set: [[15,2]] },
    // 32
    { hint: "Suppose A3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a shaded cell.",
      set: [[14,1]] },
    // 33
    { hint: "Suppose D3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a shaded cell.",
      set: [[17,1]] },
    // 34
    { hint: "Suppose A4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a shaded cell.",
      set: [[21,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
