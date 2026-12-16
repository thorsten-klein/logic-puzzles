// Fillomino, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('fillomino', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZmlsbG9taW5vIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiNTUxMDAwMDA0MDA0MDMxMDA0NTAxMDAwNSJ9fQ',
  steps: [
    // 1
    { hint: "The region of 3 at D3 needs more cells, and C3 is its only way out.",
      set: [[12,3]] },
    // 2
    { hint: "The region of 3 at C3 needs more cells, and C2 is its only way out.",
      set: [[7,3]] },
    // 3
    { hint: "The region of 5 at A1 needs 5 cells. Without A2 it can not reach that many, so A2 belongs to it.",
      set: [[5,5]] },
    // 4
    { hint: "The region of 5 at A1 needs 5 cells. Without A3 it can not reach that many, so A3 belongs to it.",
      set: [[10,5]] },
    // 5
    { hint: "The region of 4 at D2 needs 4 cells. Without D1 it can not reach that many, so D1 belongs to it.",
      set: [[3,4]] },
    // 6
    { hint: "The region of 4 at D1 needs 4 cells. Without E1 it can not reach that many, so E1 belongs to it.",
      set: [[4,4]] },
    // 7
    { hint: "The region of 4 at D1 needs more cells, and E2 is its only way out.",
      set: [[9,4]] },
    // 8
    { hint: "The region of 4 at B3 needs 4 cells. Without B4 it can not reach that many, so B4 belongs to it.",
      set: [[16,4]] },
    // 9
    { hint: "The region of 5 at D4 needs 5 cells. Without D5 it can not reach that many, so D5 belongs to it.",
      set: [[23,5]] },
    // 10
    { hint: "The region of 5 at D4 needs 5 cells. Without C5 it can not reach that many, so C5 belongs to it.",
      set: [[22,5]] },
    // 11
    { hint: "E4 can only hold 5. With 1 it would join a region of the same size next to it and make it too big. For 2, 3, 4, 6, 7, 8 and 9 there is not enough room around it.",
      set: [[19,5]] },
    // 12
    { hint: "B5 can only hold 4. With 1 and 5 it would join a region of the same size next to it and make it too big. For 2, 3, 6, 7, 8 and 9 there is not enough room around it.",
      set: [[21,4]] },
    // 13
    { hint: "A4 can only hold 5. With 1 and 4 it would join a region of the same size next to it and make it too big. For 2, 3, 6, 7, 8 and 9 there is not enough room around it.",
      set: [[15,5]] },
    // 14
    { hint: "B2 can only hold 1. With 3, 4 and 5 it would join a region of the same size next to it and make it too big. For 2, 6, 7, 8 and 9 there is not enough room around it.",
      set: [[6,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
