// Hanare, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hanare', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiaGFuYXJlIiwiZCI6eyJyIjo0LCJjIjo0LCJnIjoiMDAwMDA0MDQwMTAxMDQwMjAxMDEwMTAyMDMwMjAyMDIifX0',
  steps: [
    // 1
    { hint: "This region needs its number, and only this cell is left.",
      set: [[12,1]] },
    // 2
    { hint: "Suppose A2 is a number.\nThen B2, A3, B3 and C3 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be an empty cell.",
      set: [[4,2]] },
    // 3
    { hint: "Suppose A3 is a number.\nThen B2, B3 and C3 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be an empty cell.",
      set: [[8,2]] },
    // 4
    { hint: "Suppose A1 is a number.\nThen B1 is an empty cell, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be an empty cell.",
      set: [[0,2]] },
    // 5
    { hint: "This region needs its number, and only this cell is left.",
      set: [[1,1]] },
    // 6
    { hint: "Suppose D1 is a number.\nThen C1 and C2 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be an empty cell.",
      set: [[3,2]] },
    // 7
    { hint: "Suppose B2 is a number.\nThen B3 and C3 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be an empty cell.",
      set: [[5,2]] },
    // 8
    { hint: "Suppose B3 is a number.\nThen C3 is an empty cell, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be an empty cell.",
      set: [[9,2]] },
    // 9
    { hint: "This region needs its number, and only this cell is left.",
      set: [[10,1]] },
    // 10
    { hint: "Suppose C1 is an empty cell.\nThen C2 is a number, since this region needs its number, and only this cell is left.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a number.",
      set: [[2,1]] },
    // 11
    { hint: "This region already has its number.",
      set: [[6,2]] },
    // 12
    { hint: "Suppose D3 is a number.\nThen D2, B4, C4 and D4 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be an empty cell.",
      set: [[11,2]] },
    // 13
    { hint: "Suppose B4 is a number.\nThen D2, C4 and D4 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be an empty cell.",
      set: [[13,2]] },
    // 14
    { hint: "Suppose C4 is a number.\nThen D2 and D4 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be an empty cell.",
      set: [[14,2]] },
    // 15
    { hint: "Suppose D2 is an empty cell.\nThen D4 is a number, since this region needs its number, and only this cell is left.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a number.",
      set: [[7,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
