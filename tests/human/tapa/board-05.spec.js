// Tapa, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tapa', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoidGFwYSIsImQiOnsiciI6OSwiYyI6OSwiZyI6Ii4sLiwuLC4sLiwuLC4sMSwuLDEsLiwuLDIzLC4sLiwxMTEsLiwuLC4sLiwuLDI0LC4sLiwxMywuLC4sLiwuLDE0LC4sLiwuLC4sLiwuLDMsLiwuLC4sLiwuLDE1LC4sLiwuLC4sLiwuLC4sLiwuLC4sMywuLDcsLiwzMywuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiw1LC4sLiwuLDIyLC4sNSwuIn19',
  steps: [
    // 1
    { hint: "Every way to fit the blocks \"2 3\" around this clue shades these cells.",
      set: [[13,1],[11,1]] },
    // 2
    { hint: "Every way to fit the blocks \"2 4\" around this clue shades these cells.",
      set: [[22,1],[31,1],[30,1],[20,1]] },
    // 3
    { hint: "No way to fit the blocks \"2 3\" around this clue shades these cells.",
      set: [[3,2]] },
    // 4
    { hint: "Every way to fit the blocks \"1 4\" around this clue shades these cells.",
      set: [[37,1]] },
    // 5
    { hint: "Every way to fit the blocks \"3\" around this clue shades these cells.",
      set: [[52,1]] },
    // 6
    { hint: "Every way to fit the blocks \"5\" around this clue shades these cells.",
      set: [[63,1],[64,1],[65,1],[74,1],[72,1]] },
    // 7
    { hint: "Every way to fit the blocks \"3 3\" around this clue shades these cells.",
      set: [[49,1]] },
    // 8
    { hint: "Every way to fit the blocks \"2 2\" around this clue shades these cells.",
      set: [[67,1],[69,1],[78,1],[76,1]] },
    // 9
    { hint: "Every way to fit the blocks \"3 3\" around this clue shades these cells.",
      set: [[47,1]] },
    // 10
    { hint: "No way to fit the blocks \"2 2\" around this clue shades these cells.",
      set: [[68,2]] },
    // 11
    { hint: "Every way to fit the blocks \"5\" around this clue shades these cells.",
      set: [[70,1],[71,1],[80,1]] },
    // 12
    { hint: "Suppose B3 is a white cell.\nNow C2 and E2 can no longer connect. So B3 is a shaded cell.",
      set: [[19,1]] },
    // 13
    { hint: "No 2×2 block may be all shaded.",
      set: [[10,2]] },
    // 14
    { hint: "No way to fit the blocks \"1\" around this clue shades these cells.",
      set: [[0,2],[1,2],[18,2]] },
    // 15
    { hint: "Every way to fit the blocks \"1 4\" around this clue shades these cells.",
      set: [[28,1]] },
    // 16
    { hint: "No way to fit the blocks \"1 4\" around this clue shades these cells.",
      set: [[39,2],[38,2]] },
    // 17
    { hint: "No way to fit the blocks \"3\" around this clue shades these cells.",
      set: [[45,2]] },
    // 18
    { hint: "Every way to fit the blocks \"7\" around this clue shades these cells.",
      set: [[46,1],[56,1],[54,1]] },
    // 19
    { hint: "No way to fit the blocks \"3\" around this clue shades these cells.",
      set: [[27,2]] },
    // 20
    { hint: "Every way to fit the blocks \"3 3\" around this clue shades these cells.",
      set: [[58,1]] },
    // 21
    { hint: "No way to fit the blocks \"3 3\" around this clue shades these cells.",
      set: [[48,2],[66,2]] },
    // 22
    { hint: "Suppose D9 is a white cell.\nNow C2 and E2 can no longer connect. So D9 is a shaded cell.",
      set: [[75,1]] },
    // 23
    { hint: "Suppose F1 is a white cell.\nThen G1 is a shaded cell, since every way to fit the blocks \"1 1 1\" around this clue shades these cells.\nNow G1 and C2 can no longer connect. So F1 is a shaded cell.",
      set: [[5,1]] },
    // 24
    { hint: "Every way to fit the blocks \"1 1 1\" around this clue shades these cells.",
      set: [[23,1]] },
    // 25
    { hint: "No 2×2 block may be all shaded.",
      set: [[14,2]] },
    // 26
    { hint: "No 2×2 block may be all shaded.",
      set: [[32,2]] },
    // 27
    { hint: "No way to fit the blocks \"1 1 1\" around this clue shades these cells.",
      set: [[6,2]] },
    // 28
    { hint: "Every way to fit the blocks \"1 3\" around this clue shades these cells.",
      set: [[25,1],[34,1]] },
    // 29
    { hint: "No way to fit the blocks \"1 1 1\" around this clue shades these cells.",
      set: [[16,2]] },
    // 30
    { hint: "Every way to fit the blocks \"1 3\" around this clue shades these cells.",
      set: [[33,1]] },
    // 31
    { hint: "Every way to fit the blocks \"1 5\" around this clue shades these cells.",
      set: [[43,1],[51,1],[41,1]] },
    // 32
    { hint: "No way to fit the blocks \"1 5\" around this clue shades these cells.",
      set: [[50,2]] },
    // 33
    { hint: "No way to fit the blocks \"3\" around this clue shades these cells.",
      set: [[62,2]] },
    // 34
    { hint: "Suppose E1 is a white cell.\nNow F1 and C2 can no longer connect. So E1 is a shaded cell.",
      set: [[4,1]] },
    // 35
    { hint: "No way to fit the blocks \"2 3\" around this clue shades these cells.",
      set: [[2,2]] },
    // 36
    { hint: "Suppose E5 is a white cell.\nNow E1 and C2 can no longer connect. So E5 is a shaded cell.",
      set: [[40,1]] },
    // 37
    { hint: "Suppose F7 is a white cell.\nNow E1 and H3 can no longer connect. So F7 is a shaded cell.",
      set: [[59,1]] },
    // 38
    { hint: "Suppose G7 is a white cell.\nNow E1 and H3 can no longer connect. So G7 is a shaded cell.",
      set: [[60,1]] },
    // 39
    { hint: "No 2×2 block may be all shaded.",
      set: [[61,2]] },
    // 40
    { hint: "Every way to fit the blocks \"3\" around this clue shades these cells.",
      set: [[44,1]] },
    // 41
    { hint: "No 2×2 block may be all shaded.",
      set: [[35,2]] },
    // 42
    { hint: "Suppose I1 is a shaded cell.\nThen I2 is a white cell, since no way to fit the blocks \"1\" around this clue shades these cells.\nNow E1 and I1 can no longer connect. So I1 is a white cell.",
      set: [[8,2]] },
    // 43
    { hint: "Every way to fit the blocks \"1\" around this clue shades these cells.",
      set: [[17,1]] },
    // 44
    { hint: "Suppose I3 is a white cell.\nNow E1 and I2 can no longer connect. So I3 is a shaded cell.",
      set: [[26,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
