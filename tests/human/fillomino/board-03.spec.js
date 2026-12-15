// Fillomino, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('fillomino', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZmlsbG9taW5vIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMDM0MDEwMjAwNDA1MjM1NDAwMDU1NTQxMDMyMDAwMDIxMDQwIn19',
  steps: [
    // 1
    { hint: "The region of 3 at B3 needs more cells, and B2 is its only way out.",
      set: [[7,3]] },
    // 2
    { hint: "The region of 3 at B5 needs more cells, and A5 is its only way out.",
      set: [[24,3]] },
    // 3
    { hint: "The region of 2 at C5 needs more cells, and D5 is its only way out.",
      set: [[27,2]] },
    // 4
    { hint: "The region of 2 at B6 needs more cells, and A6 is its only way out.",
      set: [[30,2]] },
    // 5
    { hint: "The region of 3 at A5 needs more cells, and A4 is its only way out.",
      set: [[18,3]] },
    // 6
    { hint: "The region of 5 at C3 needs more cells, and C2 is its only way out.",
      set: [[8,5]] },
    // 7
    { hint: "The region of 4 at C1 needs more cells, and D1 is its only way out.",
      set: [[3,4]] },
    // 8
    { hint: "The region of 5 at F2 needs 5 cells. Without F1 it can not reach that many, so F1 belongs to it.",
      set: [[5,5]] },
    // 9
    { hint: "The region of 5 at F1 needs 5 cells. Without F3 it can not reach that many, so F3 belongs to it.",
      set: [[17,5]] },
    // 10
    { hint: "The region of 5 at F1 needs 5 cells. Without E2 it can not reach that many, so E2 belongs to it.",
      set: [[10,5]] },
    // 11
    { hint: "The region of 5 at F1 needs more cells, and E3 is its only way out.",
      set: [[16,5]] },
    // 12
    { hint: "The region of 4 at E4 needs more cells, and E5 is its only way out.",
      set: [[28,4]] },
    // 13
    { hint: "A1 can only hold 1. With 2 and 3 it would join a region of the same size next to it and make it too big. For 4, 5, 6, 7, 8 and 9 there is not enough room around it.",
      set: [[0,1]] },
    // 14
    { hint: "D6 can only hold 4. With 1 and 2 it would join a region of the same size next to it and make it too big. For 3, 5, 6, 7, 8 and 9 there is not enough room around it.",
      set: [[33,4]] },
    // 15
    { hint: "F5 can only hold 2. With 1 and 4 it would join a region of the same size next to it and make it too big. For 3, 5, 6, 7, 8 and 9 there is not enough room around it.",
      set: [[29,2]] },
    // 16
    { hint: "The region of 2 at F5 needs more cells, and F6 is its only way out.",
      set: [[35,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
