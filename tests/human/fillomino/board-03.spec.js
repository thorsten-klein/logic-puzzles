// Fillomino, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('fillomino', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZmlsbG9taW5vIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMzA1MzEyMDUwMDAwNTAwNTQwMDE1MDUwMDMwNTEwMDIzMDMwIn19',
  steps: [
    // 1
    { hint: "The region of 3 at D1 needs more cells, and D2 is its only way out.",
      set: [[9,3]] },
    // 2
    { hint: "The region of 2 at F1 needs more cells, and F2 is its only way out.",
      set: [[11,2]] },
    // 3
    { hint: "The region of 2 at B6 needs more cells, and A6 is its only way out.",
      set: [[30,2]] },
    // 4
    { hint: "The region of 3 at A1 needs 3 cells. Without A2 it can not reach that many, so A2 belongs to it.",
      set: [[6,3]] },
    // 5
    { hint: "The region of 3 at A1 needs more cells, and B1 is its only way out.",
      set: [[1,3]] },
    // 6
    { hint: "The region of 5 at C1 needs more cells, and C2 is its only way out.",
      set: [[8,5]] },
    // 7
    { hint: "The region of 3 at D1 needs more cells, and E2 is its only way out.",
      set: [[10,3]] },
    // 8
    { hint: "The region of 4 at E3 needs more cells, and F3 is its only way out.",
      set: [[17,4]] },
    // 9
    { hint: "The region of 4 at E3 needs more cells, and F4 is its only way out.",
      set: [[23,4]] },
    // 10
    { hint: "The region of 4 at E3 needs more cells, and F5 is its only way out.",
      set: [[29,4]] },
    // 11
    { hint: "The region of 5 at E4 needs more cells, and D4 is its only way out.",
      set: [[21,5]] },
    // 12
    { hint: "The region of 5 at A3 needs 5 cells. Without B3 it can not reach that many, so B3 belongs to it.",
      set: [[13,5]] },
    // 13
    { hint: "The region of 3 at E6 needs 3 cells. Without D6 it can not reach that many, so D6 belongs to it.",
      set: [[33,3]] },
    // 14
    { hint: "C3 can only hold 1. With 5 it would join a region of the same size next to it and make it too big. For 2, 3, 4, 6, 7, 8 and 9 there is not enough room around it.",
      set: [[14,1]] },
    // 15
    { hint: "C5 can only hold 1. With 3 and 5 it would join a region of the same size next to it and make it too big. For 2, 4, 6, 7, 8 and 9 there is not enough room around it.",
      set: [[26,1]] },
    // 16
    { hint: "The region of 3 at B5 needs more cells, and A5 is its only way out.",
      set: [[24,3]] },
    // 17
    { hint: "The region of 3 at A5 needs more cells, and A4 is its only way out.",
      set: [[18,3]] },
    // 18
    { hint: "F6 can only hold 1. With 3 and 4 it would join a region of the same size next to it and make it too big. For 2, 5, 6, 7, 8 and 9 there is not enough room around it.",
      set: [[35,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
