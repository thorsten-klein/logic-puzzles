// Tapa, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tapa', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoidGFwYSIsImQiOnsiciI6NSwiYyI6NSwiZyI6Ii4sLiwuLC4sLiwyLC4sLiw3LC4sMSwuLDEyLC4sLiwuLC4sLiwuLDQsLiwuLC4sLiwuIn19',
  steps: [
    // 1
    { hint: "Every way to fit the blocks \"7\" around this clue shades these cells.",
      set: [[2,1],[3,1],[4,1],[9,1],[14,1],[13,1],[7,1]] },
    // 2
    { hint: "No way to fit the blocks \"1 2\" around this clue shades these cells.",
      set: [[17,2],[16,2],[11,2]] },
    // 3
    { hint: "Every way to fit the blocks \"2\" around this clue shades these cells.",
      set: [[1,1]] },
    // 4
    { hint: "No 2×2 block may be all shaded.",
      set: [[6,2]] },
    // 5
    { hint: "Every way to fit the blocks \"2\" around this clue shades these cells.",
      set: [[0,1]] },
    // 6
    { hint: "Every way to fit the blocks \"1\" around this clue shades these cells.",
      set: [[15,1]] },
    // 7
    { hint: "Every way to fit the blocks \"1 2\" around this clue shades these cells.",
      set: [[18,1]] },
    // 8
    { hint: "Every way to fit the blocks \"4\" around this clue shades these cells.",
      set: [[23,1]] },
    // 9
    { hint: "No way to fit the blocks \"4\" around this clue shades these cells.",
      set: [[24,2]] },
    // 10
    { hint: "Suppose A5 is a white cell.\nNow A1 and A4 can no longer connect. So A5 is a shaded cell.",
      set: [[20,1]] },
    // 11
    { hint: "Suppose B5 is a white cell.\nNow A1 and A4 can no longer connect. So B5 is a shaded cell.",
      set: [[21,1]] },
    // 12
    { hint: "Suppose C5 is a white cell.\nNow A1 and A4 can no longer connect. So C5 is a shaded cell.",
      set: [[22,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
