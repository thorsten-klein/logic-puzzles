// Tapa, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tapa', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoidGFwYSIsImQiOnsiciI6NiwiYyI6NiwiZyI6Ii4sLiw0LDMsLiwyLDMsLiwuLC4sLiwuLC4sLiwuLC4sMTMsLiwuLDYsLiwuLC4sLiwuLC4sLiwuLDUsLiwuLDUsLiwuLC4sLiJ9fQ',
  steps: [
    // 1
    { hint: "Every way to fit the blocks \"4\" around this clue shades these cells.",
      set: [[9,1],[8,1],[7,1],[1,1]] },
    // 2
    { hint: "Every way to fit the blocks \"3\" around this clue shades these cells.",
      set: [[10,1]] },
    // 3
    { hint: "No way to fit the blocks \"3\" around this clue shades these cells.",
      set: [[4,2]] },
    // 4
    { hint: "Every way to fit the blocks \"2\" around this clue shades these cells.",
      set: [[11,1]] },
    // 5
    { hint: "No way to fit the blocks \"3\" around this clue shades these cells.",
      set: [[12,2]] },
    // 6
    { hint: "No way to fit the blocks \"1 3\" around this clue shades these cells.",
      set: [[17,2],[15,2]] },
    // 7
    { hint: "Every way to fit the blocks \"6\" around this clue shades these cells.",
      set: [[14,1],[20,1],[26,1],[25,1],[24,1]] },
    // 8
    { hint: "No 2×2 block may be all shaded.",
      set: [[13,2]] },
    // 9
    { hint: "Every way to fit the blocks \"3\" around this clue shades these cells.",
      set: [[0,1]] },
    // 10
    { hint: "Every way to fit the blocks \"6\" around this clue shades these cells.",
      set: [[18,1]] },
    // 11
    { hint: "Every way to fit the blocks \"5\" around this clue shades these cells.",
      set: [[32,1],[30,1]] },
    // 12
    { hint: "Suppose E4 is a shaded cell.\nThen F4 and D4 are white cells, since no way to fit the blocks \"1 3\" around this clue shades these cells.\nNow a rule is broken.\nThat is not possible, so E4 must be a white cell.",
      set: [[22,2]] },
    // 13
    { hint: "Every way to fit the blocks \"5\" around this clue shades these cells.",
      set: [[35,1],[34,1],[33,1]] },
    // 14
    { hint: "No 2×2 block may be all shaded.",
      set: [[27,2]] },
    // 15
    { hint: "Every way to fit the blocks \"5\" around this clue shades these cells.",
      set: [[23,1],[29,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
