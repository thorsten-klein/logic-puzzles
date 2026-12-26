// Tapa, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tapa', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoidGFwYSIsImQiOnsiciI6NywiYyI6NywiZyI6Ii4sLiwuLC4sLiwuLC4sLiwzLDIsLiw2LC4sNSwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLDMsLiw2LC4sLiwxNCwuLC4sLiwuLC4sLiwuLC4sLiwzLC4sLiwzLC4sLiwxIn19',
  steps: [
    // 1
    { hint: "Every way to fit the blocks \"5\" around this clue shades these cells.",
      set: [[5,1],[6,1],[20,1],[19,1],[12,1]] },
    // 2
    { hint: "Every way to fit the blocks \"3\" around this clue shades these cells.",
      set: [[26,1]] },
    // 3
    { hint: "No way to fit the blocks \"3\" around this clue shades these cells.",
      set: [[34,2],[33,2]] },
    // 4
    { hint: "Every way to fit the blocks \"1 4\" around this clue shades these cells.",
      set: [[31,1]] },
    // 5
    { hint: "Every way to fit the blocks \"3\" around this clue shades these cells.",
      set: [[35,1],[36,1],[43,1]] },
    // 6
    { hint: "Every way to fit the blocks \"3\" around this clue shades these cells.",
      set: [[38,1]] },
    // 7
    { hint: "Every way to fit the blocks \"1 4\" around this clue shades these cells.",
      set: [[39,1]] },
    // 8
    { hint: "No way to fit the blocks \"1 4\" around this clue shades these cells.",
      set: [[25,2]] },
    // 9
    { hint: "No way to fit the blocks \"3\" around this clue shades these cells.",
      set: [[44,2]] },
    // 10
    { hint: "Suppose D1 is a shaded cell.\nThen B1, D3, C3 and B3 are white cells, since no way to fit the blocks \"2\" around this clue shades these cells.\nNow D1 and D5 can no longer connect. So D1 is a white cell.",
      set: [[3,2]] },
    // 11
    { hint: "Every way to fit the blocks \"6\" around this clue shades these cells.",
      set: [[18,1],[17,1]] },
    // 12
    { hint: "No way to fit the blocks \"2\" around this clue shades these cells.",
      set: [[1,2],[2,2],[15,2]] },
    // 13
    { hint: "Every way to fit the blocks \"3\" around this clue shades these cells.",
      set: [[0,1],[14,1],[7,1]] },
    // 14
    { hint: "No way to fit the blocks \"3\" around this clue shades these cells.",
      set: [[16,2]] },
    // 15
    { hint: "Every way to fit the blocks \"2\" around this clue shades these cells.",
      set: [[10,1]] },
    // 16
    { hint: "No way to fit the blocks \"6\" around this clue shades these cells.",
      set: [[4,2]] },
    // 17
    { hint: "Suppose A4 is a white cell.\nNow A1 and F1 can no longer connect. So A4 is a shaded cell.",
      set: [[21,1]] },
    // 18
    { hint: "Every way to fit the blocks \"6\" around this clue shades these cells.",
      set: [[28,1]] },
    // 19
    { hint: "Suppose D4 is a white cell.\nNow A1 and F1 can no longer connect. So D4 is a shaded cell.",
      set: [[24,1]] },
    // 20
    { hint: "No way to fit the blocks \"1 4\" around this clue shades these cells.",
      set: [[40,2]] },
    // 21
    { hint: "Suppose G6 is a shaded cell.\nNow A1 and G6 can no longer connect. So G6 is a white cell.",
      set: [[41,2]] },
    // 22
    { hint: "Every way to fit the blocks \"1\" around this clue shades these cells.",
      set: [[47,1]] },
    // 23
    { hint: "Suppose E7 is a white cell.\nNow A1 and F7 can no longer connect. So E7 is a shaded cell.",
      set: [[46,1]] },
    // 24
    { hint: "No way to fit the blocks \"3\" around this clue shades these cells.",
      set: [[37,2]] },
    // 25
    { hint: "Every way to fit the blocks \"6\" around this clue shades these cells.",
      set: [[22,1],[23,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
