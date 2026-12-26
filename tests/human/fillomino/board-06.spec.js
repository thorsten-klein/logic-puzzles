// Fillomino, board 06 (size 6, Special rule: only odd region sizes), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('fillomino', 6, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZmlsbG9taW5vIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMDAwMDAwMDMwNTMwMDUzMDEwMDE1MTUwMDUwMDAwNTAxMDAxIiwibyI6Im9kZCJ9fQ',
  steps: [
    // 1
    { hint: "The region of 5 at B3 needs more cells, and A3 is its only way out.",
      set: [[12,5]] },
    // 2
    { hint: "The region of 5 at C4 needs more cells, and C5 is its only way out.",
      set: [[26,5]] },
    // 3
    { hint: "The region of 3 at C3 needs 3 cells. Without C2 it can not reach that many, so C2 belongs to it.",
      set: [[8,3]] },
    // 4
    { hint: "The region of 5 at D2 needs 5 cells. Without D1 it can not reach that many, so D1 belongs to it.",
      set: [[3,5]] },
    // 5
    { hint: "D3 can only hold 5. With 1 and 3 it would join a region of the same size next to it and make it too big. For 7 and 9 there is not enough room around it.",
      set: [[15,5]] },
    // 6
    { hint: "A4 can only hold 5. With 1 it would join a region of the same size next to it and make it too big. For 3, 7 and 9 there is not enough room around it.",
      set: [[18,5]] },
    // 7
    { hint: "A5 can only hold 1. With 5 it would join a region of the same size next to it and make it too big. For 3, 7 and 9 there is not enough room around it.",
      set: [[24,1]] },
    // 8
    { hint: "The region of 5 at A3 needs more cells, and A2 is its only way out.",
      set: [[6,5]] },
    // 9
    { hint: "The region of 5 at A2 needs more cells, and A1 is its only way out.",
      set: [[0,5]] },
    // 10
    { hint: "The region of 5 at A6 needs more cells, and B6 is its only way out.",
      set: [[31,5]] },
    // 11
    { hint: "B1 can only hold 1. With 3 and 5 it would join a region of the same size next to it and make it too big. For 7 and 9 there is not enough room around it.",
      set: [[1,1]] },
    // 12
    { hint: "The region of 5 at D1 needs 5 cells. Without E1 it can not reach that many, so E1 belongs to it.",
      set: [[4,5]] },
    // 13
    { hint: "The region of 3 at E2 needs more cells, and F2 is its only way out.",
      set: [[11,3]] },
    // 14
    { hint: "The region of 5 at E4 needs 5 cells. Without E5 it can not reach that many, so E5 belongs to it.",
      set: [[28,5]] },
    // 15
    { hint: "C1 can only hold 5. With 1 and 3 it would join a region of the same size next to it and make it too big. For 7 and 9 there is not enough room around it.",
      set: [[2,5]] },
    // 16
    { hint: "D5 can only hold 3. With 1 and 5 it would join a region of the same size next to it and make it too big. For 7 and 9 there is not enough room around it.",
      set: [[27,3]] },
    // 17
    { hint: "The region of 3 at D5 needs more cells, and D6 is its only way out.",
      set: [[33,3]] },
    // 18
    { hint: "The region of 3 at D5 needs more cells, and E6 is its only way out.",
      set: [[34,3]] },
    // 19
    { hint: "The region of 5 at E4 needs 5 cells. Without F4 it can not reach that many, so F4 belongs to it.",
      set: [[23,5]] },
    // 20
    { hint: "The region of 5 at E4 needs 5 cells. Without F5 it can not reach that many, so F5 belongs to it.",
      set: [[29,5]] },
    // 21
    { hint: "The region of 5 at E4 needs more cells, and F3 is its only way out.",
      set: [[17,5]] },
    // 22
    { hint: "The region of 3 at E2 needs more cells, and F1 is its only way out.",
      set: [[5,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
