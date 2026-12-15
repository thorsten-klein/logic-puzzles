// Fillomino, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('fillomino', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiZmlsbG9taW5vIiwiZCI6eyJyIjo3LCJjIjo3LCJnIjoiNDAxMjAzMDA0MDAwMTIyNDUwNDA1NDA1MDUwMDA1MDIyNTE0MDUwMDAzMTA1MDUwMiJ9fQ',
  steps: [
    // 1
    { hint: "The region of 2 at G2 needs more cells, and G1 is its only way out.",
      set: [[6,2]] },
    // 2
    { hint: "The region of 3 at F1 needs more cells, and E1 is its only way out.",
      set: [[4,3]] },
    // 3
    { hint: "The region of 2 at D1 needs more cells, and D2 is its only way out.",
      set: [[10,2]] },
    // 4
    { hint: "The region of 3 at E1 needs more cells, and E2 is its only way out.",
      set: [[11,3]] },
    // 5
    { hint: "The region of 2 at A3 needs more cells, and A2 is its only way out.",
      set: [[7,2]] },
    // 6
    { hint: "The region of 4 at A1 needs more cells, and B1 is its only way out.",
      set: [[1,4]] },
    // 7
    { hint: "The region of 3 at G6 needs more cells, and F6 is its only way out.",
      set: [[40,3]] },
    // 8
    { hint: "The region of 5 at F5 needs more cells, and F4 is its only way out.",
      set: [[26,5]] },
    // 9
    { hint: "The region of 2 at G7 needs more cells, and F7 is its only way out.",
      set: [[47,2]] },
    // 10
    { hint: "The region of 3 at F6 needs more cells, and E6 is its only way out.",
      set: [[39,3]] },
    // 11
    { hint: "The region of 5 at E7 needs more cells, and D7 is its only way out.",
      set: [[45,5]] },
    // 12
    { hint: "The region of 4 at E3 needs 4 cells. Without D3 it can not reach that many, so D3 belongs to it.",
      set: [[17,4]] },
    // 13
    { hint: "The region of 4 at D3 needs 4 cells. Without D4 it can not reach that many, so D4 belongs to it.",
      set: [[24,4]] },
    // 14
    { hint: "The region of 4 at D3 needs more cells, and F3 is its only way out.",
      set: [[19,4]] },
    // 15
    { hint: "The region of 5 at G3 needs more cells, and G4 is its only way out.",
      set: [[27,5]] },
    // 16
    { hint: "The region of 4 at A6 needs 4 cells. Without A5 it can not reach that many, so A5 belongs to it.",
      set: [[28,4]] },
    // 17
    { hint: "C2 can only hold 5. With 1, 2 and 4 it would join a region of the same size next to it and make it too big. For 3, 6, 7, 8 and 9 there is not enough room around it.",
      set: [[9,5]] },
    // 18
    { hint: "C5 can only hold 1. With 2 and 5 it would join a region of the same size next to it and make it too big. For 3, 4, 6, 7, 8 and 9 there is not enough room around it.",
      set: [[30,1]] },
    // 19
    { hint: "The region of 5 at C2 needs more cells, and B4 is its only way out.",
      set: [[22,5]] },
    // 20
    { hint: "The region of 4 at A4 needs more cells, and B6 is its only way out.",
      set: [[36,4]] },
    // 21
    { hint: "B7 can only hold 5. With 1 and 4 it would join a region of the same size next to it and make it too big. For 2, 3, 6, 7, 8 and 9 there is not enough room around it.",
      set: [[43,5]] },
    // 22
    { hint: "D6 can only hold 1. With 2, 3 and 5 it would join a region of the same size next to it and make it too big. For 4, 6, 7, 8 and 9 there is not enough room around it.",
      set: [[38,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
