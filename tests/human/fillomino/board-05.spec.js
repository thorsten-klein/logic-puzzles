// Fillomino, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('fillomino', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiZmlsbG9taW5vIiwiZCI6eyJyIjo4LCJjIjo4LCJnIjoiMDMwMDEwMjQwNTIzMzAwMDAwMTAwNDAwMDAwMDM1MzQ0NTQwMDUwMDAzMTAwMDA1MDAwNDIwMTMyMDAyNDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "The region of 4 at H1 needs more cells, and H2 is its only way out.",
      set: [[15,4]] },
    // 2
    { hint: "The region of 2 at C2 needs more cells, and C1 is its only way out.",
      set: [[2,2]] },
    // 3
    { hint: "The region of 3 at B1 needs more cells, and A1 is its only way out.",
      set: [[0,3]] },
    // 4
    { hint: "The region of 3 at A1 needs more cells, and A2 is its only way out.",
      set: [[8,3]] },
    // 5
    { hint: "The region of 5 at B2 needs more cells, and B3 is its only way out.",
      set: [[17,5]] },
    // 6
    { hint: "The region of 5 at B5 needs more cells, and B4 is its only way out.",
      set: [[25,5]] },
    // 7
    { hint: "The region of 3 at H7 needs more cells, and H8 is its only way out.",
      set: [[63,3]] },
    // 8
    { hint: "The region of 3 at H7 needs more cells, and G8 is its only way out.",
      set: [[62,3]] },
    // 9
    { hint: "The region of 2 at D8 needs more cells, and C8 is its only way out.",
      set: [[58,2]] },
    // 10
    { hint: "The region of 4 at E8 needs more cells, and F8 is its only way out.",
      set: [[61,4]] },
    // 11
    { hint: "The region of 4 at E8 needs more cells, and F7 is its only way out.",
      set: [[53,4]] },
    // 12
    { hint: "The region of 2 at E7 needs more cells, and E6 is its only way out.",
      set: [[44,2]] },
    // 13
    { hint: "The region of 4 at F7 needs more cells, and F6 is its only way out.",
      set: [[45,4]] },
    // 14
    { hint: "The region of 4 at A5 needs 4 cells. Without A6 it can not reach that many, so A6 belongs to it.",
      set: [[40,4]] },
    // 15
    { hint: "The region of 3 at B6 needs more cells, and B7 is its only way out.",
      set: [[49,3]] },
    // 16
    { hint: "The region of 4 at A5 needs 4 cells. Without A4 it can not reach that many, so A4 belongs to it.",
      set: [[24,4]] },
    // 17
    { hint: "The region of 5 at H6 needs 5 cells. Without G5 it can not reach that many, so G5 belongs to it.",
      set: [[38,5]] },
    // 18
    { hint: "The region of 3 at G4 needs more cells, and G3 is its only way out.",
      set: [[22,3]] },
    // 19
    { hint: "The region of 4 at H4 needs 4 cells. Without H3 it can not reach that many, so H3 belongs to it.",
      set: [[23,4]] },
    // 20
    { hint: "The region of 3 at G3 needs more cells, and G2 is its only way out.",
      set: [[14,3]] },
    // 21
    { hint: "The region of 2 at G1 needs more cells, and F1 is its only way out.",
      set: [[5,2]] },
    // 22
    { hint: "The region of 4 at F3 needs 4 cells. Without E3 it can not reach that many, so E3 belongs to it.",
      set: [[20,4]] },
    // 23
    { hint: "The region of 4 at E3 needs 4 cells. Without D3 it can not reach that many, so D3 belongs to it.",
      set: [[19,4]] },
    // 24
    { hint: "The region of 4 at D7 needs 4 cells. Without D6 it can not reach that many, so D6 belongs to it.",
      set: [[43,4]] },
    // 25
    { hint: "The region of 4 at D6 needs 4 cells. Without D5 it can not reach that many, so D5 belongs to it.",
      set: [[35,4]] },
    // 26
    { hint: "The region of 3 at E4 needs 3 cells. Without D4 it can not reach that many, so D4 belongs to it.",
      set: [[27,3]] },
    // 27
    { hint: "The region of 4 at D3 needs more cells, and F2 is its only way out.",
      set: [[13,4]] },
    // 28
    { hint: "The region of 3 at D2 needs more cells, and D1 is its only way out.",
      set: [[3,3]] },
    // 29
    { hint: "G6 can only hold 5. With 1 and 4 it would join a region of the same size next to it and make it too big. For 2, 3, 6, 7, 8 and 9 there is not enough room around it.",
      set: [[46,5]] },
    // 30
    { hint: "H5 can only hold 1. With 4 and 5 it would join a region of the same size next to it and make it too big. For 2, 3, 6, 7, 8 and 9 there is not enough room around it.",
      set: [[39,1]] },
    // 31
    { hint: "C7 can only hold 3. With 1, 2 and 4 it would join a region of the same size next to it and make it too big. For 5, 6, 7, 8 and 9 there is not enough room around it.",
      set: [[50,3]] },
    // 32
    { hint: "B8 can only hold 1. With 2 and 3 it would join a region of the same size next to it and make it too big. For 4, 5, 6, 7, 8 and 9 there is not enough room around it.",
      set: [[57,1]] },
    // 33
    { hint: "The region of 2 at A8 needs more cells, and A7 is its only way out.",
      set: [[48,2]] },
    // 34
    { hint: "The region of 4 at A4 needs more cells, and A3 is its only way out.",
      set: [[16,4]] },
    // 35
    { hint: "The region of 5 at B2 needs more cells, and C4 is its only way out.",
      set: [[26,5]] },
    // 36
    { hint: "The region of 3 at D4 needs more cells, and E5 is its only way out.",
      set: [[36,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
