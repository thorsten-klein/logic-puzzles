// Tapa, board 08 (size 7, Special rule: each shaded cell has a shaded diagonal neighbour), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tapa', 8, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoidGFwYSIsImQiOnsiciI6NywiYyI6NywiZyI6Ii4sLiwuLC4sLiwuLC4sNSwuLC4sLiwyMywuLC4sLiwuLC4sLiwuLC4sLiwuLDIzLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwzLDEsLiwuLC4sLiwxMywuLDEsLiwuLC4sLiwuLC4iLCJvIjoiZGlhZyJ9fQ',
  steps: [
    // 1
    { hint: "Every shaded cell needs a shaded diagonal neighbour.",
      set: [[48,2]] },
    // 2
    { hint: "Every way to fit the blocks \"5\" around this clue shades these cells.",
      set: [[0,1],[1,1],[8,1],[15,1],[14,1]] },
    // 3
    { hint: "Every shaded cell needs a shaded diagonal neighbour.",
      set: [[9,1]] },
    // 4
    { hint: "No 2×2 block may be all shaded.",
      set: [[2,2]] },
    // 5
    { hint: "No 2×2 block may be all shaded.",
      set: [[16,2]] },
    // 6
    { hint: "Every way to fit the blocks \"2 3\" around this clue shades these cells.",
      set: [[30,1]] },
    // 7
    { hint: "Every way to fit the blocks \"3\" around this clue shades these cells.",
      set: [[26,1],[27,1],[33,1]] },
    // 8
    { hint: "No way to fit the blocks \"3\" around this clue shades these cells.",
      set: [[41,2]] },
    // 9
    { hint: "Every way to fit the blocks \"1 3\" around this clue shades these cells.",
      set: [[47,1],[39,1]] },
    // 10
    { hint: "Suppose E5 is a shaded cell.\nThen E4 is a white cell, since no 2×2 block may be all shaded.\nThen E7 is a white cell, since no way to fit the blocks \"1 3\" around this clue shades these cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a white cell.",
      set: [[32,2]] },
    // 11
    { hint: "Every way to fit the blocks \"1 3\" around this clue shades these cells.",
      set: [[46,1]] },
    // 12
    { hint: "Every shaded cell needs a shaded diagonal neighbour.",
      set: [[38,1]] },
    // 13
    { hint: "No 2×2 block may be all shaded.",
      set: [[45,2]] },
    // 14
    { hint: "Suppose B5 is a shaded cell.\nThen A5, B6 and B7 are white cells, since no way to fit the blocks \"1\" around this clue shades these cells.\nNow a rule is broken.\nThat is not possible, so B5 must be a white cell.",
      set: [[29,2]] },
    // 15
    { hint: "Every way to fit the blocks \"2 3\" around this clue shades these cells.",
      set: [[23,1],[21,1]] },
    // 16
    { hint: "No way to fit the blocks \"2 3\" around this clue shades these cells.",
      set: [[28,2]] },
    // 17
    { hint: "Suppose D4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a shaded cell.",
      set: [[24,1]] },
    // 18
    { hint: "No 2×2 block may be all shaded.",
      set: [[31,2]] },
    // 19
    { hint: "Suppose B6 is a shaded cell.\nThen B7 is a white cell, since no way to fit the blocks \"1\" around this clue shades these cells.\nThen C6 is a white cell, since every shaded cell needs a shaded diagonal neighbour.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B6 must be a white cell.",
      set: [[36,2]] },
    // 20
    { hint: "Every way to fit the blocks \"1\" around this clue shades these cells.",
      set: [[43,1]] },
    // 21
    { hint: "Every shaded cell needs a shaded diagonal neighbour.",
      set: [[37,1]] },
    // 22
    { hint: "Suppose C7 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C7 must be a shaded cell.",
      set: [[44,1]] },
    // 23
    { hint: "Suppose D2 is a white cell.\nThen E1 and E3 are shaded cells, since every way to fit the blocks \"2 3\" around this clue shades these cells.\nThen F2 is a shaded cell, since every shaded cell needs a shaded diagonal neighbour.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a shaded cell.",
      set: [[10,1]] },
    // 24
    { hint: "Suppose F1 is a white cell.\nThen D1 and F3 are shaded cells, since every way to fit the blocks \"2 3\" around this clue shades these cells.\nThen G3 is a white cell, since no 2×2 block may be all shaded.\nThen E3 is a shaded cell, since every shaded cell needs a shaded diagonal neighbour.\nThen E4 is a white cell, since no 2×2 block may be all shaded.\nThen D3 is a white cell, since no way to fit the blocks \"2 3\" around this clue shades these cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a shaded cell.",
      set: [[5,1]] },
    // 25
    { hint: "Every shaded cell needs a shaded diagonal neighbour.",
      set: [[13,1]] },
    // 26
    { hint: "Suppose G1 is a shaded cell.\nThen F2 is a white cell, since no 2×2 block may be all shaded.\nNow a rule is broken at G1 and F2: Every shaded cell needs a shaded diagonal neighbour.\nThat is not possible, so G1 must be a white cell.",
      set: [[6,2]] },
    // 27
    { hint: "Suppose D1 is a shaded cell.\nThen F2 is a shaded cell, since every way to fit the blocks \"2 3\" around this clue shades these cells.\nNow a rule is broken at D2, C1, E1, C3 and E3: Every shaded cell needs a shaded diagonal neighbour.\nThat is not possible, so D1 must be a white cell.",
      set: [[3,2]] },
    // 28
    { hint: "Every way to fit the blocks \"2 3\" around this clue shades these cells.",
      set: [[17,1]] },
    // 29
    { hint: "Suppose E3 is a shaded cell.\nThen E4 is a white cell, since no 2×2 block may be all shaded.\nThen F3 is a white cell, since no way to fit the blocks \"2 3\" around this clue shades these cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a white cell.",
      set: [[18,2]] },
    // 30
    { hint: "Every shaded cell needs a shaded diagonal neighbour.",
      set: [[4,1]] },
    // 31
    { hint: "Every shaded cell needs a shaded diagonal neighbour.",
      set: [[20,1]] },
    // 32
    { hint: "No 2×2 block may be all shaded.",
      set: [[19,2]] },
    // 33
    { hint: "Every way to fit the blocks \"2 3\" around this clue shades these cells.",
      set: [[12,1]] },
    // 34
    { hint: "Suppose E4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a shaded cell.",
      set: [[25,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
