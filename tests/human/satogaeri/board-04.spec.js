// Satogaeri, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('satogaeri', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoic2F0b2dhZXJpIiwiZCI6eyJyIjo3LCJjIjo3LCJwIjpbWzIxLDMsMF0sWzIsMCwwXSxbMzcsMywwXSxbNDMsMCwwXSxbNDYsMCwwXSxbNSwwLDBdLFsxMiwzLDBdLFsxMSwxLDBdLFsyMCwwLDBdLFs0OCwwLDBdXSwieCI6IjAwMDAwMTA3MDcwNTA1MDAwMDAxMDIwNzA1MDUwMDAyMDIwMjA2MDYwODAwMDIwMjAyMDIwNjA4MDIwMjAzMDIwMjA2MDYwMzAzMDMwNDA0MDYwNjAzMDMwMzA0MDQwOTA5In19',
  steps: [
    // 1
    { hint: "The circle at F2 goes to F5. It moves exactly 3 cells, and the edge and the other circles block every other way.",
      set: [[6,33]] },
    // 2
    { hint: "The circle at A4 can not go to A7 or D4: it is the only circle that can reach the room at A1.\nSo the circle at A4 goes to A1.",
      set: [[0,0]] },
    // 3
    { hint: "The circle at C6 can not go to F6: the circle at F2 ends in the room at E3, and a room holds one circle.\nSo the circle at C6 goes to C3.",
      set: [[2,16]] },
    // 4
    { hint: "The circle at E2 can not go to D2: the circle at C6 ends in the room at D2, and a room holds one circle.\nThe circle at E2 can not go to E3: the circle at F2 ends in the room at E3, and a room holds one circle.\nSo the circle at E2 goes to E1.",
      set: [[7,4]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
