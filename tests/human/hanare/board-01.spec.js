// Hanare, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hanare', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiaGFuYXJlIiwiZCI6eyJyIjo0LCJjIjo0LCJnIjoiMDAwMTAxMDEwMDAxMDEwMTAwMDAwMzAyMDAwNDAyMDIifX0',
  steps: [
    // 1
    { hint: "This region needs its number, and only this cell is left.",
      set: [[10,1]] },
    // 2
    { hint: "This region needs its number, and only this cell is left.",
      set: [[13,1]] },
    // 3
    { hint: "Suppose D3 is a number.\nThen C4 and D4 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be an empty cell.",
      set: [[11,2]] },
    // 4
    { hint: "Suppose C4 is a number.\nThen D4 is an empty cell, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be an empty cell.",
      set: [[14,2]] },
    // 5
    { hint: "This region needs its number, and only this cell is left.",
      set: [[15,1]] },
    // 6
    { hint: "Suppose A3 is a number.\nThen A1, A2, B3 and A4 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be an empty cell.",
      set: [[8,2]] },
    // 7
    { hint: "Suppose B3 is a number.\nThen A1, A2 and A4 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be an empty cell.",
      set: [[9,2]] },
    // 8
    { hint: "Suppose A4 is a number.\nThen A1 and A2 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be an empty cell.",
      set: [[12,2]] },
    // 9
    { hint: "Suppose B1 is a number.\nThen C1, D1, B2, C2 and D2 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be an empty cell.",
      set: [[1,2]] },
    // 10
    { hint: "Suppose C1 is a number.\nThen D1, B2, C2 and D2 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be an empty cell.",
      set: [[2,2]] },
    // 11
    { hint: "Suppose B2 is a number.\nThen D1, C2 and D2 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be an empty cell.",
      set: [[5,2]] },
    // 12
    { hint: "Suppose C2 is a number.\nThen D1 and D2 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be an empty cell.",
      set: [[6,2]] },
    // 13
    { hint: "Suppose D1 is an empty cell.\nThen D2 is a number, since this region needs its number, and only this cell is left.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a number.",
      set: [[3,1]] },
    // 14
    { hint: "This region already has its number.",
      set: [[7,2]] },
    // 15
    { hint: "Suppose A1 is a number.\nThen A2 is an empty cell, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be an empty cell.",
      set: [[0,2]] },
    // 16
    { hint: "This region needs its number, and only this cell is left.",
      set: [[4,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
