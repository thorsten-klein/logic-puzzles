// Tapa, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tapa', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoidGFwYSIsImQiOnsiciI6NiwiYyI6NiwiZyI6Ii4sLiwuLC4sNCwuLC4sNiwuLC4sLiwuLC4sLiwuLC4sLiw0LDQsLiwuLC4sLiwuLC4sLiwuLDIzLC4sMywyLC4sLiwuLC4sLiJ9fQ',
  steps: [
    // 1
    { hint: "Every way to fit the blocks \"4\" around this clue shades these cells.",
      set: [[11,1],[10,1],[9,1]] },
    // 2
    { hint: "Every way to fit the blocks \"4\" around this clue shades these cells.",
      set: [[22,1],[16,1]] },
    // 3
    { hint: "No 2×2 block may be all shaded.",
      set: [[15,2]] },
    // 4
    { hint: "No way to fit the blocks \"4\" around this clue shades these cells.",
      set: [[23,2]] },
    // 5
    { hint: "Every way to fit the blocks \"4\" around this clue shades these cells.",
      set: [[13,1],[19,1],[25,1]] },
    // 6
    { hint: "Every way to fit the blocks \"3\" around this clue shades these cells.",
      set: [[34,1],[28,1]] },
    // 7
    { hint: "Every way to fit the blocks \"2 3\" around this clue shades these cells.",
      set: [[26,1]] },
    // 8
    { hint: "No 2×2 block may be all shaded.",
      set: [[20,2]] },
    // 9
    { hint: "Every way to fit the blocks \"2 3\" around this clue shades these cells.",
      set: [[32,1]] },
    // 10
    { hint: "No 2×2 block may be all shaded.",
      set: [[31,2]] },
    // 11
    { hint: "No way to fit the blocks \"2 3\" around this clue shades these cells.",
      set: [[21,2],[33,2]] },
    // 12
    { hint: "No way to fit the blocks \"3\" around this clue shades these cells.",
      set: [[35,2]] },
    // 13
    { hint: "Every way to fit the blocks \"2\" around this clue shades these cells.",
      set: [[24,1]] },
    // 14
    { hint: "No way to fit the blocks \"4\" around this clue shades these cells.",
      set: [[12,2]] },
    // 15
    { hint: "Every way to fit the blocks \"6\" around this clue shades these cells.",
      set: [[0,1],[1,1],[2,1],[8,1],[14,1]] },
    // 16
    { hint: "No 2×2 block may be all shaded.",
      set: [[3,2]] },
    // 17
    { hint: "Every way to fit the blocks \"4\" around this clue shades these cells.",
      set: [[5,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
