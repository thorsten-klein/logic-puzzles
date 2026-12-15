// Satogaeri, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('satogaeri', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic2F0b2dhZXJpIiwiZCI6eyJyIjo2LCJjIjo2LCJwIjpbWzgsMCwwXSxbMTIsMCwwXSxbMTAsLTEsMF0sWzE5LDIsMF0sWzI2LDEsMF0sWzksMCwwXSxbMjEsMiwwXV0sIngiOiIwMTAxMDAwMDAwMDYwMTAxMDAwNTAyMDYwMTAxMDEwNTA2MDYwMTAxMDEwNTA2MDYwNDA0MDQwNDA2MDYwNDAzMDMwNjA2MDYifX0',
  steps: [
    // 1
    { hint: "The circle at B4 can not go to B2: the circle at A3 ends in the room at A1, and a room holds one circle.\nSo the circle at B4 goes to B6.",
      set: [[3,31]] },
    // 2
    { hint: "The circle at C5 can not go to B5: it would cross the track of the circle at B4.\nThe circle at C5 can not go to C4: the circle at A3 ends in the room at A1, and a room holds one circle.\nThe circle at C5 can not go to C6: the circle at B4 ends in the room at B6, and a room holds one circle.\nSo the circle at C5 goes to D5.",
      set: [[4,27]] },
    // 3
    { hint: "The circle at D4 can not go to D6: it would cross the track of the circle at C5.\nSo the circle at D4 goes to F4.",
      set: [[6,23]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
