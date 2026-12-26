// Tapa, board 07 (size 7, Special rule: no 2×2 block is all white), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tapa', 7, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoidGFwYSIsImQiOnsiciI6NywiYyI6NywiZyI6Ii4sNSwuLDEzLC4sLiwyLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLDEyLC4sLiwyNCwuLC4sLiwuLDEzLC4sLiwyNCwuLC4sNiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiIsIm8iOiJzcXVhcmVzIn19',
  steps: [
    // 1
    { hint: "Every way to fit the blocks \"5\" around this clue shades these cells.",
      set: [[2,1],[9,1],[8,1],[7,1],[0,1]] },
    // 2
    { hint: "Every way to fit the blocks \"1 3\" around this clue shades these cells.",
      set: [[4,1],[10,1]] },
    // 3
    { hint: "No way to fit the blocks \"1 3\" around this clue shades these cells.",
      set: [[11,2]] },
    // 4
    { hint: "Every way to fit the blocks \"2\" around this clue shades these cells.",
      set: [[12,1]] },
    // 5
    { hint: "Every way to fit the blocks \"2 4\" around this clue shades these cells.",
      set: [[17,1],[19,1],[26,1],[32,1],[31,1]] },
    // 6
    { hint: "No 2×2 block may be all shaded.",
      set: [[16,2]] },
    // 7
    { hint: "Every way to fit the blocks \"2 4\" around this clue shades these cells.",
      set: [[27,1],[41,1],[39,1]] },
    // 8
    { hint: "No 2×2 block may be all shaded.",
      set: [[20,2]] },
    // 9
    { hint: "No 2×2 block may be all shaded.",
      set: [[38,2]] },
    // 10
    { hint: "Every way to fit the blocks \"1 3\" around this clue shades these cells.",
      set: [[23,1],[24,1]] },
    // 11
    { hint: "No way to fit the blocks \"2 4\" around this clue shades these cells.",
      set: [[18,2]] },
    // 12
    { hint: "Every way to fit the blocks \"6\" around this clue shades these cells.",
      set: [[28,1],[44,1],[43,1],[42,1],[35,1]] },
    // 13
    { hint: "No way to fit the blocks \"1 2\" around this clue shades these cells.",
      set: [[14,2],[15,2]] },
    // 14
    { hint: "No 2×2 block may be all white.",
      set: [[21,1]] },
    // 15
    { hint: "No way to fit the blocks \"1 2\" around this clue shades these cells.",
      set: [[29,2]] },
    // 16
    { hint: "No 2×2 block may be all white.",
      set: [[37,1]] },
    // 17
    { hint: "Suppose F1 is a white cell.\nNow A1 and E1 can no longer connect. So F1 is a shaded cell.",
      set: [[5,1]] },
    // 18
    { hint: "No way to fit the blocks \"2\" around this clue shades these cells.",
      set: [[13,2]] },
    // 19
    { hint: "Suppose G5 is a white cell.\nNow A1 and E1 can no longer connect. So G5 is a shaded cell.",
      set: [[34,1]] },
    // 20
    { hint: "No way to fit the blocks \"2 4\" around this clue shades these cells.",
      set: [[40,2]] },
    // 21
    { hint: "Suppose D7 is a white cell.\nNow A1 and A4 can no longer connect. So D7 is a shaded cell.",
      set: [[45,1]] },
    // 22
    { hint: "Suppose E7 is a white cell.\nNow A1 and E1 can no longer connect. So E7 is a shaded cell.",
      set: [[46,1]] },
    // 23
    { hint: "Suppose F7 is a white cell.\nNow A1 and E1 can no longer connect. So F7 is a shaded cell.",
      set: [[47,1]] },
    // 24
    { hint: "Suppose G7 is a white cell.\nNow A1 and E1 can no longer connect. So G7 is a shaded cell.",
      set: [[48,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
