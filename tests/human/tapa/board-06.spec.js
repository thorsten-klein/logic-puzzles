// Tapa, board 06 (size 7, Special rule: no four shaded cells in a row), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tapa', 6, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoidGFwYSIsImQiOnsiciI6NywiYyI6NywiZyI6Ii4sLiwuLC4sLiwuLC4sLiw3LC4sLiwxMiwxMSwwLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLDcsLiwuLC4sLiwuLC4sLiwxMywuLC4sLiwuLDQsLiwuLC4iLCJvIjoibGluZSJ9fQ',
  steps: [
    // 1
    { hint: "No way to fit the blocks \"0\" around this clue shades these cells.",
      set: [[5,2],[6,2],[20,2],[19,2]] },
    // 2
    { hint: "Every way to fit the blocks \"1 1\" around this clue shades these cells.",
      set: [[4,1],[18,1]] },
    // 3
    { hint: "No way to fit the blocks \"1 2\" around this clue shades these cells.",
      set: [[10,2]] },
    // 4
    { hint: "Every way to fit the blocks \"7\" around this clue shades these cells.",
      set: [[24,1],[25,1],[26,1],[33,1],[39,1],[38,1],[31,1]] },
    // 5
    { hint: "No 2×2 block may be all shaded.",
      set: [[17,2]] },
    // 6
    { hint: "Four shaded cells in a row are not allowed.",
      set: [[23,2]] },
    // 7
    { hint: "Four shaded cells in a row are not allowed.",
      set: [[27,2]] },
    // 8
    { hint: "Every way to fit the blocks \"1 2\" around this clue shades these cells.",
      set: [[3,1]] },
    // 9
    { hint: "No way to fit the blocks \"1 3\" around this clue shades these cells.",
      set: [[48,2]] },
    // 10
    { hint: "Every way to fit the blocks \"4\" around this clue shades these cells.",
      set: [[37,1]] },
    // 11
    { hint: "No 2×2 block may be all shaded.",
      set: [[30,2]] },
    // 12
    { hint: "Four shaded cells in a row are not allowed.",
      set: [[36,2]] },
    // 13
    { hint: "Suppose C1 is a white cell.\nNow D1 and E3 can no longer connect. So C1 is a shaded cell.",
      set: [[2,1]] },
    // 14
    { hint: "Four shaded cells in a row are not allowed.",
      set: [[1,2]] },
    // 15
    { hint: "Every way to fit the blocks \"7\" around this clue shades these cells.",
      set: [[0,1],[9,1],[16,1],[15,1],[14,1],[7,1]] },
    // 16
    { hint: "Four shaded cells in a row are not allowed.",
      set: [[21,2]] },
    // 17
    { hint: "Suppose B4 is a white cell.\nNow A1 and E3 can no longer connect. So B4 is a shaded cell.",
      set: [[22,1]] },
    // 18
    { hint: "Suppose A5 is a white cell.\nNow A1 and E3 can no longer connect. So A5 is a shaded cell.",
      set: [[28,1]] },
    // 19
    { hint: "Suppose B5 is a white cell.\nNow A1 and E3 can no longer connect. So B5 is a shaded cell.",
      set: [[29,1]] },
    // 20
    { hint: "Suppose A6 is a white cell.\nNow A1 and E3 can no longer connect. So A6 is a shaded cell.",
      set: [[35,1]] },
    // 21
    { hint: "Suppose A7 is a white cell.\nNow A1 and E3 can no longer connect. So A7 is a shaded cell.",
      set: [[42,1]] },
    // 22
    { hint: "Suppose B7 is a white cell.\nNow A1 and E3 can no longer connect. So B7 is a shaded cell.",
      set: [[43,1]] },
    // 23
    { hint: "Suppose C7 is a white cell.\nNow A1 and E3 can no longer connect. So C7 is a shaded cell.",
      set: [[44,1]] },
    // 24
    { hint: "No way to fit the blocks \"4\" around this clue shades these cells.",
      set: [[46,2]] },
    // 25
    { hint: "Every way to fit the blocks \"1 3\" around this clue shades these cells.",
      set: [[34,1],[41,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
