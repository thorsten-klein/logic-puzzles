// Fillomino, board 07 (size 6, Special rule: only even region sizes), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('fillomino', 7, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZmlsbG9taW5vIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiNDYwMDAwMDQ0MDA0MDYwNjAyMDAwMDQyNjYwNDYwMDAwMDAwIiwibyI6ImV2ZW4ifX0',
  steps: [
    // 1
    { hint: "The region of 4 at A1 needs more cells, and A2 is its only way out.",
      set: [[6,4]] },
    // 2
    { hint: "The region of 6 at B1 needs more cells, and C1 is its only way out.",
      set: [[2,6]] },
    // 3
    { hint: "The region of 6 at B1 needs more cells, and D1 is its only way out.",
      set: [[3,6]] },
    // 4
    { hint: "The region of 4 at F2 needs 4 cells. Without E2 it can not reach that many, so E2 belongs to it.",
      set: [[10,4]] },
    // 5
    { hint: "The region of 6 at B1 needs 6 cells. Without D2 it can not reach that many, so D2 belongs to it.",
      set: [[9,6]] },
    // 6
    { hint: "The region of 6 at E5 needs 6 cells. Without E6 it can not reach that many, so E6 belongs to it.",
      set: [[34,6]] },
    // 7
    { hint: "The region of 6 at E5 needs 6 cells. Without D6 it can not reach that many, so D6 belongs to it.",
      set: [[33,6]] },
    // 8
    { hint: "The region of 6 at E5 needs 6 cells. Without C6 it can not reach that many, so C6 belongs to it.",
      set: [[32,6]] },
    // 9
    { hint: "C3 can only hold 2. With 4 and 6 it would join a region of the same size next to it and make it too big. For 8 there is not enough room around it.",
      set: [[14,2]] },
    // 10
    { hint: "The region of 2 at C3 needs more cells, and C4 is its only way out.",
      set: [[20,2]] },
    // 11
    { hint: "The region of 4 at D5 needs 4 cells. Without D4 it can not reach that many, so D4 belongs to it.",
      set: [[21,4]] },
    // 12
    { hint: "E3 can only hold 6. With 2 and 4 it would join a region of the same size next to it and make it too big. For 8 there is not enough room around it.",
      set: [[16,6]] },
    // 13
    { hint: "The region of 4 at D4 needs more cells, and C5 is its only way out.",
      set: [[26,4]] },
    // 14
    { hint: "The region of 4 at E2 needs 4 cells. Without E1 it can not reach that many, so E1 belongs to it.",
      set: [[4,4]] },
    // 15
    { hint: "The region of 4 at E1 needs more cells, and F1 is its only way out.",
      set: [[5,4]] },
    // 16
    { hint: "F5 can only hold 6. With 2 it would join a region of the same size next to it and make it too big. For 4 and 8 there is not enough room around it.",
      set: [[29,6]] },
    // 17
    { hint: "B6 can only hold 2. With 6 it would join a region of the same size next to it and make it too big. For 4 and 8 there is not enough room around it.",
      set: [[31,2]] },
    // 18
    { hint: "The region of 6 at E5 needs more cells, and F6 is its only way out.",
      set: [[35,6]] },
    // 19
    { hint: "The region of 2 at B6 needs more cells, and A6 is its only way out.",
      set: [[30,2]] },
    // 20
    { hint: "The region of 6 at B3 needs 6 cells. Without B4 it can not reach that many, so B4 belongs to it.",
      set: [[19,6]] },
    // 21
    { hint: "The region of 6 at B3 needs 6 cells. Without A3 it can not reach that many, so A3 belongs to it.",
      set: [[12,6]] },
    // 22
    { hint: "The region of 6 at A3 needs more cells, and A4 is its only way out.",
      set: [[18,6]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
