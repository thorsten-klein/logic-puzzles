// Fillomino, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('fillomino', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiZmlsbG9taW5vIiwiZCI6eyJyIjo3LCJjIjo3LCJnIjoiMDAwNDA0NTA1MTQwMDAzMDAxMzA1MDMwNDAxMDAwMTAzMDIwMjAwMDAxMDA0NTE0MCJ9fQ',
  steps: [
    // 1
    { hint: "The region of 5 at G1 needs more cells, and G2 is its only way out.",
      set: [[13,5]] },
    // 2
    { hint: "The region of 5 at D7 needs more cells, and D6 is its only way out.",
      set: [[38,5]] },
    // 3
    { hint: "The region of 4 at D4 needs 4 cells. Without C4 it can not reach that many, so C4 belongs to it.",
      set: [[23,4]] },
    // 4
    { hint: "The region of 5 at D6 needs 5 cells. Without E6 it can not reach that many, so E6 belongs to it.",
      set: [[39,5]] },
    // 5
    { hint: "The region of 4 at C7 needs 4 cells. Without B7 it can not reach that many, so B7 belongs to it.",
      set: [[43,4]] },
    // 6
    { hint: "The region of 4 at B7 needs 4 cells. Without A7 it can not reach that many, so A7 belongs to it.",
      set: [[42,4]] },
    // 7
    { hint: "The region of 4 at F7 needs 4 cells. Without F6 it can not reach that many, so F6 belongs to it.",
      set: [[40,4]] },
    // 8
    { hint: "The region of 5 at D6 needs 5 cells. Without D5 it can not reach that many, so D5 belongs to it.",
      set: [[31,5]] },
    // 9
    { hint: "The region of 5 at D5 needs more cells, and C6 is its only way out.",
      set: [[37,5]] },
    // 10
    { hint: "The region of 4 at A7 needs more cells, and A6 is its only way out.",
      set: [[35,4]] },
    // 11
    { hint: "The region of 2 at B6 needs more cells, and B5 is its only way out.",
      set: [[29,2]] },
    // 12
    { hint: "The region of 4 at C4 needs 4 cells. Without C3 it can not reach that many, so C3 belongs to it.",
      set: [[16,4]] },
    // 13
    { hint: "The region of 5 at B2 needs 5 cells. Without B1 it can not reach that many, so B1 belongs to it.",
      set: [[1,5]] },
    // 14
    { hint: "The region of 3 at E5 needs 3 cells. Without E4 it can not reach that many, so E4 belongs to it.",
      set: [[25,3]] },
    // 15
    { hint: "The region of 4 at C3 needs more cells, and B3 is its only way out.",
      set: [[15,4]] },
    // 16
    { hint: "The region of 3 at B4 needs more cells, and A4 is its only way out.",
      set: [[21,3]] },
    // 17
    { hint: "The region of 5 at B1 needs 5 cells. Without A1 it can not reach that many, so A1 belongs to it.",
      set: [[0,5]] },
    // 18
    { hint: "The region of 5 at A1 needs 5 cells. Without A2 it can not reach that many, so A2 belongs to it.",
      set: [[7,5]] },
    // 19
    { hint: "The region of 5 at A1 needs more cells, and C1 is its only way out.",
      set: [[2,5]] },
    // 20
    { hint: "The region of 4 at F6 needs 4 cells. Without F5 it can not reach that many, so F5 belongs to it.",
      set: [[33,4]] },
    // 21
    { hint: "The region of 4 at F5 needs more cells, and G7 is its only way out.",
      set: [[48,4]] },
    // 22
    { hint: "The region of 2 at G5 needs more cells, and G4 is its only way out.",
      set: [[27,2]] },
    // 23
    { hint: "The region of 5 at G1 needs 5 cells. Without F2 it can not reach that many, so F2 belongs to it.",
      set: [[12,5]] },
    // 24
    { hint: "The region of 4 at F1 needs more cells, and E1 is its only way out.",
      set: [[4,4]] },
    // 25
    { hint: "F3 can only hold 5. With 1 and 3 it would join a region of the same size next to it and make it too big. For 2, 4, 6, 7, 8 and 9 there is not enough room around it.",
      set: [[19,5]] },
    // 26
    { hint: "E2 can only hold 1. With 3, 4 and 5 it would join a region of the same size next to it and make it too big. For 2, 6, 7, 8 and 9 there is not enough room around it.",
      set: [[11,1]] },
    // 27
    { hint: "A5 can only hold 1. With 2, 3 and 4 it would join a region of the same size next to it and make it too big. For 5, 6, 7, 8 and 9 there is not enough room around it.",
      set: [[28,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
