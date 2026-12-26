// Fillomino, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('fillomino', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZmlsbG9taW5vIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMDAwMDAwMDUyMzAzMDAwNDAyMDAwMDM1MSJ9fQ',
  steps: [
    // 1
    { hint: "The region of 3 at C5 needs more cells, and B5 is its only way out.",
      set: [[21,3]] },
    // 2
    { hint: "The region of 5 at D5 needs more cells, and D4 is its only way out.",
      set: [[18,5]] },
    // 3
    { hint: "The region of 4 at A4 needs 4 cells. Without A3 it can not reach that many, so A3 belongs to it.",
      set: [[10,4]] },
    // 4
    { hint: "The region of 5 at D4 needs 5 cells. Without D3 it can not reach that many, so D3 belongs to it.",
      set: [[13,5]] },
    // 5
    { hint: "The region of 2 at D2 needs more cells, and D1 is its only way out.",
      set: [[3,2]] },
    // 6
    { hint: "The region of 3 at E2 needs 3 cells. Without E3 it can not reach that many, so E3 belongs to it.",
      set: [[14,3]] },
    // 7
    { hint: "The region of 5 at D3 needs 5 cells. Without C3 it can not reach that many, so C3 belongs to it.",
      set: [[12,5]] },
    // 8
    { hint: "The region of 2 at C4 needs more cells, and B4 is its only way out.",
      set: [[16,2]] },
    // 9
    { hint: "The region of 3 at B3 needs more cells, and B2 is its only way out.",
      set: [[6,3]] },
    // 10
    { hint: "The region of 3 at B5 needs more cells, and A5 is its only way out.",
      set: [[20,3]] },
    // 11
    { hint: "The region of 4 at A3 needs more cells, and A2 is its only way out.",
      set: [[5,4]] },
    // 12
    { hint: "The region of 4 at A2 needs more cells, and A1 is its only way out.",
      set: [[0,4]] },
    // 13
    { hint: "The region of 3 at B2 needs more cells, and B1 is its only way out.",
      set: [[1,3]] },
    // 14
    { hint: "C1 can only hold 1. With 2, 3 and 5 it would join a region of the same size next to it and make it too big. For 4, 6, 7, 8 and 9 there is not enough room around it.",
      set: [[2,1]] },
    // 15
    { hint: "E4 can only hold 3. With 1 and 5 it would join a region of the same size next to it and make it too big. For 2, 4, 6, 7, 8 and 9 there is not enough room around it.",
      set: [[19,3]] },
    // 16
    { hint: "E1 can only hold 1. With 2 and 3 it would join a region of the same size next to it and make it too big. For 4, 5, 6, 7, 8 and 9 there is not enough room around it.",
      set: [[4,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
