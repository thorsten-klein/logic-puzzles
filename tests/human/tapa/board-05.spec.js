// Tapa, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tapa', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoidGFwYSIsImQiOnsiciI6OSwiYyI6OSwiZyI6Ii4sLiwuLC4sMTMsLiwuLDEyLC4sMTIsLiwuLC4sLiwuLDE0LC4sLiwuLC4sLiwuLDQsLiw2LC4sLiw1LC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sMjQsLiwuLC4sMTQsLiwxLC4sLiwuLC4sLiwuLC4sLiwuLDUsLiwuLDExMywuLDgsLiw1LC4sLiwuLC4sLiwuLC4sLiwuLC4ifX0',
  steps: [
    // 1
    { hint: "Every way to fit the blocks \"1 3\" around this clue shades these cells.",
      set: [[5,1],[13,1],[3,1]] },
    // 2
    { hint: "Every way to fit the blocks \"1 2\" around this clue shades these cells.",
      set: [[17,1],[6,1]] },
    // 3
    { hint: "Every way to fit the blocks \"1 4\" around this clue shades these cells.",
      set: [[23,1],[14,1]] },
    // 4
    { hint: "No way to fit the blocks \"1 3\" around this clue shades these cells.",
      set: [[12,2]] },
    // 5
    { hint: "Every way to fit the blocks \"4\" around this clue shades these cells.",
      set: [[32,1]] },
    // 6
    { hint: "No way to fit the blocks \"4\" around this clue shades these cells.",
      set: [[31,2],[30,2],[21,2]] },
    // 7
    { hint: "Every way to fit the blocks \"6\" around this clue shades these cells.",
      set: [[25,1],[34,1],[33,1]] },
    // 8
    { hint: "No way to fit the blocks \"1 4\" around this clue shades these cells.",
      set: [[16,2]] },
    // 9
    { hint: "Every way to fit the blocks \"1 2\" around this clue shades these cells.",
      set: [[8,1]] },
    // 10
    { hint: "Every way to fit the blocks \"5\" around this clue shades these cells.",
      set: [[18,1],[19,1],[28,1],[37,1],[36,1]] },
    // 11
    { hint: "No way to fit the blocks \"1 2\" around this clue shades these cells.",
      set: [[10,2]] },
    // 12
    { hint: "Every way to fit the blocks \"5\" around this clue shades these cells.",
      set: [[54,1],[55,1],[64,1],[73,1],[72,1]] },
    // 13
    { hint: "Every way to fit the blocks \"2 4\" around this clue shades these cells.",
      set: [[48,1]] },
    // 14
    { hint: "Every way to fit the blocks \"8\" around this clue shades these cells.",
      set: [[58,1],[59,1],[60,1],[69,1],[78,1],[77,1],[76,1],[67,1]] },
    // 15
    { hint: "Every way to fit the blocks \"1 1 3\" around this clue shades these cells.",
      set: [[56,1],[74,1]] },
    // 16
    { hint: "No 2×2 block may be all shaded.",
      set: [[65,2]] },
    // 17
    { hint: "No way to fit the blocks \"1 1 3\" around this clue shades these cells.",
      set: [[57,2],[75,2]] },
    // 18
    { hint: "Every way to fit the blocks \"2 4\" around this clue shades these cells.",
      set: [[39,1]] },
    // 19
    { hint: "No way to fit the blocks \"5\" around this clue shades these cells.",
      set: [[71,2]] },
    // 20
    { hint: "Suppose C1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a shaded cell.",
      set: [[2,1]] },
    // 21
    { hint: "Suppose C2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a shaded cell.",
      set: [[11,1]] },
    // 22
    { hint: "Suppose C3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a shaded cell.",
      set: [[20,1]] },
    // 23
    { hint: "No 2×2 block may be all shaded.",
      set: [[29,2]] },
    // 24
    { hint: "Suppose I3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I3 must be a shaded cell.",
      set: [[26,1]] },
    // 25
    { hint: "No 2×2 block may be all shaded.",
      set: [[35,2]] },
    // 26
    { hint: "Suppose A1 is a shaded cell.\nThen B1 is a white cell, since no way to fit the blocks \"1 2\" around this clue shades these cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 27
    { hint: "Every way to fit the blocks \"1 2\" around this clue shades these cells.",
      set: [[1,1]] },
    // 28
    { hint: "Suppose C5 is a white cell.\nThen B6 is a shaded cell, since every way to fit the blocks \"2 4\" around this clue shades these cells.\nThen A6 is a white cell, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be a shaded cell.",
      set: [[38,1]] },
    // 29
    { hint: "No way to fit the blocks \"2 4\" around this clue shades these cells.",
      set: [[46,2]] },
    // 30
    { hint: "Suppose A6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A6 must be a shaded cell.",
      set: [[45,1]] },
    // 31
    { hint: "Suppose F6 is a white cell.\nThen H6 and H7 are shaded cells, since every way to fit the blocks \"1 4\" around this clue shades these cells.\nNow a rule is broken.\nThat is not possible, so F6 must be a shaded cell.",
      set: [[50,1]] },
    // 32
    { hint: "No 2×2 block may be all shaded.",
      set: [[49,2]] },
    // 33
    { hint: "Suppose E5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a shaded cell.",
      set: [[40,1]] },
    // 34
    { hint: "Suppose I7 is a shaded cell.\nThen H5, I5, H7 and H6 are white cells, since no way to fit the blocks \"1\" around this clue shades these cells.\nNow a rule is broken.\nThat is not possible, so I7 must be a white cell.",
      set: [[62,2]] },
    // 35
    { hint: "Every way to fit the blocks \"5\" around this clue shades these cells.",
      set: [[79,1]] },
    // 36
    { hint: "Suppose I5 is a shaded cell.\nThen H5, H7 and H6 are white cells, since no way to fit the blocks \"1\" around this clue shades these cells.\nNow a rule is broken.\nThat is not possible, so I5 must be a white cell.",
      set: [[44,2]] },
    // 37
    { hint: "Suppose F5 is a white cell.\nThen H7 is a shaded cell, since every way to fit the blocks \"1 4\" around this clue shades these cells.\nThen H5 is a white cell, since no way to fit the blocks \"1\" around this clue shades these cells.\nThen G5 is a shaded cell, since every way to fit the blocks \"1 4\" around this clue shades these cells.\nThen I9 is a white cell, since no way to fit the blocks \"5\" around this clue shades these cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F5 must be a shaded cell.",
      set: [[41,1]] },
    // 38
    { hint: "No 2×2 block may be all shaded.",
      set: [[42,2]] },
    // 39
    { hint: "No way to fit the blocks \"1 4\" around this clue shades these cells.",
      set: [[61,2]] },
    // 40
    { hint: "Every way to fit the blocks \"5\" around this clue shades these cells.",
      set: [[80,1]] },
    // 41
    { hint: "Suppose H5 is a white cell.\nThen H6 is a shaded cell, since every way to fit the blocks \"1 4\" around this clue shades these cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H5 must be a shaded cell.",
      set: [[43,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
