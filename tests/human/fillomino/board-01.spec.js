// Fillomino, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('fillomino', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiZmlsbG9taW5vIiwiZCI6eyJyIjo0LCJjIjo0LCJnIjoiMDE1MDQwNTAwMzIwMzAwNSJ9fQ',
  steps: [
    // 1
    { hint: "The region of 5 at C1 needs 5 cells. Without D2 it can not reach that many, so D2 belongs to it.",
      set: [[7,5]] },
    // 2
    { hint: "The region of 4 at A2 needs 4 cells. Without A1 it can not reach that many, so A1 belongs to it.",
      set: [[0,4]] },
    // 3
    { hint: "The region of 4 at A1 needs 4 cells. Without A3 it can not reach that many, so A3 belongs to it.",
      set: [[8,4]] },
    // 4
    { hint: "The region of 4 at A1 needs more cells, and B2 is its only way out.",
      set: [[5,4]] },
    // 5
    { hint: "The region of 3 at B3 needs more cells, and B4 is its only way out.",
      set: [[13,3]] },
    // 6
    { hint: "The region of 5 at C1 needs 5 cells. Without D3 it can not reach that many, so D3 belongs to it.",
      set: [[11,5]] },
    // 7
    { hint: "The region of 2 at C3 needs more cells, and C4 is its only way out.",
      set: [[14,2]] },
    // 8
    { hint: "D1 can only hold 1. With 5 it would join a region of the same size next to it and make it too big. For 2, 3, 4, 6, 7, 8 and 9 there is not enough room around it.",
      set: [[3,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
