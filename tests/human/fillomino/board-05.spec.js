// Fillomino, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('fillomino', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiZmlsbG9taW5vIiwiZCI6eyJyIjo4LCJjIjo4LCJnIjoiMTAwNDE1NTA1NTE0MDA1MTE1NDQ1MjUyMDAzNTU1NDA0MzUwMzQ0MDAyNTMwMTMyMDAwMDUyMDAwMDMzMTAwMCJ9fQ',
  steps: [
    // 1
    { hint: "The region of 2 at F3 needs more cells, and F2 is its only way out.",
      set: [[13,2]] },
    // 2
    { hint: "The region of 5 at F1 needs more cells, and H1 is its only way out.",
      set: [[7,5]] },
    // 3
    { hint: "The region of 2 at H3 needs more cells, and H4 is its only way out.",
      set: [[31,2]] },
    // 4
    { hint: "The region of 3 at C4 needs more cells, and B4 is its only way out.",
      set: [[25,3]] },
    // 5
    { hint: "The region of 5 at A2 needs more cells, and B1 is its only way out.",
      set: [[1,5]] },
    // 6
    { hint: "The region of 5 at B1 needs more cells, and C1 is its only way out.",
      set: [[2,5]] },
    // 7
    { hint: "The region of 4 at G4 needs more cells, and H5 is its only way out.",
      set: [[39,4]] },
    // 8
    { hint: "The region of 3 at G6 needs more cells, and G7 is its only way out.",
      set: [[54,3]] },
    // 9
    { hint: "The region of 2 at H6 needs more cells, and H7 is its only way out.",
      set: [[55,2]] },
    // 10
    { hint: "The region of 3 at G6 needs more cells, and G8 is its only way out.",
      set: [[62,3]] },
    // 11
    { hint: "The region of 2 at F7 needs more cells, and F8 is its only way out.",
      set: [[61,2]] },
    // 12
    { hint: "The region of 4 at A5 needs 4 cells. Without A6 it can not reach that many, so A6 belongs to it.",
      set: [[40,4]] },
    // 13
    { hint: "The region of 2 at B6 needs more cells, and B7 is its only way out.",
      set: [[49,2]] },
    // 14
    { hint: "The region of 4 at A5 needs 4 cells. Without A7 it can not reach that many, so A7 belongs to it.",
      set: [[48,4]] },
    // 15
    { hint: "The region of 5 at E7 needs 5 cells. Without D7 it can not reach that many, so D7 belongs to it.",
      set: [[51,5]] },
    // 16
    { hint: "The region of 5 at D7 needs 5 cells. Without C7 it can not reach that many, so C7 belongs to it.",
      set: [[50,5]] },
    // 17
    { hint: "The region of 3 at C8 needs more cells, and B8 is its only way out.",
      set: [[57,3]] },
    // 18
    { hint: "E2 can only hold 5. With 1, 2 and 4 it would join a region of the same size next to it and make it too big. For 3, 6, 7, 8 and 9 there is not enough room around it.",
      set: [[12,5]] },
    // 19
    { hint: "A4 can only hold 4. With 1 and 3 it would join a region of the same size next to it and make it too big. For 2, 5, 6, 7, 8 and 9 there is not enough room around it.",
      set: [[24,4]] },
    // 20
    { hint: "E6 can only hold 3. With 1 and 5 it would join a region of the same size next to it and make it too big. For 2, 4, 6, 7, 8 and 9 there is not enough room around it.",
      set: [[44,3]] },
    // 21
    { hint: "D5 can only hold 1. With 3 and 5 it would join a region of the same size next to it and make it too big. For 2, 4, 6, 7, 8 and 9 there is not enough room around it.",
      set: [[35,1]] },
    // 22
    { hint: "A8 can only hold 1. With 3 and 4 it would join a region of the same size next to it and make it too big. For 2, 5, 6, 7, 8 and 9 there is not enough room around it.",
      set: [[56,1]] },
    // 23
    { hint: "H8 can only hold 1. With 2 and 3 it would join a region of the same size next to it and make it too big. For 4, 5, 6, 7, 8 and 9 there is not enough room around it.",
      set: [[63,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
