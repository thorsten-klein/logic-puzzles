// Satogaeri, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('satogaeri', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic2F0b2dhZXJpIiwiZCI6eyJyIjo1LCJjIjo1LCJwIjpbWzE2LDIsMF0sWzIxLDEsMF0sWzEyLDEsMF0sWzE1LDAsMF0sWzExLDAsMF1dLCJ4IjoiMDQwNDA0MDIwMjA0MDQwNDAyMDIwNDA0MDQwMjAyMDMwMTAwMDAwMDAzMDEwMTAwMDAifX0',
  steps: [
    // 1
    { hint: "The circle at B4 goes to D4. It moves exactly 2 cells, and the edge and the other circles block every other way.",
      set: [[0,18]] },
    // 2
    { hint: "The circle at B5 can not go to A5: it is the only circle that can reach the room at B4.\nSo the circle at B5 goes to C5.",
      set: [[1,22]] },
    // 3
    { hint: "The circle at C3 can not go to C4: it would cross the track of the circle at B4.\nThe circle at C3 can not go to C2: it is the only circle that can reach the room at D1.\nSo the circle at C3 goes to D3.",
      set: [[2,13]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
