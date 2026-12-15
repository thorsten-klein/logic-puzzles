// Fillomino, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('fillomino', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiZmlsbG9taW5vIiwiZCI6eyJyIjo0LCJjIjo0LCJnIjoiMDUzMDM1MDAwMDUwMDE0MCJ9fQ',
  steps: [
    // 1
    { hint: "The region of 4 at C4 needs more cells, and D4 is its only way out.",
      set: [[15,4]] },
    // 2
    { hint: "The region of 4 at C4 needs more cells, and D3 is its only way out.",
      set: [[11,4]] },
    // 3
    { hint: "The region of 4 at D3 needs more cells, and D2 is its only way out.",
      set: [[7,4]] },
    // 4
    { hint: "The region of 3 at C1 needs 3 cells. Without C2 it can not reach that many, so C2 belongs to it.",
      set: [[6,3]] },
    // 5
    { hint: "The region of 3 at C1 needs more cells, and D1 is its only way out.",
      set: [[3,3]] },
    // 6
    { hint: "The region of 5 at C3 needs more cells, and B3 is its only way out.",
      set: [[9,5]] },
    // 7
    { hint: "The region of 3 at A2 needs 3 cells. Without A3 it can not reach that many, so A3 belongs to it.",
      set: [[8,3]] },
    // 8
    { hint: "The region of 5 at B1 needs more cells, and A1 is its only way out.",
      set: [[0,5]] },
    // 9
    { hint: "The region of 3 at A2 needs more cells, and A4 is its only way out.",
      set: [[12,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
