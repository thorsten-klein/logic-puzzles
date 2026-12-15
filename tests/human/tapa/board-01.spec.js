// Tapa, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tapa', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoidGFwYSIsImQiOnsiciI6NSwiYyI6NSwiZyI6Ii4sLiw1LC4sLiwuLC4sLiwuLDMsLiw2LC4sLiwuLC4sLiwuLC4sLiwuLDMsMTEsMywuIn19',
  steps: [
    // 1
    { hint: "Every way to fit the blocks \"5\" around this clue shades these cells.",
      set: [[3,1],[8,1],[7,1],[6,1],[1,1]] },
    // 2
    { hint: "No way to fit the blocks \"3\" around this clue shades these cells.",
      set: [[14,2]] },
    // 3
    { hint: "Every way to fit the blocks \"3\" around this clue shades these cells.",
      set: [[15,1],[16,1]] },
    // 4
    { hint: "Every way to fit the blocks \"1 1\" around this clue shades these cells.",
      set: [[18,1]] },
    // 5
    { hint: "No way to fit the blocks \"1 1\" around this clue shades these cells.",
      set: [[17,2]] },
    // 6
    { hint: "Every way to fit the blocks \"6\" around this clue shades these cells.",
      set: [[5,1],[10,1]] },
    // 7
    { hint: "No 2×2 block may be all shaded.",
      set: [[0,2]] },
    // 8
    { hint: "No way to fit the blocks \"6\" around this clue shades these cells.",
      set: [[12,2]] },
    // 9
    { hint: "Every way to fit the blocks \"3\" around this clue shades these cells.",
      set: [[20,1]] },
    // 10
    { hint: "Every way to fit the blocks \"3\" around this clue shades these cells.",
      set: [[19,1],[24,1]] },
    // 11
    { hint: "Suppose E1 is a shaded cell.\nThen D3 is a white cell, since no way to fit the blocks \"3\" around this clue shades these cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a white cell.",
      set: [[4,2]] },
    // 12
    { hint: "Every way to fit the blocks \"3\" around this clue shades these cells.",
      set: [[13,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
