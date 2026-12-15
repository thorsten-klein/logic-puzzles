// Satogaeri, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('satogaeri', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoic2F0b2dhZXJpIiwiZCI6eyJyIjo0LCJjIjo0LCJwIjpbWzMsMCwwXSxbMSwwLDBdLFsxMiwzLDBdXSwieCI6IjAxMDEwMTAwMDEwMTAwMDAwMTAwMDAwMDAwMDAwMjAyIn19',
  steps: [
    // 1
    { hint: "The circle at A4 can not go to A1: the circle at B1 ends in the room at A1, and a room holds one circle.\nSo the circle at A4 goes to D4.",
      set: [[2,15]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
