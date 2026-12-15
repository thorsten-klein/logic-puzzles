// Tapa, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tapa', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoidGFwYSIsImQiOnsiciI6OCwiYyI6OCwiZyI6Ii4sNSwuLC4sMTExLC4sLiwuLC4sLiwuLC4sLiwuLC4sMywuLDgsLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sNywuLC4sLiwuLC4sMywuLC4sLiwuLC4sMTEsLiwuLC4sLiwuLC4sMjIsMTQsLiwuLC4sLiwxMywuLC4sLiwuLC4sLiwuLC4ifX0',
  steps: [
    // 1
    { hint: "Every way to fit the blocks \"5\" around this clue shades these cells.",
      set: [[2,1],[10,1],[9,1],[8,1],[0,1]] },
    // 2
    { hint: "Every way to fit the blocks \"1 1 1\" around this clue shades these cells.",
      set: [[5,1],[12,1],[3,1]] },
    // 3
    { hint: "No 2×2 block may be all shaded.",
      set: [[11,2]] },
    // 4
    { hint: "No way to fit the blocks \"1 1 1\" around this clue shades these cells.",
      set: [[13,2]] },
    // 5
    { hint: "Every way to fit the blocks \"3\" around this clue shades these cells.",
      set: [[14,1]] },
    // 6
    { hint: "Every way to fit the blocks \"8\" around this clue shades these cells.",
      set: [[18,1],[26,1],[25,1],[24,1],[16,1]] },
    // 7
    { hint: "Every way to fit the blocks \"2 2\" around this clue shades these cells.",
      set: [[40,1],[57,1]] },
    // 8
    { hint: "Every way to fit the blocks \"1 4\" around this clue shades these cells.",
      set: [[41,1],[51,1],[59,1],[58,1]] },
    // 9
    { hint: "No way to fit the blocks \"1 1\" around this clue shades these cells.",
      set: [[33,2],[34,2],[35,2],[43,2]] },
    // 10
    { hint: "No way to fit the blocks \"2 2\" around this clue shades these cells.",
      set: [[56,2],[48,2]] },
    // 11
    { hint: "Every way to fit the blocks \"1 3\" around this clue shades these cells.",
      set: [[47,1],[63,1],[54,1]] },
    // 12
    { hint: "Suppose E3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a shaded cell.",
      set: [[20,1]] },
    // 13
    { hint: "Suppose A5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a shaded cell.",
      set: [[32,1]] },
    // 14
    { hint: "Suppose G6 is a shaded cell.\nThen G8 is a white cell, since no way to fit the blocks \"1 3\" around this clue shades these cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G6 must be a white cell.",
      set: [[46,2]] },
    // 15
    { hint: "Every way to fit the blocks \"1 3\" around this clue shades these cells.",
      set: [[62,1]] },
    // 16
    { hint: "Suppose G1 is a white cell.\nThen H3 and G3 are shaded cells, since every way to fit the blocks \"3\" around this clue shades these cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G1 must be a shaded cell.",
      set: [[6,1]] },
    // 17
    { hint: "No way to fit the blocks \"3\" around this clue shades these cells.",
      set: [[23,2]] },
    // 18
    { hint: "Every way to fit the blocks \"7\" around this clue shades these cells.",
      set: [[21,1],[22,1],[31,1],[39,1],[38,1],[37,1],[29,1]] },
    // 19
    { hint: "No 2×2 block may be all shaded.",
      set: [[28,2]] },
    // 20
    { hint: "No way to fit the blocks \"3\" around this clue shades these cells.",
      set: [[7,2]] },
    // 21
    { hint: "Every way to fit the blocks \"3\" around this clue shades these cells.",
      set: [[45,1]] },
    // 22
    { hint: "No way to fit the blocks \"3\" around this clue shades these cells.",
      set: [[27,2],[44,2]] },
    // 23
    { hint: "Suppose D3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a shaded cell.",
      set: [[19,1]] },
    // 24
    { hint: "Suppose F7 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F7 must be a shaded cell.",
      set: [[53,1]] },
    // 25
    { hint: "No 2×2 block may be all shaded.",
      set: [[61,2]] },
    // 26
    { hint: "Suppose E7 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E7 must be a shaded cell.",
      set: [[52,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
